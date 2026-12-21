import {test,expect,type Locator} from "@playwright/test";
import { numberEditions } from "../../src/lib/number-path";
import { cases } from "../../src/lib/number-path-check";

const button=(scope:Locator,name:string)=>scope.getByRole("button",{name,exact:true});
const origin="/courses/maths4u-0580/topics/";
for(const [id,{chapter}] of Object.entries(numberEditions)) {
  test(chapter+" · "+id,async({page})=>{
    test.setTimeout(120000);
    const errors:string[]=[],requests:string[]=[];
    page.on("pageerror",err=>errors.push(err.message));
    page.on("request",r=>{if(r.method()==="POST" && r.url().includes("/api/learning/")) requests.push(r.postData()??"");});
    for (const width of [375,1280]) {
      await page.setViewportSize({width,height:850});
      if(width===1280) await page.goto("about:blank");
      const response=await page.goto(origin+id+"#path-start");
      expect(response?.status()).toBe(200);
      const read=page.locator("#path-lesson"),modal=read.locator("dialog[open]");
      await expect(read.locator(":scope > section")).toHaveCount(7,{timeout:25000});
      const prediction=read.getByLabel("My prediction and reason");
      await prediction.fill("Check the boundary");
      const experiment=read.locator("[data-investigation]:visible").first();
      await expect(experiment.locator("button,select,input,svg").first()).toBeAttached({timeout:20000});
      const control=experiment.locator("button:visible:enabled,select:visible:enabled,input:visible:enabled").first();
      if(await control.count()) {
        const tag=await control.evaluate(e=>e.tagName);
        if(tag==="SELECT" && await control.locator("option").count()>1) await control.selectOption({index:1});
        else if(tag==="BUTTON") await control.click();
        else await control.press("ArrowRight");
      }
      if (id==="igcse-0580-operations-decimal-add-subtract") {
        await experiment.getByLabel("Starting value").selectOption("2050");
        await experiment.getByLabel("Amount of change").selectOption("70");
        await button(experiment,"Subtract").click();
        await expect(experiment.getByRole("img")).toHaveAccessibleName(/1\.980/);
        await button(experiment,"Reset").click();
        await expect(experiment.getByRole("img")).toHaveAccessibleName(/2\.120/);
      }
      const note=read.getByLabel(/What changed/);
      await note.fill("First observation");
      await button(read,"Record trial").click();
      await button(read,"Present step 3").click();
      await expect(modal.getByText("First observation")).toBeVisible();
      await expect(modal.getByText(/Your prediction · Check the boundary/)).toBeVisible();
      await modal.getByLabel(/What changed/).fill("Second observation");
      await button(modal,"Record trial").click();
      await button(modal,"Next").click();
      await button(modal,"Show all steps").click();
      await expect(modal.locator("ol li").first()).toBeVisible();
      await button(modal,"Next").click();
      await expect(modal.locator("[data-path-check]:visible form").first()).toBeVisible();
      await button(modal,"Next").click();
      for(const name of ["Give me a hint","Another hint","Show a similar example"]) await button(modal,name).click();
      const field=modal.locator("[data-lesson-check] input");
      await field.fill("987654321");
      await field.press("Enter");
      await expect(modal.locator("[data-correct=false]")).toBeVisible({timeout:15000});
      await field.fill(cases[id][0]);
      await button(modal,"Read").click();
      const task=read.locator("[data-lesson-check]");
      await expect(task.locator("input")).toHaveValue(cases[id][0]);
      await button(task,"Check").click();
      await expect(task.locator("[data-correct=true]")).toBeVisible({timeout:15000});
      await expect(prediction).toHaveValue("Check the boundary");
      await expect(read.getByText("Second observation")).toBeVisible();
      await expect(read.locator("#path-method ol li").first()).toBeVisible();
      await expect(read.locator(".katex-error")).toHaveCount(0);
      expect(await read.locator(":scope > section").evaluateAll(els=>els.filter(el=>el.scrollWidth>el.clientWidth+1).map(el=>el.id))).toEqual([]);
      await read.getByRole("link",{name:/Go to practice/}).click();
      if (id==="igcse-0580-money-simple-interest" || id==="igcse-0580-money-compound-interest") {
        const practice=page.locator("#practice");
        await expect(practice.getByText("Question 1 of 5",{exact:true})).toBeVisible();
        await expect(practice.getByRole("heading",{name:id.endsWith("-simple-interest")
          ? "Calculate simple interest earned" : "Find a balance with annual compounding"})).toBeVisible();
      } else {
        await expect(page.locator("#practice [data-question-id]").first()).toBeVisible();
      }
    }
    expect(errors).toEqual([]);
    expect(requests).toHaveLength(4);
    for(const body of requests) expect(JSON.parse(body)).toEqual({id:"path-pilot-apply",lessonId:id,answer:expect.any(String)});
    await page.goto(origin+id+"?view=revision");
    await expect(page.locator("article").first()).toBeVisible();
    const pdf=(await page.pdf({format:"A4",preferCSSPageSize:true})).toString("latin1");
    expect([...pdf.matchAll(/\/Type\s*\/Page\b/g)]).toHaveLength(1);
  });
}

for(const chapter of new Set(Object.values(numberEditions).map(e=>e.chapter))) {
  test(chapter+" · standalone entry",async({page})=>{
    await page.setViewportSize({width:375,height:850});
    const slug=chapter.slice(5);
    await page.goto("/practice?chapter="+slug);
    await expect(page.getByRole("combobox",{name:"Chapter",exact:true})).toHaveValue(slug);
    const task=page.locator("[data-question-id]");
    await expect(task).toHaveCount(1);
    const papers=page.getByRole("combobox",{name:"Paper",exact:true});
    const topics=page.getByRole("combobox",{name:"Topic",exact:true});
    if(chapter==="0580-number-sets" || chapter==="0580-number-equivalent-forms" || chapter==="0580-number-indices") {
      await topics.selectOption({index:3});
      await expect(page.locator("#practice-position + span")).toHaveText("Extended");
      await topics.selectOption({index:0});
      await expect(page.locator("#practice-position + span")).toHaveText("Core & Extended");
    }
    if(["0580-number-limits-of-accuracy","0580-number-standard-form","0580-number-percentages"].includes(chapter)) {
      const advanced=topics.locator("option").last();
      await expect(advanced).toHaveJSProperty("disabled",true);
      await papers.selectOption("2");
      await expect(advanced).toHaveJSProperty("disabled",false);
      await papers.selectOption("1");
      await expect(advanced).toHaveJSProperty("disabled",true);
    }
    if(["0580-number-surds","0580-number-exponential-growth-decay","0580-number-calculator"].includes(chapter)) {
      await expect(papers.locator('option[value="1"]')).toHaveJSProperty("disabled",true);
      await expect(papers.locator('option[value="4"]')).toHaveJSProperty("disabled",false);
    }
    const before=await task.getAttribute("data-question-id");
    await page.getByRole("button",{name:"Next question"}).click();
    await expect(task).not.toHaveAttribute("data-question-id",before!);
    if(chapter==="0580-number-money") {
      const topic=page.getByRole("combobox",{name:"Topic",exact:true});
      const paper=page.getByRole("combobox",{name:"Paper",exact:true});
      await topic.selectOption("simple-interest");
      await expect(paper).toHaveCount(0);
      await expect(task).toHaveCount(1);
      await topic.selectOption("compound-interest");
      await expect(page).toHaveURL(/topic=compound-interest/);
      await expect(task).toHaveCount(1);
      await topic.selectOption("exchange-rates");
      await expect(paper).toHaveValue("1");
    }
    await expect(page).toHaveURL(new RegExp("/practice\\?chapter="+slug));
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(376);
  });
}
