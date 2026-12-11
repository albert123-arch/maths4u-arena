import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

const prefix="igcse-0580-coordinate-";
const url=(key:string)=>"/courses/maths4u-0580/topics/"+prefix+key;
const answers:Record<string,string>={coordinates:"(-3, 2)","drawing-lines":"3","grid-gradients":"-1/2",
  "coordinate-gradients":"-1/2","midpoint-length":"(0, -1/2)",equations:"1","general-form-lines":"-2/3",
  parallel:"2/3",perpendicular:"-3/2","perpendicular-bisectors":"(0, -1/2)"};

for(const [key,answer] of Object.entries(answers)){
  test(`${key} notes and model work from 360 to 1440px`,async({page})=>{
    const errors:string[]=[];
    page.on("pageerror",error=>errors.push(error.message));
    await page.setViewportSize({width:375,height:900});
    expect((await page.goto(url(key)))?.status()).toBe(200);
    const lab=page.locator(`#notes [data-coordinate-lab="${key}"]`);
    await expect(lab).toBeVisible();
    await expect(lab.locator("[data-coordinate-result]")).toHaveCount(0);
    if(key==="drawing-lines"){
      for(const [x,y] of [[-2,-1],[2,3],[0,1]]){
        await lab.getByRole("spinbutton",{name:"Plot x"}).fill(String(x));
        await lab.getByRole("spinbutton",{name:"Plot y"}).fill(String(y));
        await lab.getByRole("button",{name:"Add point"}).click();
      }
      await expect(lab.locator('[data-coordinate-line="geometry"]')).toHaveCount(0);
    }
    await lab.getByRole("textbox").fill(answer);
    await lab.getByRole("button",{name:"Check prediction and reveal"}).click();
    await expect(lab.getByText("Correct prediction.")).toBeVisible();
    await expect(lab.locator("[data-coordinate-result]")).toBeVisible();
    if(key==="drawing-lines") await expect(lab.getByRole("table").locator("tbody tr")).toHaveCount(3);
    for(const width of [360,375,390,1280,1440]){
      await page.setViewportSize({width,height:900});
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
      expect((await lab.locator("[data-coordinate-grid]").boundingBox())!.width).toBeLessThanOrEqual(width);
    }
    await expect(page.locator(".katex-error")).toHaveCount(0);
    expect(errors).toEqual([]);
  });
}

test("touch and keyboard plot the same coordinates and two distinct points are required",async({browser,baseURL})=>{
  const context=await browser.newContext({baseURL,isMobile:true,hasTouch:true,viewport:{width:390,height:900}});
  try{
    const page=await context.newPage();
    await page.goto(url("drawing-lines"));
    const lab=page.locator("[data-coordinate-lab]"), grid=lab.locator("[data-coordinate-grid]");
    await lab.getByRole("textbox").fill("3");
    await lab.getByRole("button",{name:"Check prediction and reveal"}).tap();
    await expect(lab.getByText("Plot two distinct points before revealing the line.")).toBeVisible();
    await grid.scrollIntoViewIfNeeded();
    const box=(await grid.boundingBox())!;
    await page.touchscreen.tap(box.x+box.width*(184-36)/352,box.y+box.height*(164+18)/337);
    await expect(grid.locator('[data-coordinate-point="P1"]')).toHaveAttribute("data-x","-2");
    await expect(grid.locator('[data-coordinate-point="P1"]')).toHaveAttribute("data-y","-1");
    const add=async(x:string,y:string)=>{
      await lab.getByRole("spinbutton",{name:"Plot x"}).fill(x);
      const input=lab.getByRole("spinbutton",{name:"Plot y"});
      await input.fill(y);
      await input.press("Enter");
    };
    await add("-2","-1");
    await expect(lab.getByText("Choose a different point.")).toBeVisible();
    await add("2","3");
    await add("0","2");
    await lab.getByRole("button",{name:"Check prediction and reveal"}).tap();
    await expect(lab.getByText(/Some plotted points miss the line/)).toBeVisible();
    await expect(grid.locator('[data-coordinate-line="geometry"]')).toHaveCount(1);
  }finally{await context.close();}
});

test("the grid-only gradient changes square scaling and the keyboard can make the line vertical",async({page})=>{
  await page.goto(url("grid-gradients"));
  const lab=page.locator("[data-coordinate-lab]"), plot=lab.locator("[data-coordinate-grid]");
  await expect(plot).toHaveAttribute("data-x-scale","18");
  await expect(plot).toHaveAttribute("data-y-scale","18");
  await lab.getByRole("checkbox",{name:"Double the units per y-grid step"}).check();
  await expect(plot).toHaveAttribute("data-y-scale","9");
  const slider=lab.getByRole("slider",{name:"B x-coordinate"});
  await slider.press("Home");
  await slider.press("ArrowRight");
  await slider.press("ArrowRight");
  await lab.getByRole("textbox").fill("undefined");
  await lab.getByRole("button",{name:"Check prediction and reveal"}).click();
  await expect(lab.getByText("Correct prediction.")).toBeVisible();
  await expect(lab.getByText(/The line is vertical/)).toBeVisible();
});

test("Core routes redirect Extended lessons and ten revision sheets are one A4 page each",async({page})=>{
  await page.goto(url("coordinate-gradients")+"?paper=1");
  await expect(page).toHaveURL(/grid-gradients\?paper=1#practice$/);
  await page.goto(url("perpendicular-bisectors")+"?paper=3");
  await expect(page).toHaveURL(/parallel\?paper=3#practice$/);
  await page.goto(url("midpoint-length")+"?paper=2&item=M4U-0580-PKG32-05-Q002");
  await expect(page.locator('[data-question-id="M4U-0580-PKG32-05-Q002"]')).toHaveCount(0);
  await page.goto(url("midpoint-length")+"?paper=4&item=M4U-0580-PKG32-05-Q002#practice");
  await expect(page.locator('[data-question-id="M4U-0580-PKG32-05-Q002"]')).toHaveCount(1);
  for(const key of Object.keys(answers)){
    expect((await page.goto(url(key)+"?view=revision"))?.status()).toBe(200);
    const pdf=(await page.pdf({format:"A4",preferCSSPageSize:true})).toString("latin1");
    expect([...pdf.matchAll(/\/Type\s*\/Page\b/g)],key).toHaveLength(1);
    expect(pdf).toMatch(/\/MediaBox\s*\[0 0 59[3456]\.\d+ 84[0123]\.\d+\]/);
  }
});

test("staff papers distinguish Core and Extended and student preview keeps only ordinary worked solutions",async({browser,request,baseURL})=>{
  expect(new URL(baseURL!).hostname).toBe("127.0.0.1");
  const accounts=JSON.parse(await readFile(process.env.ARENA_UX_ACCOUNTS_FILE!,"utf8"));
  const headers={Origin:baseURL!}, endpoint="/api/learning/coordinate-geometry-assessments";
  expect((await request.get(endpoint)).status()).toBe(401);
  expect(accounts.student.username).toMatch(/^stage2\.qa\.student\./);
  expect((await request.post("/api/auth/login",{headers,data:accounts.student})).status()).toBe(200);
  expect((await request.get(endpoint)).status()).toBe(403);
  const context=await browser.newContext({baseURL,viewport:{width:375,height:900}});
  try{
    expect(accounts.teacher.username).toMatch(/^stage2\.qa\.teacher\./);
    expect((await context.request.post("/api/auth/login",{headers,data:accounts.teacher})).status()).toBe(200);
    const deck=await context.request.get("/api/teaching/topics/"+prefix+"grid-gradients/classroom");
    expect(deck.status()).toBe(200);
    expect((await deck.json()).slides).toContainEqual(expect.objectContaining({
      kind:"explorer",block:expect.objectContaining({kind:"igcseCoordinatesLab"}),
    }));
    const page=await context.newPage();
    await page.goto(url("coordinates"));
    await page.getByRole("button",{name:"Load teacher assessments"}).click();
    const papers=page.locator("[data-coordinate-geometry-assessment]");
    await expect(papers).toHaveCount(2);
    for(const paper of await papers.all()){
      await paper.locator(":scope > summary").click();
      await expect(paper.getByText("12 shared Core and Extended marks. 21 additional Extended marks.")).toBeVisible();
      const items=paper.locator(":scope > details");
      await expect(items).toHaveCount(13);
      const plot=items.nth(1);
      await plot.locator(":scope > summary").click();
      await expect(plot.locator('img[src^="data:image/svg+xml;base64,"]').first()).toBeVisible();
      await plot.getByText("Worked solution",{exact:true}).click();
      await expect(plot.locator('details[open] img[src^="data:image/svg+xml;base64,"]')).toBeVisible();
    }
    expect((await context.request.post("/api/view/enter",{headers,data:{mode:"ROLE",role:"STUDENT"}})).status()).toBe(200);
    const {lens}=await (await context.request.get("/api/auth/me")).json();
    expect((await context.request.get(endpoint,{headers:{"x-arena-view":lens.nonce}})).status()).toBe(403);
    await page.goto(url("coordinates"));
    await expect(page.getByRole("button",{name:"Load teacher assessments"})).toHaveCount(0);
    expect(await page.content()).not.toMatch(/M4U-0580-PKG32-\d{2}-[AB]\d{3}/);
    await page.goto(url("drawing-lines")+"?exam=M4U-0580-PKG32-02-Q001#challenge");
    const exam=page.locator('#challenge [data-question-id="M4U-0580-PKG32-02-Q001"]');
    await expect(exam).toBeVisible();
    await expect(exam.locator(".support-solution")).toBeEmpty();
    await exam.getByRole("button",{name:"I’ve finished on paper"}).click();
    await exam.getByRole("button",{name:"Worked solution",exact:true}).click();
    await expect(exam.locator(".support-solution")).toBeVisible();
  }finally{await context.close();}
});
