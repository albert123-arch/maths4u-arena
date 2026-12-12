import {test,expect} from "@playwright/test";
import {stage7Reviews} from "../../src/lib/stage7-review";
import {stageSevenPath,stageSevenLessonNumbers} from "../../src/lib/stage-seven-navigation";

const topic=stageSevenPath+"/topics/lower-0862-s7-";

test("All 31 guest lessons expose their review targets and keep private check solutions off the help endpoint",async({request,baseURL})=>{
  test.setTimeout(300000);
  expect(new URL(baseURL!).hostname).toBe("127.0.0.1");
  for(const [lessonId,n] of stageSevenLessonNumbers){
    const response=await request.get(stageSevenPath+"/topics/"+lessonId,{timeout:90000});
    expect(response.status(),n).toBe(200);
    const html=await response.text();
    expect(html,n).toContain('id="notes"');
    if(n!=="9.1")expect(html,n).toContain('id="stage7-review"');
    for(const item of stage7Reviews.flat().filter(item=>item.lesson===lessonId)){
      expect(html,n).toContain('id="study-check-'+item.check+'"');
    }
    await response.dispose();
  }
  const answer=await request.post("/api/learning/study-solution",{
    headers:{Origin:baseURL!},data:{lessonId:"lower-0862-s7-scales-coordinates",id:"s7-apply-shift"}});
  expect(answer.status()).toBe(404);
});

test("Review opens at the exercise and preserves the original lesson identity",async({page})=>{
  await page.setViewportSize({width:375,height:812});
  await page.goto(topic+"scales-coordinates#notes");
  await expect(page.locator("#notes[data-interactive]")).toBeAttached({timeout:65000});
  await page.locator("#stage7-review summary").click();
  const list=page.locator("#stage7-review a");
  await expect(list).toHaveCount(6);
  await list.nth(1).click();
  await expect(page.getByRole("navigation",{name:"Review progress"})).toBeAttached();
  const task=page.locator("#study-check-s7-apply-shift");
  await expect(task).toBeInViewport();
  await expect(task.getByRole("img")).toHaveCount(0);
  for(const [i,n] of ["7","5","-1"].entries()) await task.getByRole("textbox").nth(i).fill(n);
  await task.getByRole("button",{name:"Check",exact:true}).click();
  await expect(task.locator('[data-status="correct"]')).toBeVisible();
  await expect(task.getByRole("img")).toHaveAccessibleName(/right and three down/);
  await page.getByRole("navigation",{name:"Review progress"}).getByRole("link").click();
  await expect(page).toHaveURL(url=>url.pathname+url.search+url.hash===stage7Reviews[6][2].href);
  await expect(page.locator("#study-check-s7-apply-prints")).toBeInViewport();
});

test("Moving the reading keeps the scale fixed and changing the sample keeps the size",async({page})=>{
  await page.setViewportSize({width:360,height:740});
  await page.goto(topic+"calculating-decimals#apply");
  await expect(page.locator("#notes[data-interactive]")).toBeAttached();
  const lab=page.getByRole("complementary",{name:"Mini lab"});
  await expect(lab).toBeVisible();
  const axis=lab.locator("svg path").first();
  const start=await axis.getAttribute("d");
  await lab.getByRole("slider",{name:/Final reading/}).press("End");
  await expect(lab.locator("p[role=status]")).toContainText("4.25");
  await expect(axis).toHaveAttribute("d",start!);
  await lab.getByRole("button",{name:"Reset model"}).click();
  await expect(lab.locator("p[role=status]")).toContainText("1.75");
  await page.goto(topic+"collecting-data#apply");
  await expect(page.locator("#notes[data-interactive]")).toBeAttached();
  await lab.getByLabel("Pupils asked").selectOption("12");
  await expect(lab.locator("p[role=status]")).toContainText("6 of 12");
  await lab.getByLabel("Sampling list").selectOption("1");
  await expect(lab.locator("p[role=status]")).toContainText("10 of 12");
});

test("Stage 7 examples, diagrams, checks and A4 revision",async({page,browserName})=>{
  test.setTimeout(240000);
  const sizes=[[360,740],[375,812],[768,1024],[1280,800],[1366,768]];
  for(const [i,name] of ["algebra-basics","views-surface","fraction-links","functions","angle-reasoning"].entries()){
    const [width,height]=sizes[i];
    await page.setViewportSize({width,height});
    await page.goto(topic+name+"#apply");
    await expect(page.locator("#notes[data-interactive]")).toBeAttached();
    if(i===4){
      await page.locator(".square-nav").getByRole("button",{name:"Board",exact:true}).click();
      await expect(page.locator(".topbar")).toBeHidden();
      await page.keyboard.press("Escape");
    }
    if([0,1,4].includes(i)) {
      await expect(page.locator("#apply svg[role=img]").first()).toBeVisible();
    } else {
      const example=page.locator("#worked-example-1");
      await expect(example.locator("figure svg").first()).toBeVisible();
      await example.getByRole("button",{name:"Show all steps"}).click();
      await expect(example.locator("figure svg").first()).toBeVisible();
    }
    await expect(page.locator(".katex-error")).toHaveCount(0);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  }
  if(browserName==="chromium"){
    await page.goto(topic+"calculating-decimals?view=revision");
    await expect(page.getByText(/decimal/i).first()).toBeVisible();
    await page.emulateMedia({media:"print"});
    await page.evaluate(()=>document.fonts.ready.then(()=>true));
    const pdf=await page.pdf({format:"A4",preferCSSPageSize:true});
    expect(pdf.length).toBeGreaterThan(8000);
    const pages=pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)?.length;
    expect(pages).toBeGreaterThan(0);
    console.log("A4 pages",pages);
  }
});
