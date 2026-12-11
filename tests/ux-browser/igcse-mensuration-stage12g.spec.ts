import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import bank from "../../content/original/0580/mensuration-stage12g-bank.json";
import diagramPatches from "../../content/original/0580/mensuration-stage12g-diagrams.json";

const root = "/courses/maths4u-0580";
const prefix = "igcse-0580-mensuration-";
const url = (key:string)=>root+"/topics/"+prefix+key;
const lessons = ["metric","units","flat","edges","notch","circles","sectors","prisms","prism-surface","cones","spheres","solids","frustum"];

for(const key of lessons) {
  test(key+" changes measurement and resets the explanation on keyboard input",async({page})=>{
    const errors:string[] = [];
    page.on("pageerror",error=>errors.push(error.message));
    await page.setViewportSize({width:375,height:900});
    expect((await page.goto(url(key)))?.status()).toBe(200);
    const lab = page.locator('#notes [data-mensuration-lab="'+key+'"]');
    const diagram = lab.locator("[data-mensuration-figure]"), results = lab.locator("[data-mensuration-results]");
    const reveal = lab.getByRole("button",{name:"Reveal calculations"});
    await expect(results).toHaveCount(0);
    await reveal.click();
    await expect(results).toBeVisible();
    const before = await results.locator("dl").innerText(), drawing = await diagram.innerHTML();
    const control = lab.locator("select, input[type=range]").first();
    await control.press("End");
    await expect(results).toHaveCount(0);
    await expect.poll(()=>diagram.innerHTML()).not.toBe(drawing);
    await reveal.click();
    await expect.poll(()=>results.locator("dl").innerText()).not.toBe(before);
    await expect(results).not.toContainText(/NaN|Infinity|undefined/);
    for(const width of [360,375,390,1280,1440]){
      await page.setViewportSize({width,height:900});
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
      expect((await diagram.boundingBox())!.width).toBeLessThanOrEqual(width);
    }
    await lab.getByRole("button",{name:"Hide calculations"}).click();
    await expect(results).toHaveCount(0);
    await expect(page.locator(".katex-error")).toHaveCount(0);
    expect(errors).toEqual([]);
  });
}

test("touch controls change a prism net and its actual zoom in dark theme",async({browser,baseURL})=>{
  const context = await browser.newContext({baseURL,isMobile:true,hasTouch:true,viewport:{width:390,height:900},colorScheme:"dark"});
  try {
    const page = await context.newPage();
    await page.goto(url("prism-surface"));
    const lab = page.locator('[data-mensuration-lab="prism-surface"]');
    const diagram = lab.locator("[data-mensuration-figure]"), result = lab.locator("[data-mensuration-results]");
    await lab.getByRole("button",{name:"Reveal calculations"}).tap();
    await expect(result.getByText("Exposed area")).toBeVisible();
    await lab.getByRole("combobox",{name:"Circular faces"}).selectOption("2");
    await expect(result).toHaveCount(0);
    await expect(diagram.locator("ellipse")).toHaveCount(2);
    const width = (await diagram.boundingBox())!.width;
    await lab.getByRole("button",{name:"Enlarge diagram"}).tap();
    expect((await diagram.boundingBox())!.width).toBeGreaterThan(width*1.2);
    await lab.getByRole("button",{name:"Fit diagram"}).tap();
    await lab.getByRole("button",{name:"Reveal calculations"}).tap();
    await expect(result.locator("annotation").last()).toContainText("112\\pi");
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(391);
  }finally{await context.close();}
});

test("Core paper routes contain familiar sectors only and exact pi grading runs in Arena",async({page,request})=>{
  const exact = "M4U-0580-PKG34-07-Q001", rounded = "M4U-0580-PKG34-07-Q009";
  await page.goto(url("sectors")+"?paper=1");
  await expect(page).toHaveURL(/circles\?paper=1#practice$/);
  const core = page.locator('#notes [data-mensuration-lab="sectors"]');
  await expect(core.getByRole("combobox",{name:"Sector angle (degrees)"}).locator("option")).toHaveCount(9);
  await expect(core.getByRole("slider",{name:"Sector angle (degrees)"})).toHaveCount(0);
  await page.goto(url("frustum")+"?paper=3");
  await expect(page).toHaveURL(/solids\?paper=3#practice$/);
  await page.goto(url("sectors")+"?view=revision&paper=1");
  await expect(page).toHaveURL(/circles\?view=revision&paper=1$/);
  const itemUrl = "/api/learning/packages/"+prefix+"sectors/question?version=1.3.1&uid=M4U-0580-PKG34-07-Q013";
  expect((await request.get(itemUrl+"&paper=1")).status()).toBe(404);
  expect((await request.get(itemUrl+"&paper=4")).status()).toBe(200);
  await page.goto(url("circles")+"?paper=1&item="+exact+"#practice");
  const card = page.locator('#practice [data-question-id="'+exact+'"]'), input = card.getByRole("textbox",{name:/Arc length/});
  await input.fill("1.0472 cm");
  await card.getByRole("button",{name:"Check answer"}).click();
  await expect(card).not.toContainText("All final answers are correct");
  await input.fill("2π/6 cm");
  await card.getByRole("button",{name:"Check answer"}).click();
  await expect(card).toContainText("All final answers are correct");
  await expect(page.locator('[data-question-id="'+rounded+'"]')).toHaveCount(0);
  await page.goto(url("circles")+"?paper=3&item="+rounded+"#practice");
  await expect(page.locator('[data-question-id="'+rounded+'"]')).toBeVisible();
  await page.goto(url("sectors")+"?paper=4");
  const extended = page.locator('#notes [data-mensuration-lab="sectors"]');
  await extended.getByRole("slider",{name:"Sector angle (degrees)"}).press("End");
  await expect(extended.locator("[data-mensuration-figure]")).toContainText("350°");
  await expect(extended.locator("[data-mensuration-figure] path")).toHaveAttribute("d",/ A89 89 0 1 0 /);
});

test("all thirteen revision sheets print on one A4 page",async({page})=>{
  test.slow();
  for(const key of lessons){
    expect((await page.goto(url(key)+"?view=revision"))?.status()).toBe(200);
    const pdf = (await page.pdf({format:"A4",preferCSSPageSize:true})).toString("latin1");
    expect([...pdf.matchAll(/\/Type\s*\/Page\b/g)]).toHaveLength(1);
    expect(pdf).toMatch(/\/MediaBox\s*\[0 0 59[3456]\.\d+ 84[0123]\.\d+\]/);
  }
});

test("learner and teacher-lens permissions protect the two held-out papers and allow practice solutions",async({browser,request,baseURL})=>{
  expect(new URL(baseURL!).hostname).toBe("127.0.0.1");
  const accounts = JSON.parse(await readFile(process.env.ARENA_UX_ACCOUNTS_FILE!,"utf8"));
  const headers = {Origin:baseURL!}, endpoint = "/api/learning/mensuration-assessments";
  expect((await request.get(endpoint)).status()).toBe(401);
  expect(accounts.student.username).toMatch(/^stage2\.qa\.student\./);
  expect((await request.post("/api/auth/login",{headers,data:accounts.student})).status()).toBe(200);
  expect((await request.get(endpoint)).status()).toBe(403);
  const context = await browser.newContext({baseURL,viewport:{width:375,height:900}});
  try {
    expect(accounts.teacher.username).toMatch(/^stage2\.qa\.teacher\./);
    expect((await context.request.post("/api/auth/login",{headers,data:accounts.teacher})).status()).toBe(200);
    const deck = await context.request.get("/api/teaching/topics/"+prefix+"frustum/classroom");
    expect(deck.status()).toBe(200);
    expect((await deck.json()).slides).toContainEqual(expect.objectContaining({
      kind:"explorer",block:expect.objectContaining({kind:"igcseMensurationLab",model:"frustum"}),
    }));
    const page = await context.newPage();
    await page.goto(url("metric"));
    await page.getByRole("button",{name:"Load teacher assessments"}).click();
    const papers = page.locator("[data-mensuration-assessment]");
    await expect(papers).toHaveCount(2);
    for(const paper of await papers.all()){
      await paper.locator(":scope > summary").click();
      await expect(paper.getByText("28 shared Core and Extended marks. 7 additional Extended marks.")).toBeVisible();
      await expect(paper.locator(":scope > details")).toHaveCount(14);
      const diagram = paper.locator(":scope > details").filter({has:page.locator('img[src^="data:image/svg+xml;base64,"]')}).first();
      await diagram.locator(":scope > summary").click();
      await diagram.getByText("Worked solution",{exact:true}).click();
      await expect(diagram.locator("details[open] ol")).toBeVisible();
    }
    expect((await context.request.post("/api/view/enter",{headers,data:{mode:"ROLE",role:"STUDENT"}})).status()).toBe(200);
    const {lens} = await (await context.request.get("/api/auth/me")).json();
    expect((await context.request.get(endpoint,{headers:{"x-arena-view":lens.nonce}})).status()).toBe(403);
    await page.goto(url("metric"));
    await expect(page.getByRole("button",{name:"Load teacher assessments"})).toHaveCount(0);
    expect(await page.content()).not.toMatch(/M4U-0580-PKG34-\d{2}-[AB]\d{3}/);
    await page.goto(url("notch")+"?exam=M4U-0580-PKG34-05-Q021#challenge");
    const exam = page.locator('#challenge [data-question-id="M4U-0580-PKG34-05-Q021"]');
    await expect(exam).toBeVisible();
    await expect(exam.locator(".support-solution")).toBeEmpty();
    await exam.getByRole("button",{name:"I’ve finished on paper"}).click();
    await exam.getByRole("button",{name:"Worked solution",exact:true}).click();
    await expect(exam.locator(".support-solution")).toBeVisible();
  }finally{await context.close();}
});

test("SVG question labels fit inside their viewboxes when rendered by Chromium",async({page,request})=>{
  for(const {asset} of diagramPatches) {
    const response = await request.get("/api/files/"+asset.file_id);
    expect(response.status()).toBe(200);
    expect(await response.text()).toMatch(/<ellipse\b[^>]* fill="white"[^>]*\/>[\s\S]+<text\b[^>]*>r = /);
  }
  const patches = new Map(diagramPatches.map(({asset})=>[asset.question_uid,asset.path]));
  const paths = [...new Set(bank.assets.map(asset=>patches.get(asset.question_uid) ?? asset.path))];
  const figures = await Promise.all(paths.map(path=>readFile(path,"utf8")));
  await page.setContent('<meta charset="utf-8"><style>svg {width:100%;max-width:420px}</style>'+figures.join(""));
  await page.evaluate(()=>document.fonts.ready);
  for(const width of [360,390,1440]) {
    await page.setViewportSize({width,height:880});
    const clipped = await page.locator("svg").evaluateAll(art=>art.flatMap((svg,index)=>{
      const {x,y,width,height} = (svg as SVGSVGElement).viewBox.baseVal;
      return [...svg.querySelectorAll("text")].filter(text=>{
        const box = text.getBBox();
        return box.x<x-0.5 || box.y<y-0.5 || box.x+box.width>x+width+0.5 || box.y+box.height>y+height+0.5;
      }).map(text=>[index,text.textContent]);
    }));
    expect(clipped.map(([index,label])=>[paths[Number(index)],label])).toEqual([]);
  }
});
