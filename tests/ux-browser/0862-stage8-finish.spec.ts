import {readFile} from "node:fs/promises";
import {test,expect,type Page} from "@playwright/test";

const base="/courses/maths4u-0862-stage-8/topics/lower-0862-s8-";
async function visit(page:Page,slug:string,anchor="#s8-transfer"){
  const response=await page.goto(base+slug+anchor,{timeout:90000});
  expect(response?.status()).toBe(200);
  await expect(page.locator("#notes[data-interactive]")).toBeAttached({timeout:60000});
  await expect(page.locator("#s8-transfer")).toBeVisible();
  await expect(page.locator(".katex-error")).toHaveCount(0);
}

test("Prediction, variable area, interval endpoints and a counterexample",async({page})=>{
  await page.setViewportSize({width:375,height:812});
  await visit(page,"expressions");
  const lab=page.locator("#s8-transfer");
  const predict=lab.getByLabel("Your prediction");
  const testButton=lab.getByRole("button",{name:"Test prediction"});
  await expect(testButton).toBeDisabled();
  await predict.selectOption("3x + 6");
  await testButton.click();
  const status=lab.locator("p[role=status]");
  await expect(status).toContainText("12 cm²");
  await lab.getByRole("slider",{name:/Width of blue/}).press("End");
  await expect(status).toContainText("24 cm²");
  await lab.getByRole("button",{name:"Reset investigation"}).click();
  await expect(testButton).toBeDisabled();
  await expect(status).toHaveCount(0);
  const museum=page.locator("#study-check-s8-transfer-museum");
  await museum.getByRole("textbox").nth(0).fill("8+3x");
  await museum.getByRole("textbox").nth(1).fill("1");
  await museum.getByRole("button",{name:"Check",exact:true}).click();
  await expect(museum.locator('[data-status="correct"]')).toBeVisible();
  await visit(page,"equations-intervals");
  await predict.selectOption("6");
  await testButton.click();
  const cursor=lab.getByRole("slider",{name:/Test a value/});
  await cursor.press("End");await cursor.press("ArrowLeft");
  await expect(status).toContainText("4 is outside");
  await lab.getByLabel("Include 4").check();
  await expect(status).toContainText("7 in total");
  await expect(status).toContainText("4 is inside");
  await lab.getByLabel("Include −2").uncheck();
  await expect(status).toContainText("6 in total");
  await visit(page,"test-a-pattern");
  await predict.selectOption("2 m");
  await testButton.click();
  await expect(status).toContainText("16 m²");
  for(let step=0;step<3;step++)await lab.getByRole("slider",{name:/Width \(m\)/}).press("ArrowRight");
  await expect(status).toContainText("25 m² · perimeter 20 m");
});

for(const width of [375,1280]){
  test("Stage 8 worked figures and varied practice at "+width,async({page})=>{
    test.setTimeout(240000);
    await page.setViewportSize({width,height:812});
    await page.emulateMedia({colorScheme:width===375?"dark":"light"});
    for(const [slug,item] of Object.entries({
      "angles-bearings":"P01-0","polygons-circles":"P01-0","area-distance":"P01-0",
      "solids":"P02-0","constructions-midpoints":"P02-0","translations-reflections":"P01-0",
      "rotations-enlargements":"P01-0","expressions":"P06-0","equations-intervals":"P06-0","test-a-pattern":"P02-0"
    })){
      await visit(page,slug,"?item=lower-0862-s8-"+slug+"-"+item+"#practice");
      const question=page.locator("#practice .square-question").filter({visible:true}).first();
      if(slug==="expressions")await expect(question.locator("table")).toContainText("Entry");
      else await expect(question.locator("img").first()).toBeVisible();
      await expect(page.locator("#practice .support-solution")).toBeHidden();
      const imgs=page.locator('#notes img[src*="transfer-"],#practice .square-question img:visible');
      await imgs.evaluateAll(nodes=>nodes.forEach(n=>{(n as HTMLImageElement).loading="eager";}));
      await expect.poll(()=>imgs.evaluateAll(nodes=>nodes.filter(n=>!(n as HTMLImageElement).naturalWidth).length)).toBe(0);
      expect(await page.evaluate(()=>document.documentElement.scrollWidth),slug).toBeLessThanOrEqual(width+1);
      if(slug==="equations-intervals"){
        await page.locator("#practice a[href='#s8-transfer']").click();
        await expect(page.locator("#s8-transfer-title")).toBeInViewport();
      }
    }
  });
}

test("Board and A4 revision keep the source and solution separate",async({page,browserName})=>{
  await page.setViewportSize({width:1366,height:768});
  await visit(page,"constructions-midpoints","#triangle");
  await page.locator(".square-nav").getByRole("button",{name:"Board",exact:true}).click();
  await expect(page.locator(".topbar")).toBeHidden();
  const example=page.locator("#worked-example-7");
  await expect(example.locator('img[src*="transfer-"]')).toHaveAttribute("alt",/Starting segment/);
  await example.getByRole("button",{name:/Show (all steps|first step|next step)/}).last().click();
  if(browserName==="chromium"){
    await page.goto(base+"expressions?view=revision");
    await expect(page.getByText(/factoris/i).first()).toBeVisible();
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
      const hidden=await ctx.request.post("/api/learning/study-solution",{headers,data:{lessonId:"lower-0862-s8-expressions",id:"s8-transfer-repair"}});
      expect(hidden.status()).toBe(404);
    }finally{await ctx.close();}
  }
});
