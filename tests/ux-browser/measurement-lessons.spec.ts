import { expect, test, type Locator } from "@playwright/test";
import { measurementBase, type MeasurementTopic } from "../../src/lib/measurement-index";
import { setups } from "../../src/lib/measurement-labs";

const path="/courses/maths4u-0580/topics/"+measurementBase;
const fields=["recall","first","second","apply","exit"];
const answers:Record<MeasurementTopic,string[]>={
  "metric": ["1800","1350","190","2.435","0.075"],
  "units": ["10000","24000","40","3.3","3.65"],
  "flat": ["66","6","42","17","36"],
  "edges": ["7","22","32","10","38.2"],
  "circles": ["9","24pi","36pi","18+6pi","49pi"],
  "sectors": ["225","260","117pi/2","30+19pi","7pi"],
  "notch": ["172","8pi","44+4pi","56pi","60+25pi/8"],
  "prisms": ["252","36","12.5","480pi","13.5"],
  "prism-surface": ["118","88pi","120pi","304","85pi"],
  "spheres": ["36pi","7","98pi","27","50pi"],
  "solids": ["18","160pi","192pi","216+10pi","126pi"],
  "frustum": ["9","3","112pi","220pi","8"],
};
const button=(el:Locator,name:string)=>el.getByRole("button",{name,exact:true});
const form=(el:Locator,key:string)=>el.locator('[data-lesson-check="'+key+'"]');

async function check(el:Locator,key:string,value:string,touch:boolean){
  const task=form(el,key);
  await task.locator("input").fill(value);
  if(touch)await button(task,"Check").tap();
  else await task.locator("input").press("Enter");
  await expect(task.getByRole("status")).toHaveAttribute("data-correct",String(value!=="0"),{timeout:6000});
}

for(const width of [375,1280]){
  const touch=width===375;
  test.describe("Chapter 34 at "+width,()=>{
    test.use({viewport:{width,height:850},hasTouch:touch,reducedMotion:"reduce",colorScheme:touch?"dark":"light"});

    for(const key of Object.keys(answers) as MeasurementTopic[])test(key+" · measure, compare and solve",async({page})=>{
      const errors:string[]=[],posts:string[]=[];
      page.on("pageerror",error=>errors.push(error.message));
      page.on("request",r=>{if(r.method()==="POST" && r.url().includes("/api/learning/"))posts.push(new URL(r.url()).pathname);});
      await page.goto(path+key+"#measure-recall");
      const read=page.locator("#measure-lesson"), modal=page.locator("dialog[open]");
      await expect(read.locator(":scope > section")).toHaveCount(7);
      await expect(read).toContainText(key==="sectors"||key==="frustum"?"0580 · Extended":"0580 · Core & Extended");
      await check(read,"recall","0",touch);
      await check(read,"recall",answers[key][0],touch);
      const guess=read.locator("#measure-predict button[aria-pressed]").first();
      await guess.click();
      if(touch)await button(read,"Present step 3").tap();
      else await button(read,"Present step 3").click();
      await expect(modal).toBeVisible();
      const initial=await modal.getByRole("img").getAttribute("aria-label");
      const data=await modal.locator("tbody").textContent() ?? "";
      await button(modal,"Record").click();
      await expect(button(modal,"Record")).toBeDisabled();
      const {options,spatial}=setups[key];
      if(options.length>4)await modal.getByRole("combobox",{name:setups[key].label}).selectOption({value:String(options.length-1)});
      else await button(modal,options.at(-1)!).click();
      await expect(modal.getByRole("img")).not.toHaveAttribute("aria-label",initial!);
      await button(modal,"Record").click();
      await expect(modal.locator("tbody tr")).toHaveCount(2);
      if(spatial){
        const table=await modal.locator("tbody").textContent() ?? "";
        const angle=modal.getByRole("slider",{name:/Rotate view/});
        await angle.press("ArrowRight");
        await expect(angle).toHaveValue("34");
        await modal.getByRole("combobox",{name:"View",exact:true}).selectOption("Below");
        await expect(modal.getByRole("img")).toHaveAccessibleName(/Below/);
        await button(modal,"Reset view").click();
        await expect(angle).toHaveValue("32");
        await expect(modal.locator("tbody")).toHaveText(table);
      }
      if(key==="prisms"){
        await modal.getByRole("slider",{name:/Length ·/}).press("End");
        await expect(modal.locator("tbody tr").last()).toContainText("144");
      }
      if(key==="prism-surface"){
        await button(modal,"Open net").click();
        await expect(modal.getByRole("img")).toHaveAccessibleName(/0% folded/);
        await button(modal,"Half fold").click();
        await expect(modal.getByRole("img")).toHaveAccessibleName(/50% folded/);
      }
      if(key==="frustum"){
        await button(modal,"Restore tip").click();
        await expect(modal.getByRole("img")).toHaveAccessibleName(/restored/);
      }
      await button(modal,"Explain the pattern").click();
      await expect(modal).toContainText(/prediction/i);
      await button(modal,"Next").click();
      await button(modal,"Show all steps").click();
      await expect(modal.locator("ol li").nth(2)).toBeVisible();
      await button(modal,"Next").click();
      await button(modal,"Hint").click();
      await check(modal,"first",answers[key][1],touch);
      await form(modal,"second").locator("input").fill(answers[key][2]);
      await button(modal,"Read").click();
      await expect(form(read,"second").locator("input")).toHaveValue(answers[key][2]);
      await expect(guess).toHaveAttribute("aria-pressed","true");
      await expect(read.locator("#measure-method ol li").nth(2)).toBeVisible();
      await expect(read.locator("#measure-test tbody tr")).toHaveCount(key==="prisms"?3:2);
      await button(read,"Reset model").click();
      await expect(read.locator("#measure-test tbody")).toHaveText(data);
      await expect(read.locator("#measure-test svg[role=img]")).toHaveAttribute("aria-label",initial!);
      for(const j of [2,3,4])await check(read,fields[j],answers[key][j],touch);
      await expect(read.locator(".katex-error")).toHaveCount(0);
      expect(await read.locator(":scope > section").evaluateAll(els=>els.filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.id))).toEqual([]);
      expect(errors).toEqual([]);
      expect(posts.filter(url=>url.endsWith("study-check"))).toHaveLength(6);
      await read.getByRole("link",{name:/Go to practice/}).click();
      await expect(page).toHaveURL(/#practice$/);
      await expect(page.locator("#practice [data-question-id]").first()).toBeVisible();
    });

    test("the pyramid comparison keeps its own measurements and checks",async({page})=>{
      await page.goto(path+"cones#present-cone-example");
      const modal=page.locator("dialog[open]");
      await button(modal,"Compare a pyramid").click();
      await button(modal,"Record").click();
      await button(modal,"12").click();
      await expect(modal.locator("tbody")).toContainText("384");
      await button(modal,"Read").click();
      const read=page.locator("#cone-lesson");
      await expect(read.locator("#cone-example tbody tr")).toHaveCount(2);
      await check(read.locator("#cone-independent"),"height","12",touch);
      await check(read,"skin","360",touch);
    });
  });
}

test("alternate tasks retain distinct drafts and checks when presented",async({page})=>{
  const topics={
    prisms:[["Same base","19"],["Find the end","12π"],["Design a drum","10"]],
    "prism-surface":[["Open tray","5"],["Missing net edge","9"]],
    spheres:[["Displacement","6"]],
    cones:[["Face height","800"],["Missing base","7"],["Open shade","136π"]],
  };
  for(const [topic,cases] of Object.entries(topics)){
    await page.goto(path+topic+(topic==="cones"?"#present-cone-independent":"#present-measure-apply"));
    const modal=page.locator("dialog[open]");
    for(const [i,[label,value]] of cases.entries()){
      await button(modal,label).click();
      await check(modal,"case"+i,value,false);
    }
    if(cases.length>1)await button(modal,cases[0][0]).click();
    await button(modal,"Read").click();
    const read=page.locator(topic==="cones"?"#cone-independent":"#measure-apply");
    await expect(form(read,"case0").getByRole("status")).toContainText("Correct.");
  }
});

test("each chapter handout prints one A4 page with its own drawing and correct return link",async({page})=>{
  test.setTimeout(120000);
  for(const key of Object.keys(answers)){
    await page.goto(path+key+"?view=measure-summary");
    await expect(page.locator("article svg[role=img]")).toHaveCount(1);
    await expect(page.locator("article input,.katex-error")).toHaveCount(0);
    await expect(page.getByRole("link",{name:/Back to the lesson/})).toHaveAttribute("href",path+key+"#measure-lesson");
    const pdf=(await page.pdf({format:"A4",preferCSSPageSize:true})).toString("latin1");
    expect([...pdf.matchAll(/\/Type\s*\/Page\b/g)],key).toHaveLength(1);
    expect(pdf).toMatch(/\/MediaBox\s*\[0 0 59[3456]\.\d+ 84[0123]\.\d+\]/);
  }
});

test("teaching keys are scoped to each lesson and reject progress events",async({request,baseURL})=>{
  expect(new URL(baseURL!).hostname).toBe("127.0.0.1");
  const headers={Origin:baseURL!}, url="/api/learning/study-check";
  const data={lessonId:measurementBase+"sectors",id:"measure-pilot-apply",answer:"30+19pi"};
  const event={key:"18ff0318-c7a3-4990-adde-da6a5a88c1a6",helpUsed:false};
  expect((await request.post(url,{headers,data:{...data,event}})).status()).toBe(400);
  expect((await request.post(url,{headers,data:{...data,id:"measure-pilot-skin"}})).status()).toBe(404);
  expect((await request.post(url,{headers,data:{...data,lessonId:measurementBase+"cones"}})).status()).toBe(404);
});
