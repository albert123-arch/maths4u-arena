import {readFile} from "node:fs/promises";
import {test,expect,type Page} from "@playwright/test";

const base="/courses/maths4u-0862-stage-9/topics/lower-0862-s9-";
async function visit(page:Page,slug:string,anchor="#s9-transfer"){
  const response=await page.goto(base+slug+anchor,{timeout:90000});
  expect(response?.status()).toBe(200);
  await expect(page.locator("#notes[data-interactive]")).toBeAttached({timeout:60000});
  await expect(page.locator("#s9-transfer")).toBeVisible();
  await expect(page.locator(".katex-error")).toHaveCount(0);
}


test("Predict, test and reset all investigations with stationary axes",async({page})=>{
  test.setTimeout(260000);
  await page.setViewportSize({width:375,height:812});
  const initial:Record<string,string>={
    expressions:"30 square",formulae:"48 back to 4","equations-limits":"Outside","linear-systems":"(2, 3)",
    "draw-and-read-lines":"height 9","inputs-and-rules":"give 4",sequencing:"10 sticks",
    "compound-percentages":"4.00","scale-and-area":"factor 9",outcomes:"1 out of 5",
    "compare-and-question":"ratio 2.00","test-a-claim":"8.00",
  };
  for(const [slug,description] of Object.entries(initial)){
    await visit(page,slug);
    const panel=page.locator("#s9-transfer [data-investigation]");
    const button=panel.getByRole("button",{name:"Test prediction"});
    await expect(button).toBeDisabled();
    await panel.getByLabel("Your prediction").selectOption("0");
    await button.click();
    const status=panel.locator('p[role="status"]');
    await expect(status).toContainText(description);
    const control=panel.locator('input[type=range]').last();
    const axes=panel.locator("[data-fixed-axes]");
    const fixed=await axes.count()?await axes.getAttribute("d"):null;
    await control.press("End");
    if(slug!=="equations-limits")await expect(status).not.toContainText(description);
    if(fixed)await expect(axes).toHaveAttribute("d",fixed);
    if(slug==="linear-systems")await expect(status).toContainText("(4, 5)");
    if(slug==="equations-limits"){
      await control.press("Home");for(let i=0;i<5;i++)await control.press("ArrowRight");
      await expect(status).toContainText("11.5 rounds to 12. Inside");
    }
    if(slug==="expressions"){
      const task=page.locator("#study-check-s9-transfer-frame");
      await task.getByRole("textbox").nth(0).fill("4+4x+x^2");
      await task.getByRole("textbox").nth(1).fill("20");
      await task.getByRole("button",{name:"Check",exact:true}).click();
      await expect(task.locator('[data-status="correct"]')).toBeVisible();
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth),slug).toBeLessThanOrEqual(376);
    await panel.getByRole("button",{name:"Reset investigation"}).click();
    await expect(button).toBeDisabled();
  }
});

for(const width of [375,1280]){
  test("Stage 9 models in worked examples and practice at "+width,async({page})=>{
    test.setTimeout(300000);
    await page.setViewportSize({width,height:812});
    await page.emulateMedia({colorScheme:width===375?"dark":"light"});
    for(const [slug,item] of Object.entries({
      "indices":1,"expressions":10,"linear-systems":9,"units-volume":3,"rigid-moves":1,
      "compound-rates":2,"outcomes":3,"chart-choices":1,"ratio-models":1,"categorical-displays":1,
      "test-a-claim":3,"checkpoint-no-calculator":2,"checkpoint-calculator":2,
    })){
      await visit(page,slug,"?item=lower-0862-s9-"+slug+"-P"+String(item).padStart(2,"0")+"-0#practice");
      const question=page.locator("#practice .square-question").filter({visible:true}).first();
      await expect(question.locator("img,table").first()).toBeVisible();
      await expect(page.locator("#practice .support-solution")).toBeHidden();
      const imgs=page.locator('#notes img[src*="model-"],#practice .square-question img:visible');
      await imgs.evaluateAll(nodes=>nodes.forEach(n=>{(n as HTMLImageElement).loading="eager";}));
      await expect.poll(()=>imgs.evaluateAll(nodes=>nodes.filter(n=>!(n as HTMLImageElement).naturalWidth).length)).toBe(0);
      expect(await page.evaluate(()=>document.documentElement.scrollWidth),slug).toBeLessThanOrEqual(width+1);
      if(slug==="expressions"){
        await expect(question).toContainText("floor plan");
        await page.locator("#practice a[href='#s9-transfer']").click();
        await expect(page.locator("#s9-transfer-title")).toBeInViewport();
      }
    }
  });
}
test("Board and A4 revision keep the source and solution separate",async({page,browserName})=>{
  await page.setViewportSize({width:1366,height:768});
  await visit(page,"draw-and-read-lines","#worked-example-3");
  await page.locator(".square-nav").getByRole("button",{name:"Board",exact:true}).click();
  await expect(page.locator(".topbar")).toBeHidden();
  const example=page.locator("#worked-example-3");
  await expect(example.locator("table").first()).toBeVisible();
  await expect(example.locator('img[alt*="Blank grid"]')).toBeVisible();
  const answer=example.locator('img[alt*="shown on the grid"]');
  await expect(answer).toBeHidden();
  await example.getByRole("button",{name:/Show (all steps|first step|next step)/}).last().click();
  await expect(answer).toBeVisible();
  if(browserName==="chromium"){
    await page.goto(base+"expressions?view=revision");
    await expect(page.getByText(/expression/i).first()).toBeVisible();
    await page.emulateMedia({media:"print"});
    await page.evaluate(()=>document.fonts.ready.then(()=>true));
    const pdf=await page.pdf({format:"A4",preferCSSPageSize:true});
    expect(pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)?.length).toBe(1);
  }
});

test("Student and View as student open worked solutions in algebra",async({browser,baseURL})=>{
  const path=process.env.ARENA_STAGE7_TEST_ACTORS;
  test.skip(!path,"Uses isolated test accounts only.");
  expect(new URL(baseURL!).hostname).toBe("127.0.0.1");
  const fixture=JSON.parse(await readFile(path!,"utf8"));
  for(const role of ["student","teacher"]){
    const ctx=await browser.newContext({baseURL,viewport:{width:375,height:812}});
    try{
      const headers:Record<string,string>={Origin:baseURL!};
      expect((await ctx.request.post("/api/auth/login",{headers,data:{username:fixture.users[role].username,password:fixture.password}})).status()).toBe(200);
      if(role==="teacher"){
        expect((await ctx.request.post("/api/view/enter",{headers,data:{mode:"ROLE",role:"STUDENT"}})).status()).toBe(200);
        const {lens}=await (await ctx.request.get("/api/auth/me")).json();
        headers["x-arena-view"]=lens.nonce;
      }
      const page=await ctx.newPage();
      await visit(page,"expressions","#practice");
      const practice=page.locator("#practice");
      await expect(practice.locator(".support-solution")).toBeHidden();
      await practice.getByRole("button",{name:"I’m stuck",exact:true}).click();
      await practice.getByRole("button",{name:"Worked solution",exact:true}).click();
      await expect(practice.locator(".support-solution")).toBeVisible();
      const hidden=await ctx.request.post("/api/learning/study-solution",{headers,data:{lessonId:"lower-0862-s9-expressions",id:"s9-transfer-frame"}});
      expect(hidden.status()).toBe(404);
    }finally{await ctx.close();}
  }
});
