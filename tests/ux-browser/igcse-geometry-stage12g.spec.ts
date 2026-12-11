import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

const prefix="igcse-0580-geometry-";
const url=(key:string)=>"/courses/maths4u-0580/topics/"+prefix+key;
const cases:Record<string,number>={
  "plane-figures":9,"solids-circle-terms":8,"geometrical-constructions":8,"nets-of-solids":12,"scale-and-bearings":10,
  "similar-lengths":8,"similar-areas-volumes":8,"plane-symmetry":10,"solid-symmetry":10,"angle-facts":10,
  "parallel-line-angles":12,"polygon-angles":8,"circle-core-theorems":7,"circle-angle-theorems":10,"circle-chords-tangents":8,
};

for(const [key,count] of Object.entries(cases)){
  test(`${key} selects and reveals native SVG cases from 360 to 1440px`,async({page})=>{
    const errors:string[]=[];
    page.on("pageerror",error=>errors.push(error.message));
    await page.setViewportSize({width:375,height:900});
    expect((await page.goto(url(key)))?.status()).toBe(200);
    const lab=page.locator(`#notes [data-geometry-lab="${key}"]`);
    const figure=lab.locator("[data-geometry-figure]");
    const input=lab.getByRole("textbox",{name:"Your prediction"});
    await expect(lab.getByRole("combobox",{name:"Case"}).locator("option")).toHaveCount(count);
    await expect(lab.locator("[data-geometry-solution]")).toHaveCount(0);
    await lab.getByRole("button",{name:"Reveal explanation"}).click();
    await expect(lab.locator("[data-geometry-solution]")).toHaveCount(0);
    await input.fill("My prediction");
    await input.press("Enter");
    await expect(lab.locator("[data-geometry-solution]")).toBeVisible();
    await figure.scrollIntoViewIfNeeded();
    await expect.poll(()=>figure.evaluate((img:HTMLImageElement)=>img.naturalWidth)).toBeGreaterThan(0);
    for(const width of [360,375,390,1280,1440]){
      await page.setViewportSize({width,height:900});
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
      expect((await figure.boundingBox())!.width).toBeLessThanOrEqual(width);
    }
    await lab.getByRole("combobox",{name:"Case"}).press("End");
    await expect(lab.getByRole("button",{name:"Next case"})).toBeDisabled();
    await expect(input).toHaveValue("");
    await expect(lab.locator("[data-geometry-solution]")).toHaveCount(0);
    await input.fill("My final case prediction");
    await input.press("Enter");
    await expect(lab.locator("[data-geometry-solution]")).toBeVisible();
    await expect(page.locator(".katex-error")).toHaveCount(0);
    expect(errors).toEqual([]);
  });
}

test("the cube-net overlay can be revealed, hidden and reset using mobile touch",async({browser,baseURL})=>{
  const context=await browser.newContext({baseURL,isMobile:true,hasTouch:true,viewport:{width:390,height:900}});
  try{
    const page=await context.newPage();
    await page.goto(url("nets-of-solids"));
    const lab=page.locator("[data-geometry-lab]");
    await lab.getByRole("textbox",{name:"Your prediction"}).fill("E");
    await lab.getByRole("button",{name:"Reveal explanation"}).tap();
    const solution=lab.locator("[data-geometry-solution]");
    await expect(solution).toContainText("Face E is opposite A");
    await solution.getByRole("img").scrollIntoViewIfNeeded();
    await expect.poll(()=>solution.getByRole("img").evaluate((img:HTMLImageElement)=>img.naturalWidth)).toBeGreaterThan(0);
    await lab.getByRole("button",{name:"Hide explanation"}).tap();
    await expect(solution).toHaveCount(0);
    await lab.getByRole("button",{name:"Next case"}).tap();
    await expect(lab.getByRole("combobox",{name:"Case"})).toHaveValue("1");
    await expect(lab.getByRole("textbox",{name:"Your prediction"})).toHaveValue("");
  }finally{await context.close();}
});

test("practice preserves leading zeros and Core paper selections omit Extended records",async({page})=>{
  await page.goto(url("scale-and-bearings")+"?paper=1&item=M4U-0580-PKG33-05-Q010#practice");
  const card=page.locator('#practice [data-question-id="M4U-0580-PKG33-05-Q010"]');
  const input=card.getByRole("textbox",{name:/bearing/i});
  await input.fill("39");
  await card.getByRole("button",{name:"Check answer"}).click();
  await expect(card).toContainText("use three digits, including any leading zero");
  await input.fill("039°");
  await card.getByRole("button",{name:"Check answer"}).click();
  await expect(card).toContainText("All final answers are correct");
  await page.goto(url("circle-angle-theorems")+"?paper=1");
  await expect(page).toHaveURL(/circle-core-theorems\?paper=1#practice$/);
  await page.goto(url("polygon-angles")+"?paper=3&item=M4U-0580-PKG33-12-Q004");
  await expect(page.locator('[data-question-id="M4U-0580-PKG33-12-Q004"]')).toHaveCount(0);
  await expect(page.locator("#irregular-polygons")).toHaveCount(0);
  await page.goto(url("polygon-angles")+"?paper=4&item=M4U-0580-PKG33-12-Q004#practice");
  await expect(page.locator('[data-question-id="M4U-0580-PKG33-12-Q004"]')).toHaveCount(1);
  await page.goto(url("plane-figures")+"?paper=1");
  await expect(page.locator("#igcse-0580-geometry-plane-figures-extended-example")).toHaveCount(0);
});

test("the compass worksheet prints at a physical scale and all fifteen revision sheets fit on A4",async({page})=>{
  test.slow();
  await page.goto(url("geometrical-constructions"));
  await page.getByRole("link",{name:"Print this construction"}).click();
  await expect(page.getByRole("heading",{name:"Ruler and compass construction"})).toBeVisible();
  const calibration=page.locator("[data-construction-calibration]"), base=page.locator("[data-construction-base]");
  await expect(calibration).toHaveAttribute("d","M5 116v5m0-2.5h50m0-2.5v5");
  await expect(base).toHaveAttribute("d","M30 97H80");
  await page.emulateMedia({media:"print"});
  const scale=await base.evaluate((path:SVGPathElement)=>path.getScreenCTM()!.a);
  expect(scale*50).toBeCloseTo(50*96/25.4,1);
  const eachA4=async ()=>{
    const pdf=(await page.pdf({format:"A4",preferCSSPageSize:true})).toString("latin1");
    expect([...pdf.matchAll(/\/Type\s*\/Page\b/g)]).toHaveLength(1);
    expect(pdf).toMatch(/\/MediaBox\s*\[0 0 59[3456]\.\d+ 84[0123]\.\d+\]/);
  };
  await eachA4();
  for(const key of Object.keys(cases)){
    expect((await page.goto(url(key)+"?view=revision"))?.status()).toBe(200);
    await eachA4();
  }
});

test("staff can read both teacher papers and View as student can reveal ordinary material only",async({browser,request,baseURL})=>{
  expect(new URL(baseURL!).hostname).toBe("127.0.0.1");
  const accounts=JSON.parse(await readFile(process.env.ARENA_UX_ACCOUNTS_FILE!,"utf8"));
  const headers={Origin:baseURL!},endpoint="/api/learning/geometry-assessments";
  expect((await request.get(endpoint)).status()).toBe(401);
  expect(accounts.student.username).toMatch(/^stage2\.qa\.student\./);
  expect((await request.post("/api/auth/login",{headers,data:accounts.student})).status()).toBe(200);
  expect((await request.get(endpoint)).status()).toBe(403);
  const context=await browser.newContext({baseURL,viewport:{width:375,height:900}});
  try{
    expect(accounts.teacher.username).toMatch(/^stage2\.qa\.teacher\./);
    expect((await context.request.post("/api/auth/login",{headers,data:accounts.teacher})).status()).toBe(200);
    const deck=await context.request.get("/api/teaching/topics/"+prefix+"nets-of-solids/classroom");
    expect(deck.status()).toBe(200);
    expect((await deck.json()).slides).toContainEqual(expect.objectContaining({
      kind:"explorer",block:expect.objectContaining({kind:"igcseGeometryLab"}),
    }));
    const page=await context.newPage();
    await page.goto(url("plane-figures"));
    await page.getByRole("button",{name:"Load teacher assessments"}).click();
    const papers=page.locator("[data-geometry-assessment]");
    await expect(papers).toHaveCount(2);
    for(const paper of await papers.all()){
      await paper.locator(":scope > summary").click();
      await expect(paper.getByText("25 shared Core and Extended marks. 10 additional Extended marks.")).toBeVisible();
      await expect(paper.locator(":scope > details")).toHaveCount(15);
      const diagram=paper.locator(":scope > details").filter({has:page.locator('img[src^="data:image/svg+xml;base64,"]')}).first();
      await diagram.locator(":scope > summary").click();
      await diagram.getByText("Worked solution",{exact:true}).click();
      await expect(diagram.locator("details[open] ol")).toBeVisible();
    }
    expect((await context.request.post("/api/view/enter",{headers,data:{mode:"ROLE",role:"STUDENT"}})).status()).toBe(200);
    const {lens}=await (await context.request.get("/api/auth/me")).json();
    expect((await context.request.get(endpoint,{headers:{"x-arena-view":lens.nonce}})).status()).toBe(403);
    await page.goto(url("plane-figures"));
    await expect(page.getByRole("button",{name:"Load teacher assessments"})).toHaveCount(0);
    expect(await page.content()).not.toMatch(/M4U-0580-PKG33-\d{2}-[AB]\d{3}/);
    await page.goto(url("geometrical-constructions")+"?exam=M4U-0580-PKG33-03-Q002#challenge");
    const exam=page.locator('#challenge [data-question-id="M4U-0580-PKG33-03-Q002"]');
    await expect(exam).toBeVisible();
    await expect(exam.locator(".support-solution")).toBeEmpty();
    await exam.getByRole("button",{name:"I’ve finished on paper"}).click();
    await exam.getByRole("button",{name:"Worked solution",exact:true}).click();
    await expect(exam.locator(".support-solution")).toBeVisible();
  }finally{await context.close();}
});
