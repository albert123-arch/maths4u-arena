import { expect, test } from "@playwright/test";
import { checkNumberChapter } from "./igcse-number-chapter";

const prefix="igcse-0580-graphs-functions-";
const route="/courses/maths4u-0580/topics/"+prefix;
const id=(number:string)=>"M4U-0580-PKG28-"+number;
const topics=Object.fromEntries(["straight-lines","quadratic-plots","reciprocal-plots","graphical-equations","cubic-plots",
  "fractional-power-plots","exponential-plots"].map(key=>[key,[key]]));

checkNumberChapter({
  prefix,topics,tableTopics:Object.keys(topics).filter(key=>key!=="straight-lines"),labAttribute:"data-function-graphs-lab",explorerKind:"functionGraphsLab",
  classroomTopic:"fractional-power-plots",examTopic:"quadratic-plots",examQuestion:id("02-Q002"),
  exercise:async(lab,name)=>{
    const reveal=lab.getByRole("button",{name:"Reveal reference curve"});
    const paths=lab.locator("[data-function-reference]");
    const dots=lab.locator("[data-function-point]");
    await expect(paths).toHaveCount(0);
    await expect(lab.getByRole("cell").first()).toHaveText("?");
    if(name==="straight-lines"){
      await lab.getByRole("textbox",{name:"Plot x"}).fill("-1");
      const y=lab.getByRole("textbox",{name:"Plot y"});
      await y.fill("-1");
      await lab.getByRole("button",{name:"Check output"}).click();
      await expect(lab.getByRole("status")).toContainText("Correct output");
      await y.press("Enter");
      await expect(dots).toHaveCount(1);
      const grid=lab.locator("[data-function-grid]");
      const bounds=(await grid.boundingBox())!;
      await grid.click({position:{x:bounds.width*.75,y:bounds.height*16/44}});
      await expect(lab.getByText("Your points",{exact:false})).toContainText("(2, 6)");
      await lab.getByRole("button",{name:"Undo point"}).click();
      await expect(dots).toHaveCount(1);
    }
    if(name==="reciprocal-plots"){
      await lab.getByRole("textbox",{name:"Plot x"}).fill("0");
      await lab.getByRole("textbox",{name:"Plot y"}).fill("0");
      await lab.getByRole("button",{name:"Add point"}).click();
      await expect(lab.getByRole("status")).toContainText("outside the real domain");
      await expect(dots).toHaveCount(0);
    }
    if(name==="quadratic-plots")await lab.getByRole("combobox",{name:"Squared coefficient"}).selectOption("-1");
    await reveal.click();
    await expect(paths).toHaveCount(name==="reciprocal-plots"?2:1);
    if(name==="reciprocal-plots")await expect(lab.getByRole("rowheader",{name:"0",exact:true}).locator("..").getByRole("cell")).toHaveText("Undefined");
    if(name==="graphical-equations"){
      await expect(lab.locator("[data-function-intersection]")).toHaveCount(2);
      await lab.getByRole("slider",{name:"Comparison intercept",exact:true}).press("Home");
      await reveal.click();
      await expect(lab.getByText("No intersection in the displayed interval.")).toBeVisible();
    }
    if(name==="fractional-power-plots"){
      const zero=lab.getByRole("rowheader",{name:"0",exact:true}).locator("..").getByRole("cell");
      await expect(zero).toHaveText("0");
      const kind=lab.getByRole("combobox",{name:"Power rule"});
      await kind.selectOption("1");
      await reveal.click();
      await expect(zero).toHaveText("Undefined");
      await kind.selectOption("2");
      await reveal.click();
      await expect(paths).toHaveCount(2);
    }
    if(name==="exponential-plots"){
      await expect(lab.getByText(/First whole period meeting the threshold: 2/)).toBeVisible();
      await lab.getByRole("combobox",{name:"Model"}).selectOption("1");
      await reveal.click();
      await expect(lab.getByText(/First whole period meeting the threshold: 0/)).toBeVisible();
    }
    await lab.getByRole("button",{name:"Reset graph"}).click();
    await expect(dots).toHaveCount(0);
    await expect(paths).toHaveCount(0);
  },
});

test("touch input maps to the independent axes on a resized grid",async({browser,baseURL})=>{
  const context=await browser.newContext({baseURL,hasTouch:true,isMobile:true,viewport:{width:390,height:900}});
  try{
    const page=await context.newPage();
    await page.goto(route+"straight-lines");
    const lab=page.locator('[data-function-graphs-lab="straight-lines"]');
    const grid=lab.locator("[data-function-grid]");
    for(const width of [390,360]){
      await page.setViewportSize({width,height:900});
      await grid.scrollIntoViewIfNeeded();
      const bounds=(await grid.boundingBox())!;
      await grid.tap({position:{x:bounds.width*.75,y:bounds.height*16/44}});
      await expect(lab.getByRole("status")).toHaveText("Plotted (2, 6).");
      await lab.getByRole("button",{name:"Reset graph"}).tap();
    }
  }finally{await context.close();}
});

test("graphical roots require every distinct answer and restore the guest response",async({page})=>{
  await page.goto(route+"graphical-equations?paper=3&item="+id("04-Q001")+"#practice");
  const practice=page.locator("#practice [data-question-viewer]");
  await expect(practice).toHaveAttribute("data-question-id",id("04-Q001"));
  const input=practice.getByRole("textbox");
  await input.fill("2.4");
  await practice.getByRole("button",{name:"Check answer"}).click();
  await expect(practice).toContainText("Look again");
  await input.fill("2.4, -0.4");
  await practice.getByRole("button",{name:"Check answer"}).click();
  await expect(practice).toContainText("All final answers are correct");
  await page.reload();
  await expect(input).toHaveValue("2.4, -0.4");
});

test("calculator chapter tests keep their figures and gate the completed construction",async({page})=>{
  await page.goto(route+"cubic-plots?paper=1#practice");
  await expect(page).toHaveURL(/graphical-equations\?paper=1/);
  const papers=page.locator('[data-chapter-test^="0580-graphs-functions-test-"]');
  for(const paper of [1,2,3,4]){
    await page.goto(route+"straight-lines?paper="+paper);
    await expect(page.getByRole("navigation",{name:"Graphs of functions paper practice"}).getByRole("link",{name:"Paper "+paper})).toHaveAttribute("aria-current","page");
    await expect(papers).toHaveCount(Math.max(0,paper-2));
    if(paper<3)continue;
    const assessment=papers.nth(paper-3);
    const drawing=assessment.locator("#"+id(paper===3?"01-T001":"05-T001"));
    await expect(assessment.locator(":scope > details")).toHaveCount(paper===3?12:13);
    await drawing.locator(":scope > summary").click();
    const statement=drawing.getByRole("img",{name:/Blank coordinate grid/});
    await expect(statement).toBeVisible();
    await expect.poll(()=>statement.evaluate((img:HTMLImageElement)=>img.naturalWidth)).toBeGreaterThan(0);
    await expect(drawing.getByText("Worked solution",{exact:true})).toHaveCount(0);
    await assessment.getByRole("button",{name:"I’ve finished the test"}).click();
    await drawing.getByText("Worked solution",{exact:true}).click();
    const completed=drawing.locator('img[src^="data:image/svg+xml;base64,"]');
    await expect(completed).toBeVisible();
    await expect.poll(()=>completed.evaluate((img:HTMLImageElement)=>img.naturalWidth)).toBeGreaterThan(0);
  }
});
