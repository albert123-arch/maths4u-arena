import { readFile } from "node:fs/promises";
import { test, expect, type Locator, type Page } from "@playwright/test";
import { puzzlePath } from "../../src/lib/stage7-puzzle-data";

const form = (page:Page,id:string) => page.locator('[data-study-check="s7-puzzle-'+id+'"]');
const submit = (task:Locator) => task.getByRole("button",{name:"Check",exact:true});
const correct = (task:Locator) => expect(task.locator('[data-status="correct"]')).toBeVisible();
async function fill(task:Locator,numbers:number[]) {
  const inputs = task.getByRole("textbox");
  for(const [i,value] of numbers.entries()) await inputs.nth(i).fill(String(value));
}
const counts = [2,1,3,4,0,1,1,0];
async function start(page:Page,step:number){
  await page.goto(puzzlePath(step));
  await expect(page.locator("#notes[data-interactive]")).toBeVisible({timeout:60000});
  await expect(page.locator("#puzzle-study-title")).toBeInViewport();
}
async function next(page:Page,step:number) {
  await page.locator('#puzzle-study a[href="'+puzzlePath(step)+'"]').click();
  await expect(page).toHaveURL(url=>url.pathname+url.hash===puzzlePath(step));
  await expect(page.locator("#notes[data-interactive]")).toBeVisible();
  await expect(page.locator("#puzzle-study-title")).toBeInViewport();
}

for (const [width,height] of [[360,740],[375,812],[768,1024],[1280,800],[1366,768]]) {
  test(`Pupils construct two displays at ${width}`,async({page},info)=>{
    await page.setViewportSize({width,height});
    await start(page,2);
    const task = form(page,"chart");
    if(width===1366){
      await page.locator(".square-nav").getByRole("button",{name:"Board",exact:true}).click();
      await expect(page.locator(".topbar")).toBeHidden();
      await page.locator("[data-board-tools]").getByRole("button",{name:/Lesson menu/}).click();
      const menu = page.getByRole("dialog",{name:"Lesson menu"});
      await menu.getByText("Share lesson",{exact:true}).click();
      await menu.getByRole("combobox",{name:"Lesson section"}).selectOption("puzzle-study");
      await expect(menu.getByRole("textbox",{name:"Direct link"})).toHaveValue(/bars-pies#puzzle-study$/);
      await page.keyboard.press("Escape");
    }
    await expect(task.getByRole("img")).toHaveCount(0);
    await task.getByLabel("Chart type").selectOption("bars");
    await expect(submit(task)).toBeDisabled();
    await task.getByLabel("Players per grid step").selectOption("2");
    await fill(task,counts);
    const chart = task.getByRole("img");
    await expect(chart).toHaveAccessibleName(/2 players.*A 2, B 1.*A 3, B 4/);
    await expect(chart.locator("rect")).toHaveCount(6);
    await chart.evaluate(el=>el.scrollIntoView({block:"center"}));
    await expect(chart).toBeInViewport({ratio:.99});
    if(width===375||width===1366) await page.screenshot({path:info.outputPath("bars.png")});
    await task.getByLabel("Chart type").selectOption("dots");
    await expect(chart.locator("circle")).toHaveCount(6);
    await expect(chart.locator("rect")).toHaveCount(6);
    await submit(task).click();
    await correct(task);
    if(info.project.use.hasTouch) await task.getByText("Reset challenge").tap();
    else await task.getByText("Reset challenge").press("Enter");
    await expect(task.getByRole("img")).toHaveCount(0);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}

test("One investigation links all five lessons and preserves a prediction",async({page},info)=>{
  await page.setViewportSize({width:375,height:812});
  await page.goto(puzzlePath(0).split("#")[0]+"#notes");
  await expect(page.locator("#notes[data-interactive]")).toBeVisible({timeout:60000});
  await page.getByRole("link",{name:"Start the puzzle investigation"}).click();
  const plan = form(page,"plan");
  await plan.getByLabel("My prediction").selectOption({label:"Team A"});
  await plan.getByText("Explore samples").click();
  await expect(plan.locator("td").first()).toHaveText("27, 22, 35");
  await plan.getByLabel("Players per team").selectOption("6");
  await expect(plan.locator("td").first()).toHaveText("27, 22, 35, 24, 29, 25");
  await plan.getByLabel("Selection").selectOption("first");
  await expect(plan.locator("td").first()).toHaveText("22, 23, 24, 25, 27, 28");
  await plan.getByLabel(/Draw six/).check();
  await plan.getByLabel(/Team and time/).check();
  await submit(plan).click();
  await correct(plan);
  await next(page,1);
  const table = form(page,"table");
  await fill(table,counts);
  await expect(table.locator("tfoot td").last()).toHaveText("12");
  await submit(table).click();
  await correct(table);
  await table.getByText("Check the Carroll diagram").click();
  await expect(table.getByText("27, 35, 29, 25",{exact:true})).toBeVisible();
  await next(page,2);
  await next(page,3);
  const scale = form(page,"scale");
  await expect(scale).toContainText("My prediction in 8.1 · Team A");
  await expect(scale.getByRole("img").first()).toHaveAccessibleName(/starts at 25 seconds/);
  await scale.getByLabel("Start the bar scale").selectOption("0");
  await expect(scale.getByRole("img").first()).toHaveAccessibleName(/starts at 0 seconds/);
  await fill(scale,[5]);
  await scale.getByLabel(/start above zero/).check();
  await submit(scale).click();
  await correct(scale);
  await next(page,4);
  const before = form(page,"compare");
  await before.getByText("Check my ordering").click();
  await expect(before.locator("td").first()).toHaveText("22, 24, 25, 27, 29, 35");
  await before.getByLabel("My measure").selectOption({label:"Mean"});
  await before.getByLabel("Usually faster").selectOption({label:"A tie"});
  await fill(before,[27,27,26,27,13,6]);
  await submit(before).click();
  await correct(before);
  await expect(before).toContainText("By the mean they tie");
  const after = form(page,"outlier");
  await expect(after.getByRole("textbox")).toHaveCount(0);
  await after.getByRole("button",{name:"Replace 35 with 95 seconds"}).click();
  await expect(after.getByRole("img")).toHaveAccessibleName(/27, 22, 95/);
  await after.getByLabel("My measure").selectOption({label:"Median"});
  await after.getByLabel("Usually faster").selectOption({label:"Team A"});
  await fill(after,[37,26,73]);
  await submit(after).click();
  await correct(after);
  await after.getByRole("img").evaluate(el=>el.scrollIntoView({block:"center"}));
  await page.screenshot({path:info.outputPath("outlier.png")});
  await page.locator('#puzzle-study a[href="#puzzle-week"]').click();
  for (const [id,values] of [["frequency",[8,17]],["rethink",[5,22.5]]] as const) {
    const task = form(page,id);
    await fill(task,[...values]);
    await submit(task).click();
    await correct(task);
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
});

test("Isolated teacher, role preview and student can check the weekly table",async({browser,baseURL})=>{
  const file=process.env.ARENA_STAGE7_TEST_ACTORS;
  test.skip(!file,"Requires isolated test accounts");
  expect(new URL(baseURL!).hostname).toBe("127.0.0.1");
  const fixture=JSON.parse(await readFile(file!,"utf8"));
  for(const role of ["teacher","student"]){
    const context=await browser.newContext({baseURL});
    try {
      const headers={Origin:baseURL!};
      expect((await context.request.post("/api/auth/login",{headers,data:{
        username:fixture.users[role].username,password:fixture.password,
      }})).status()).toBe(200);
      for(const preview of role==="teacher"?[false,true]:[false]){
        if(preview) expect((await context.request.post("/api/view/enter",{headers,data:{mode:"ROLE",role:"STUDENT"}})).status()).toBe(200);
        const page=await context.newPage();
        await page.goto(puzzlePath(4).replace("puzzle-study","puzzle-week"));
        const task=form(page,"frequency");
        await fill(task,[8,17]);
        const response=page.waitForResponse(r=>r.request().method()==="POST"&&r.url().endsWith("learning/study-check"));
        await submit(task).click();
        const checked=await response;
        const result=await checked.json();
        expect(result.status).toBe("correct");
        if(preview)expect(result.checkpoint).toBeUndefined();
        if(role==="student"){
          expect(result.checkpoint.correct).toBe(true);
          const repeat=await context.request.post("/api/learning/study-check",{headers,data:checked.request().postDataJSON()});
          expect((await repeat.json()).checkpoint).toEqual(result.checkpoint);
        }
        await correct(task);
        await page.close();
      }
    } finally {await context.close();}
  }
});
