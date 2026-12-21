import { expect, test, type Locator, type Page } from "@playwright/test";

const symmetry = "/courses/maths4u-0862-stage-7/topics/lower-0862-s7-polygons-symmetry";
const prisms = "/courses/maths4u-0862-stage-8/topics/lower-0862-s8-solids";
const button = (area:Locator,name:string)=>area.getByRole("button",{name,exact:true});
const field = (area:Locator,key:string)=>area.locator('[data-lesson-check="'+key+'"]');

async function answer(part:Locator,key:string,value:string,correct=true,touch=false) {
  const target=field(part,key);
  await target.locator("input").fill(value);
  if(touch) await button(target,"Check").tap();
  else await button(target,"Check").click();
  await expect(target.getByRole("status")).toHaveAttribute("data-correct",String(correct),{timeout:6000});
}

async function plot(page:Page,step:Locator,x:number,y:number,touch:boolean) {
  const svg=step.getByRole("img");
  await svg.scrollIntoViewIfNeeded();
  const box=(await svg.boundingBox())!;
  const scale=Math.min(box.width/384,box.height/375);
  const px=box.x+box.width/2+scale*(42+x*38-192);
  const py=box.y+box.height/2+scale*(328-y*38-187.5);
  if(touch) await page.touchscreen.tap(px,py);
  else {
    await page.mouse.move(px+scale*38,py);
    await page.mouse.down();
    await page.mouse.move(px,py,{steps:4});
    await page.mouse.up();
  }
}

for(const width of [375,1280]) {
  test.describe("Stage 4 lessons at "+width,()=>{
    const touch=width===375;
    test.use({viewport:{width,height:850},hasTouch:touch,reducedMotion:"reduce"});

    test("predict, measure, turn, construct and check in both formats",async({page})=>{
      const errors:string[]=[];
      page.on("pageerror",e=>errors.push(e.message));
      await page.goto(symmetry+"#fold-test");
      const read=page.locator("#fold-lesson"), modal=page.locator("dialog[open]");
      await expect(read.locator(":scope > section")).toHaveCount(8);
      await button(read,"Diagonal").click();
      await expect(read.locator("#fold-test")).toContainText("do not fit");
      await answer(read,"lines","4",false,touch);
      await answer(read,"lines","2",true,touch);
      await button(read,"R (5, 2)").click();
      await expect(read.locator("#fold-predict")).toContainText("too low");
      await button(read,"Q (5, 4)").click();
      await button(read,"Present step 3").click();
      await button(modal,"Record").click();
      await modal.getByRole("slider").press("End");
      await expect(modal.getByRole("img")).toHaveAccessibleName(/P′ at \(7, 4\)/);
      await button(modal,"Record").click();
      await modal.getByRole("slider").press("Home");
      await expect(modal).toContainText("stays at P");
      await expect(modal.locator("tbody tr")).toHaveCount(3);
      await button(modal,"Reset model").click();
      await expect(modal.getByRole("slider")).toHaveValue("3");
      await expect(modal.locator("tbody tr")).toHaveCount(1);
      await button(modal,"Next").click();
      await button(modal,"Turn 90°").click();
      await expect(modal).toContainText("Keep turning");
      await button(modal,"Square").click();
      for(let i=0;i<4;i++)await button(modal,"Turn 90°").click();
      await expect(modal).toContainText("360° · The edges match");
      await answer(modal,"order","4");
      await button(modal,"Next").click();
      await button(modal,"Next step").click();
      await answer(modal,"axis","-3");
      await button(modal,"Next").click();
      await button(modal,"Check").click();
      await expect(modal.getByRole("status")).toContainText("Place A′");
      for(const [i,label] of ["A′","B′","C′"].entries()){
        await button(modal,label).click();
        await plot(page,modal,[1,5,2][i],[3,3,1][i],touch);
        await expect(modal.getByLabel("x for "+label)).toHaveValue(String([-3,1,-2][i]));
      }
      await button(modal,"Check").click();
      await expect(modal.getByRole("status")).toContainText("Correct.");
      await button(modal,"Read").click();
      await expect(read.locator("#fold-make")).toContainText("C′ (-2, -3)");
      await button(read,"Present step 7").click();
      const x=modal.getByLabel("x for P′"), y=modal.getByLabel("y for P′");
      await x.fill("9"); await y.fill("1");
      await expect(modal.getByRole("alert")).toContainText("between 0 and 8");
      await x.fill("3"); await y.press("Enter");
      await expect(modal.getByRole("status")).toContainText("right angle");
      await x.fill("4"); await y.press("Enter");
      await expect(modal.getByRole("status")).toContainText("Correct.");
      await button(modal,"Reset model").click();
      await expect(x).toHaveValue("");
      await button(modal,"Next").click();
      await answer(modal,"mirror","4");
      await button(modal,"Back to Read").click();
      await expect(field(read,"lines").getByRole("status")).toContainText("Correct.");
      expect(errors).toEqual([]);
    });

    test("turn and join real prisms, measure, compare and recover a length",async({page})=>{
      const errors:string[]=[];
      page.on("pageerror",e=>errors.push(e.message));
      await page.goto(prisms+"#present-layers-box");
      const read=page.locator("#layers-lesson"), modal=page.locator("dialog[open]");
      await expect(modal.getByRole("img")).toBeVisible();
      const first=modal.locator("polygon").first();
      const original=await first.getAttribute("points");
      await modal.getByRole("slider").press("Home");
      await expect(first).not.toHaveAttribute("points",original!);
      await button(modal,"Reset view").click();
      await expect(first).toHaveAttribute("points",original!);
      if(touch) await button(modal,"Join second prism").tap();
      else await button(modal,"Join second prism").click();
      await expect(modal).toContainText("Whole box · 120 cm³");
      await button(modal,"End").click();
      await expect(modal.locator("polygon")).toHaveCount(2);
      await button(modal,"Side").click();
      await expect(modal.getByRole("img")).toHaveAccessibleName(/Side view/);
      await button(modal,"Next").click();
      await button(modal,"Record").click();
      await button(modal,"10 cm").click();
      await button(modal,"Record").click();
      await expect(modal.locator("tbody tr").nth(1).locator("td")).toHaveText(["12","120"]);
      await modal.getByLabel(/Length between ends/).press("Home");
      await expect(modal).toContainText("One prism · 24 cm³");
      await button(modal,"Read").click();
      const lab=read.locator("#layers-change");
      await expect(lab.locator("tbody tr")).toHaveCount(3);
      await button(lab,"Reset model").click();
      await expect(lab.locator("tbody tr")).toHaveCount(1);
      await expect(lab).toContainText("60 cm³");
      await answer(read,"end","24",false,touch);
      await answer(read,"end","12",true,touch);
      await button(read,"Show all steps").click();
      await expect(read.locator("ol li")).toHaveCount(4);
      for(const [key,value] of [["area","24"],["volume","216"],["length","7"],["compare","10"],["fix","90"]]) {
        await answer(read,key,value);
      }
      expect(errors).toEqual([]);
    });
  });
}

test.describe("Touch panel",()=>{
  test.use({viewport:{width:1366,height:768},hasTouch:true});
  for(const compat of [false,true])test(compat?"no native dialog or full screen, failed request and retry":"board presentation, full screen and back",async({page})=>{
    const errors:string[]=[];
    page.on("pageerror",e=>errors.push(e.message));
    if(compat) await page.addInitScript(()=>{
      Object.defineProperty(HTMLDialogElement.prototype,"showModal",{value:undefined});
      Object.defineProperty(Element.prototype,"requestFullscreen",{value:undefined});
    });
    await page.goto(symmetry+"#fold-test");
    const read=page.locator("#fold-lesson"), modal=page.locator("dialog[open]");
    if(!compat) await page.locator(".square-nav").getByRole("button",{name:"Board",exact:true}).tap();
    await button(read,"Present step 1").tap();
    await button(modal,"Full screen").tap();
    if(compat) await expect(modal).toContainText("Continue in this window");
    else await expect(button(modal,"Exit full screen")).toBeVisible();
    await expect(modal.getByRole("img")).toBeInViewport();
    await expect(modal.getByRole("heading")).toBeInViewport();
    const check=field(modal,"lines");
    if(compat){
      await page.route("**/learning/study-check",route=>route.abort(),{times:1});
      await check.locator("input").fill("2");
      await button(check,"Check").tap();
      await button(check,"Retry").tap();
      await expect(check.getByRole("status")).toContainText("Correct.");
      await page.keyboard.press("Escape");
    } else {
      await answer(modal,"lines","2",true,true);
      await button(modal,"Exit full screen").tap();
      await button(modal,"Read").tap();
    }
    await expect(modal).toHaveCount(0);
    await expect(field(read,"lines").getByRole("status")).toContainText("Correct.");
    expect(errors).toEqual([]);
  });
});

for(const [key,path] of [["fold",symmetry],["layers",prisms]]) {
  test(key+" is responsive and prints a single A4 page",async({page})=>{
    await page.emulateMedia({colorScheme:"dark"});
    await page.goto(path);
    const read=page.locator("#"+key+"-lesson");
    await button(read,"Show all steps").click();
    for(const width of [320,375,1280]) {
      await page.setViewportSize({width,height:860});
      expect(await read.locator(":scope > section").evaluateAll(nodes=>nodes.filter(n=>n.scrollWidth>n.clientWidth+1).map(n=>n.id))).toEqual([]);
      await expect(read.locator(".katex-error")).toHaveCount(0);
    }
    const sheet=await read.getByRole("link",{name:/A4 summary/}).getAttribute("href");
    expect(sheet).toBe(path+"?view="+key+"-summary");
    await read.getByRole("link",{name:/Go to practice/}).click();
    await expect(page).toHaveURL(/#practice$/);
    await expect(page.locator("#practice .square-question").first()).toBeVisible();
    await page.goto(sheet!);
    await expect(page.locator('article svg[role="img"]')).toHaveCount(2);
    await expect(page.locator("input,video,.katex-error")).toHaveCount(0);
    const pdf=(await page.pdf({format:"A4",preferCSSPageSize:true})).toString("latin1");
    expect([...pdf.matchAll(/\/Type\s*\/Page\b/g)]).toHaveLength(1);
    expect(pdf).toMatch(/\/MediaBox\s*\[0 0 59[3456]\.\d+ 84[0123]\.\d+\]/);
    await page.getByRole("link",{name:/Back to the lesson/}).click();
    await expect(page).toHaveURL(new RegExp("#"+key+"-lesson$"));
  });
}
