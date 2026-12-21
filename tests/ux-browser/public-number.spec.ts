import { expect, test, type Locator, type Page } from "@playwright/test";
import {fullLesson, hour, lessonPath, reader} from "../../src/lib/public-number-deck";

const route=lessonPath+"#different-types-of-numbers/";
const button=(scope:Page|Locator,name:string)=>scope.getByRole("button",{name,exact:true});
const expectWidth=async (p:Page)=>{
  const errors=await p.evaluate(()=>[document.documentElement,...document.querySelectorAll("main,article,aside,form,[data-lab]")]
    .filter(el=>el.scrollWidth>el.clientWidth+2).map(el=>el.tagName+" "+el.scrollWidth+"/"+el.clientWidth));
  expect(errors).toEqual([]);
};

for(const width of [375,1280])test("full public lesson · every question and model at "+width,async({page})=>{
  test.setTimeout(220000);
  const errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  page.on("request",request=>{
    const url=new URL(request.url());
    if(url.origin===new URL(page.url()).origin && (request.method()==="POST"||url.pathname.startsWith("/api/presentations")))errors.push(url.pathname);
  });
  await page.setViewportSize({width,height:820});
  await page.goto(route+"full/1");
  const left=page.locator("article"),right=page.locator("[data-lab]");
  await expect(left.getByRole("heading",{level:1})).toHaveText(fullLesson[0].title);
  if(width===375)await page.getByLabel("Colour theme").selectOption("Night");
  for (const q of fullLesson){
    await expect(left.getByRole("heading",{level:1})).toHaveText(q.title);
    await expect(right).toHaveAttribute("data-lab",q.model);
    const check=button(left,"Check");
    await check.click();
    await expect(left.locator("[data-correct=false]")).toHaveCount(1);
    if(q.choices){
      const options=left.getByRole("group",{name:"Answer cards"}).locator("button");
      for(const value of q.answer.split("|"))await options.nth(q.choices.indexOf(value)).click();
    }else{
      const values=q.answer.split(",");
      const boxes=left.getByRole("textbox");
      for(const [i,value] of values.entries())await boxes.nth(i).fill(value);
    }
    await check.click();
    await expect(left.locator("[data-correct=true]")).toHaveCount(1);
    if(q.n<58)await left.locator("summary").first().click();
    await button(right,"Check model").click();
    await expect(right.getByRole("button",{name:"Hide result"})).toBeVisible();
    await button(page,"All").click();
    await expect(left.locator("[data-working] p")).toHaveCount(q.steps.length);
    await expect(page.locator(".katex-error")).toHaveCount(0);
    await expectWidth(page);
    if(q.n<60)await button(page,"Next →").click();
  }
  await button(page,"Finish →").click();
  await expect(page.getByRole("dialog")).toContainText("60 correct from 60 attempted");
  expect(errors).toEqual([]);
});

test("public book, 60-minute sequence, switching, saved state and timer",async({page})=>{
  await page.goto(lessonPath);
  await page.getByRole("searchbox").fill("Who owns zero");
  await button(page,"Bookmark question 9").click();
  await page.getByRole("searchbox").fill("");
  await button(page,"Saved (1)").click();
  await page.getByText("Who owns zero?").first().click();
  await expect(page).toHaveURL(/\/60\/9$/);
  await page.getByLabel("Colour theme").selectOption("Lake");
  await page.reload();
  await expect(page.getByLabel("Colour theme")).toHaveValue("Lake");
  await expect(button(page,"Bookmark question")).toHaveAttribute("aria-pressed","true");
  await button(page,"60 min ▾").click();
  await page.getByLabel("Show self-check fields").uncheck();
  await button(page,"Full lesson · 60 questions").click();
  await expect(page.locator("form")).toHaveCount(0);
  await button(page,"Next →").click();
  await expect(page).toHaveURL(/full\/10$/);
  await button(page,"Full lesson ▾").click();
  await page.getByLabel("Show self-check fields").check();
  await button(page,"60 min · 19 questions").click();
  await expect(page).toHaveURL(/60\/12$/);
  await page.goBack();
  await expect(page).toHaveURL(/full\/10$/);
  await page.goForward();
  await expect(page).toHaveURL(/60\/12$/);
  await button(page,"Lesson timer").click();
  await button(page,"60 min").click();
  await button(page,"Start").click();
  await expect(page.locator("dialog output")).toHaveText(/59:5[0-9]/,{timeout:4000});
  await button(page,"Pause").click();await button(page.getByRole("dialog"),"Reset").click();
  await expect(page.locator("dialog output")).toHaveText("60:00");
  await button(page,"Close").click();
  await page.keyboard.press("Home");
  await button(page,"60 min plan").click();
  await expect(page.getByRole("dialog")).toContainText("53–60 min");
  await page.keyboard.press("Escape");
  await button(page,"Start lesson →").click();
  for(const n of hour){
    await expect(page.getByRole("heading",{level:1})).toHaveText(fullLesson[n-1].title);
    if(n!==60)await page.keyboard.press("ArrowRight");
  }
  await button(page,"Chapter and lesson menu").click();
  await button(page.getByRole("dialog"),"Lessons").click();
  await expect(page.getByText(/Resume 60 min/)).toBeVisible();
});

test("classroom touch, model editing, pen, zoom, keyboard and notes",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:1366,height:768}});
  const p=await ctx.newPage(),errors:string[]=[];
  p.on("pageerror",e=>errors.push(e.message));
  await p.goto(route+"60/1");
  const lab=p.locator("[data-lab]");
  await button(p,"Full screen").tap();
  await expect(button(p,"Exit full screen")).toBeVisible();
  const left=p.locator("article");
  for(const [i,v] of ["18","14","21"].entries())await left.getByRole("textbox").nth(i).fill(v);
  await button(left,"Check").tap();await expect(left.locator("[data-correct=false]")).toBeVisible();
  await left.getByRole("textbox").first().fill("17");await button(left,"Check").tap();
  await expect(left.locator("[data-correct=true]")).toBeVisible();
  await button(p,"Reveal 1 / 2").tap();await expect(left.locator("[data-working] p")).toHaveCount(1);
  await button(p,"Hide").tap();await expect(left.locator("[data-working]")).toHaveCount(0);
  await button(lab,"Edit").tap();await lab.getByRole("spinbutton").first().fill("22");await button(lab,"Apply").tap();
  await expect(lab.getByRole("slider").first()).toHaveValue("22");
  await button(lab,"Reset").tap();await expect(lab.getByRole("slider").first()).toHaveValue("17");
  const model=lab.getByRole("img");
  const baseline=(await model.boundingBox())!.width;
  await button(p,"Zoom").tap();expect((await model.boundingBox())!.width).toBeGreaterThan(baseline*1.25);
  await button(p,"Fit").tap();
  await button(p,"Board").tap();
  const layer=p.locator('[aria-label="Drawing layer"]');
  await layer.tap({position:{x:65,y:60}});
  await expect(layer.locator("[data-stroke]")).toHaveCount(1);
  await button(p,"Clear").tap();await expect(layer.locator("[data-stroke]")).toHaveCount(0);
  await p.keyboard.press("Control+z");await expect(layer.locator("[data-stroke]")).toHaveCount(1);
  await button(p,"Erase").tap();await layer.tap({position:{x:65,y:60}});
  await expect(layer.locator("[data-stroke]")).toHaveCount(0);
  await button(p,"Model").tap();await button(p,"Notes").tap();
  await p.getByLabel("My notes for this screen").fill("Check the last group");
  await button(p,"Close").tap();await button(p,"Next →").tap();await button(p,"Previous").tap();
  await expect(left.locator("[data-correct=true]")).toBeVisible();
  await button(p,"Notes").tap();await expect(p.getByLabel("My notes for this screen")).toHaveValue("Check the last group");
  await button(p,"Close").tap();await button(p,"Exit full screen").tap();
  expect(errors).toEqual([]);await ctx.close();
});

test("original reading route and public handout",async({page})=>{
  await page.goto(reader+"#number-recall");
  await expect(page.getByRole("link",{name:/Different types of numbers · Start/})).toHaveAttribute("href",route+"60");
  await expect(page.locator("#practice [data-question-id]").first()).toHaveAttribute("data-question-id","igcse-0580-number-classify-P1-0");
  await page.goto(reader+"?view=number-summary");
  await expect(page.locator("article").first()).toBeVisible();
  const pdf=(await page.pdf({format:"A4",preferCSSPageSize:true})).toString("latin1");
  expect([...pdf.matchAll(/\/Type\s*\/Page\b/g)]).toHaveLength(1);
});
