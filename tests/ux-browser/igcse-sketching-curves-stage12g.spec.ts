import { expect, test } from "@playwright/test";
import { checkNumberChapter } from "./igcse-number-chapter";

const prefix="igcse-0580-sketch-";
const route="/courses/maths4u-0580/topics/"+prefix;
const id=(number:string)=>"M4U-0580-PKG29-"+number;
const topics=Object.fromEntries(["lines","parabolas","turning-points","cubics","reciprocals","exponentials"].map(k=>[k,[k]]));

checkNumberChapter({
  prefix,topics,labAttribute:"data-sketch-curves-lab",explorerKind:"sketchCurvesLab",classroomTopic:"reciprocals",
  examTopic:"parabolas",examQuestion:id("02-Q002"),
  exercise:async lab=>{
    const picker=lab.getByRole("combobox",{name:"Sketch case"});
    await expect(picker.getByRole("option")).toHaveCount(10);
    const surface=lab.locator("[data-sketch-surface]");
    const reference=surface.locator("[data-sketch-reference]");
    await expect(reference).toHaveCount(0);
    await expect(surface.locator("image")).toHaveAttribute("href",/-model01-axes\.svg$/);
    await picker.selectOption("9");
    await expect(surface.locator("image")).toHaveAttribute("href",/-model10-axes\.svg$/);
    await lab.getByRole("button",{name:"Reveal reference sketch"}).click();
    await expect(reference).toHaveAttribute("href",/-model10-reference\.svg$/);
    await picker.selectOption("0");
    await expect(reference).toHaveCount(0);
  },
});

test("the native feature check grades keyboard input before reference reveal",async({page})=>{
  await page.goto(route+"lines");
  const lab=page.locator("[data-sketch-curves-lab]");
  const check=lab.getByRole("form",{name:"Predict the features quick check"});
  await check.getByLabel("Gradient",{exact:true}).fill("sqrt(4)");
  await check.getByLabel("y-intercept value",{exact:true}).fill("y=-5");
  await check.getByRole("radio",{name:"Rises",exact:true}).check();
  await check.getByLabel("All real x-intercept values").fill("{2.5, 5/2}");
  await check.getByRole("button",{name:"Check",exact:true}).click();
  await expect(check.locator('[data-status="retry"]')).toBeVisible();
  await check.getByLabel("All real x-intercept values").fill("x=5/2");
  await check.getByRole("button",{name:"Check",exact:true}).click();
  await expect(check.locator('[data-status="correct"]')).toBeVisible();
  await expect(lab.locator("[data-sketch-reference]")).toHaveCount(0);
});

test("mouse strokes, the comparison overlay and diagram zoom share the same coordinate system",async({page})=>{
  await page.setViewportSize({width:390,height:900});
  await page.goto(route+"reciprocals");
  const lab=page.locator("[data-sketch-curves-lab]");
  const svg=lab.locator("[data-sketch-surface]");
  const fit=(await svg.boundingBox())!;
  const slider=lab.getByRole("slider",{name:"Diagram size",exact:true});
  await slider.press("Home");
  await expect.poll(async()=>(await svg.boundingBox())!.width/fit.width).toBeLessThan(.3);
  await lab.getByRole("button",{name:"Fit diagram"}).click();
  await expect.poll(async()=>(await svg.boundingBox())!.width).toBeCloseTo(fit.width,0);

  await svg.scrollIntoViewIfNeeded();
  const rect=(await svg.boundingBox())!;
  const stroke=async(from:number,to:number)=>{
    await page.mouse.move(rect.x+rect.width*from,rect.y+rect.height*.65);
    await page.mouse.down();
    await page.mouse.move(rect.x+rect.width*to,rect.y+rect.height*.35,{steps:6});
    await page.mouse.up();
  };
  await stroke(.18,.4);
  await stroke(.63,.86);
  const strokes=svg.locator("[data-sketch-stroke]");
  await expect(strokes).toHaveCount(2);
  await lab.getByRole("button",{name:"Reveal reference sketch"}).click();
  await expect(svg.locator("[data-sketch-reference]")).toHaveCount(1);
  await expect(strokes).toHaveCount(2);
  await lab.getByRole("button",{name:"Undo stroke"}).click();
  await expect(strokes).toHaveCount(1);
  await lab.getByRole("button",{name:"Clear sketch"}).click();
  await expect(strokes).toHaveCount(0);
  await lab.getByRole("combobox",{name:"Sketch case"}).selectOption("2");
  await expect(svg.locator("[data-sketch-reference]")).toHaveCount(0);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(391);
});

test("touch produces a separate stroke after a viewport resize",async({browser,baseURL})=>{
  const context=await browser.newContext({baseURL,isMobile:true,hasTouch:true,viewport:{width:390,height:900}});
  try{
    const page=await context.newPage();
    const cdp=await context.newCDPSession(page);
    await page.goto(route+"parabolas");
    const svg=page.locator("[data-sketch-surface]");
    for(const [index,width] of [390,360].entries()){
      await page.setViewportSize({width,height:900});
      await svg.scrollIntoViewIfNeeded();
      const rect=(await svg.boundingBox())!;
      const sample=(x:number,y:number)=>({x:rect.x+rect.width*x,y:rect.y+rect.height*y});
      await cdp.send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[sample(.3,.3)]});
      await cdp.send("Input.dispatchTouchEvent",{type:"touchMove",touchPoints:[sample(.5,.6)]});
      await cdp.send("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});
      const strokes=svg.locator("[data-sketch-stroke]");
      await expect(strokes).toHaveCount(index+1);
      const firstPoint=(await strokes.nth(index).getAttribute("points"))!.split(" ")[0].split(",").map(Number);
      expect(firstPoint[0]).toBeCloseTo(192,-1);
      expect(firstPoint[1]).toBeCloseTo(120,-1);
    }
  }finally{await context.close();}
});

test("ordinary practice requires a complete exact root set and restores guest responses",async({page})=>{
  await page.goto(route+"lines?paper=1&item="+id("01-Q001")+"#practice");
  const practice=page.locator("#practice [data-question-viewer]");
  await expect(practice).toHaveAttribute("data-question-id",id("01-Q001"));
  await practice.getByLabel("Gradient",{exact:true}).fill("2");
  await practice.getByLabel("y-intercept value",{exact:true}).fill("-5");
  await practice.getByRole("radio",{name:"Rises",exact:true}).check();
  const root=practice.getByLabel("All real x-intercept values");
  await root.fill("5/2, 2.5");
  await practice.getByRole("button",{name:"Check answer"}).click();
  await expect(practice).toContainText("Look again");
  await root.fill("5/2");
  await practice.getByRole("button",{name:"Check answer"}).click();
  await expect(practice).toContainText("All final answers are correct");
  await page.reload();
  await expect(root).toHaveValue("5/2");
});

test("both chapter tests keep their drawings behind the finished-test control",async({page})=>{
  await page.goto(route+"turning-points?paper=1#practice");
  await expect(page).toHaveURL(/parabolas\?paper=1/);
  const papers=page.locator('[data-chapter-test^="0580-sketch-curves-test-"]');
  for(const paper of [1,2,3,4]){
    await page.goto(route+"lines?paper="+paper);
    await expect(page.getByRole("navigation",{name:"Sketching curves paper practice"}).getByRole("link",{name:"Paper "+paper})).toHaveAttribute("aria-current","page");
    await expect(papers).toHaveCount(paper%2?1:2);
    if(paper>2)continue;
    const assessment=papers.nth(paper-1);
    const rows=assessment.locator(":scope > details");
    await expect(rows).toHaveCount(paper===1?6:16);
    const item=assessment.locator("details").filter({has:page.getByText("Question 2",{exact:true})}).first();
    await item.locator(":scope > summary").click();
    const drawing=item.locator('img[src^="data:image/svg+xml;base64,"]');
    await expect(drawing).toHaveCount(0);
    await assessment.getByRole("button",{name:"I’ve finished the test"}).click();
    await expect(assessment.getByText("Worked solution",{exact:true})).toHaveCount(paper===1?6:16);
    await item.getByText("Worked solution",{exact:true}).click();
    await expect(drawing).toBeVisible();
    await expect.poll(()=>drawing.evaluate((img:HTMLImageElement)=>img.naturalWidth)).toBeGreaterThan(0);
  }
});
