import { expect, test, type Locator } from "@playwright/test";
import { numberPilots, type NumberTopic } from "../../src/lib/number-lesson-index";

const path="/courses/maths4u-0580/topics/";
const answers:Record<NumberTopic,string[]>={
  classify:["-4","three billion six million fifty two","6000000","8072000009","3/8","2,5"],
  factors:["6","9","1,3,9,27,81","68,85,102","1","97"],
  "prime-products":["11","2","2^2*3^2*11","3","2*3^2*5^2","3"],
  "hcf-lcm":["5","26","8","112","57","50"],
  "powers-and-reciprocals":["49","12","-7","-9/14","4","2"],
};

const button=(el:Locator,name:string)=>el.getByRole("button",{name,exact:true});
const form=(el:Locator,key:string)=>el.locator('[data-lesson-check="'+key+'"]');
async function check(el:Locator,key:string,value:string,touch:boolean) {
  const task=form(el,key);
  await task.locator("input").fill(value);
  if(touch) await button(task,"Check").tap();
  else await task.locator("input").press("Enter");
  await expect(task.getByRole("status")).toHaveAttribute("data-correct",String(value!=="0"));
}

async function trials(modal:Locator,topic:NumberTopic) {
  const record=button(modal,"Record trial");
  const split=button(modal,"Split next level");
  const select=(name:string,value:string)=>modal.getByRole("combobox",{name}).selectOption(value);
  if(topic==="prime-products") {
    await expect(record).toBeDisabled();
    await split.click();
    await split.click();
  }
  await record.click();
  await expect(record).toBeDisabled();
  switch(topic) {
    case "classify":
      await select("Marker","1");
      await expect(modal.locator("figcaption")).toContainText("Irrational");
      break;
    case "factors":
      await select("Tile count","37");
      await expect(modal.getByRole("img")).toHaveAccessibleName(/7 full rows and 2/);
      await expect(modal.locator("rect")).toHaveCount(40);
      break;
    case "prime-products":
      await select("First split","7");
      await split.click();
      await split.click();
      await expect(modal.locator("figcaption")).toContainText("All leaves are prime");
      break;
    case "hcf-lcm":
      await select("First number","12");
      await expect(modal.getByRole("img")).toHaveAccessibleName(/4 cm.*24 seconds/);
      break;
    case "powers-and-reciprocals": {
      await select("Edge","4");
      for(let i=0;i<3;i++) await button(modal,"Add layer").click();
      const first=modal.locator("polygon").first();
      const before=await first.getAttribute("points");
      await button(modal,"Rotate").click();
      await expect(first).not.toHaveAttribute("points",before!);
      await expect(modal.locator("polygon")).toHaveCount(48);
      await expect(modal.locator("figcaption")).toContainText("64");
      break;
    }
  }
  await record.click();
  await expect(modal.locator("tbody tr")).toHaveCount(2);
  if(topic==="prime-products") await expect(modal.locator("tbody td")).toHaveText(["2 × 2 × 3 × 7","2 × 2 × 3 × 7"]);
  await button(modal,"Check the prediction").click();
  await expect(button(modal,"Hide explanation")).toBeVisible();
}

for(const width of [375,1280]) {
  const touch=width===375;
  test.describe("Types of number at "+width,()=>{
    test.use({viewport:{width,height:touch?812:768},hasTouch:touch,reducedMotion:"reduce",colorScheme:touch?"dark":"light"});
    for(const {id,topic} of numberPilots) test(topic+" · predict, investigate, solve and return",async({page})=>{
      const errors:string[]=[],posts:string[]=[];
      page.on("pageerror",error=>errors.push(error.message));
      page.on("request",request=>{
        if(request.method()==="POST" && request.url().includes("/api/learning/")) posts.push(new URL(request.url()).pathname);
      });
      const data=answers[topic], read=page.locator("#number-lesson"),modal=read.locator("dialog[open]");
      await page.goto(path+id+"#number-recall");
      await expect(read.locator(":scope > section")).toHaveCount(7);
      await expect(read).toContainText("0580 · Core & Extended");
      await check(read,"recall","0",touch);
      await check(read,"recall",data[0],touch);
      const guess=read.locator("#number-predict button[aria-pressed]").first();
      await guess.click();
      if(touch) await button(read,"Present step 3").tap();
      else await button(read,"Present step 3").click();
      await expect(modal).toBeVisible();
      await expect(modal).toContainText("Your prediction");
      await trials(modal,topic);
      await button(modal,"Next").click();
      await button(modal,"Next step").click();
      await button(modal,"Show all steps").click();
      await expect(modal.locator("ol li")).toHaveCount(4);
      await button(modal,"Next").click();
      await check(modal,"first",data[1],touch);
      await button(modal,"Try without the model").click();
      await check(modal,"transfer",data[5],touch);
      await form(modal,"second").locator("input").fill(data[2]);
      await button(modal,"Next").click();
      for(const action of ["Give me a hint","Another hint","Show a similar example"]) await button(modal,action).click();
      await check(modal,"apply",data[3],touch);
      await button(modal,"Read").click();
      await expect(page).toHaveURL(/#number-apply$/);
      await expect(form(read,"transfer").getByRole("status")).toHaveAttribute("data-correct","true");
      await expect(button(read,"Hide hints")).toBeVisible();
      await expect(guess).toHaveAttribute("aria-pressed","true");
      await expect(form(read,"second").locator("input")).toHaveValue(data[2]);
      await expect(read.locator("#number-method ol li")).toHaveCount(4);
      await expect(read.locator("#number-test tbody tr")).toHaveCount(2);
      await button(read,"Reset model").click();
      await expect(read.locator("#number-test table")).toHaveCount(0);
      await check(read,"second",data[2],touch);
      await check(read,"exit",data[4],touch);
      await expect(read.locator(".katex-error")).toHaveCount(0);
      expect(await read.locator(":scope > section").evaluateAll(els=>els.filter(el=>el.scrollWidth>el.clientWidth+1).map(el=>el.id))).toEqual([]);
      expect(posts).toEqual(Array(7).fill("/api/learning/study-check"));
      await read.getByRole("link",{name:/Go to practice/}).click();
      await expect(page.locator("#practice [data-question-id]").first()).toBeVisible();
      expect(errors).toEqual([]);
    });
  });
}

test("five illustrated one-page A4 summaries with lesson return links",async({page})=>{
  test.setTimeout(90000);
  for(const {id} of numberPilots) {
    await page.goto(path+id+"?view=number-summary");
    await expect(page.locator("article svg[role=img]")).toHaveCount(1);
    await expect(page.locator("article input,.katex-error")).toHaveCount(0);
    await expect(page.getByRole("link",{name:/Back to the lesson/})).toHaveAttribute("href",path+id+"#number-lesson");
    const pdf=(await page.pdf({format:"A4",preferCSSPageSize:true})).toString("latin1");
    expect([...pdf.matchAll(/\/Type\s*\/Page\b/g)],id).toHaveLength(1);
    expect(pdf).toMatch(/\/MediaBox\s*\[0 0 59[3456]\.\d+ 84[0123]\.\d+\]/);
  }
});

test("direct presentation opens without WebGL or fullscreen and retries one failed check",async({page})=>{
  await page.addInitScript(()=>{
    Object.defineProperty(HTMLDialogElement.prototype,"showModal",{value:undefined});
    Object.defineProperty(HTMLElement.prototype,"requestFullscreen",{value:undefined});
    Object.defineProperty(window,"WebGLRenderingContext",{value:undefined});
  });
  await page.goto(path+numberPilots[4].id+"#present-number-test");
  const modal=page.locator("dialog[open]");
  await expect(modal.locator("polygon").first()).toBeVisible();
  await button(modal,"Full screen").click();
  await expect(modal).toContainText("Full screen is unavailable");
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("ArrowLeft");
  const task=form(modal,"recall");
  await page.route("**/api/learning/study-check",route=>route.abort(),{times:1});
  await task.locator("input").fill("49");
  await button(task,"Check").click();
  await expect(task.getByRole("alert")).toBeVisible();
  await expect(task.locator("input")).toHaveValue("49");
  await button(task,"Retry").click();
  await expect(task.getByRole("status")).toHaveAttribute("data-correct","true");
  await page.keyboard.press("Escape");
  await expect(modal).toHaveCount(0);
});

test("ungraded teaching checks reject progress events and unknown keys",async({request,baseURL})=>{
  expect(new URL(baseURL!).hostname).toBe("127.0.0.1");
  const headers={Origin:baseURL!},url="/api/learning/study-check";
  const data={lessonId:numberPilots[0].id,id:"number-pilot-apply",answer:"8072000009"};
  const event={key:"18ff0318-c7a3-4990-adde-da6a5a88c1a6",helpUsed:false};
  expect((await request.post(url,{headers,data:{...data,event}})).status()).toBe(400);
  expect((await request.post(url,{headers,data:{...data,id:"number-pilot-grade"}})).status()).toBe(404);
});

for(const width of [375,1280]) test("standalone Types of number at "+width+" preserves a series across navigation",async({page})=>{
  await page.setViewportSize({width,height:900});
  const visits:string[]=[];
  page.on("request",r=>{if(r.isNavigationRequest()) visits.push(r.url());});
  await page.goto("/practice");
  const chapter=page.getByRole("combobox",{name:"Chapter",exact:true});
  const task=page.locator("[data-question-id]");
  await chapter.selectOption("number-types");
  await expect(page).toHaveURL(/chapter=number-types/);
  await expect(page.getByRole("combobox",{name:"Paper",exact:true})).toHaveCount(0);
  await expect(task).toHaveCount(1);
  const ids=new Set([await task.getAttribute("data-question-id")]);
  for(let i=0;i<2;i++) {
    const prev=await task.getAttribute("data-question-id");
    await page.getByRole("button",{name:"Next question"}).click();
    await expect(task).not.toHaveAttribute("data-question-id",prev!);
    ids.add(await task.getAttribute("data-question-id"));
  }
  expect(ids.size).toBe(3);
  await page.reload();
  await expect(task).toHaveAttribute("data-question-id",[...ids][2]!);
  await page.getByRole("combobox",{name:"Topic",exact:true}).selectOption("prime-products");
  await expect(page).toHaveURL(/topic=prime-products/);
  await page.getByRole("combobox",{name:"Answer type"}).selectOption("written");
  await expect(task).toHaveAttribute("data-mode","written");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  await chapter.selectOption("mensuration");
  await expect(page.getByRole("combobox",{name:"Paper",exact:true})).toBeVisible();
  expect(visits.some(url=>url.includes("/courses/"))).toBe(false);
});

test("Types of number rejects mismatched links and sends no marking data",async({page})=>{
  const url="/practice?chapter=number-types";
  for(const suffix of ["&topic=cones","&paper=3","&item=M4U-0580-PKG34-10-Q001","&topic=three-regions"]) {
    await page.goto(url+suffix);
    await expect(page.locator("[data-question-id]")).toHaveCount(0);
    await expect(page.getByText("No questions available for this selection")).toBeVisible();
  }
  const response=await page.goto(url);
  expect(await response!.text()).not.toMatch(/solution_html|marking_criteria|hint_html|\bexpected\\?":/);
});
