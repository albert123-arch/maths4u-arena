import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import { trigLabs, type TrigonometryModel } from "../../src/lib/igcse-trigonometry-model";
import bank from "../../content/original/0580/trigonometry-stage12g-bank.json";

const prefix="igcse-0580-trigonometry-";
const uid="M4U-0580-PKG35-";
const url=(key:string)=>"/courses/maths4u-0580/topics/"+prefix+key;
const lessons=Object.keys(trigLabs) as TrigonometryModel[];

for(const key of lessons) {
  test(key+" explores a new value from the keyboard at phone and desktop widths",async({page})=>{
    const errors:string[]=[];
    page.on("pageerror",error=>errors.push(error.message));
    await page.setViewportSize({width:375,height:900});
    expect((await page.goto(url(key)))?.status()).toBe(200);
    const lab=page.locator('#notes [data-trigonometry-lab="'+key+'"]');
    const svg=lab.locator("[data-trig-figure]"), results=lab.locator("[data-trig-results]");
    const reveal=lab.getByRole("button",{name:"Reveal values"}), prediction=lab.getByRole("textbox",{name:"Your prediction"});
    await reveal.click();
    await expect(results).toHaveCount(0);
    const method=lab.getByRole("combobox",{name:"First method"});
    await method.selectOption({label:trigLabs[key].question.answer});
    await expect(lab.locator('p[role="status"]')).toContainText("Correct choice.");
    await prediction.fill("My estimate");
    await prediction.press("Enter");
    await expect(results).toBeVisible();
    const before=await svg.innerHTML(), numbers=await results.innerText();
    await lab.locator('select, input[type="range"]').nth(1).press("End");
    await expect(prediction).toHaveValue("");
    await expect(results).toHaveCount(0);
    await expect.poll(()=>svg.innerHTML()).not.toBe(before);
    await prediction.fill("My revised estimate");
    await reveal.click();
    await expect.poll(()=>results.innerText()).not.toBe(numbers);
    await expect(results).not.toContainText(/NaN|Infinity/);
    for(const width of [360,375,390,1280,1440]) {
      await page.setViewportSize({width,height:900});
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
      expect((await svg.boundingBox())!.width).toBeLessThanOrEqual(width);
    }
    await expect(page.locator(".katex-error")).toHaveCount(0);
    expect(errors).toEqual([]);
  });
}

test("touch shows tangent branches and the full closed-interval set only after prediction",async({browser,baseURL})=>{
  const context=await browser.newContext({baseURL,isMobile:true,hasTouch:true,viewport:{width:390,height:900},colorScheme:"dark"});
  try {
    const page=await context.newPage();
    await page.goto(url("trig-equations"));
    const lab=page.locator('[data-trigonometry-lab="trig-equations"]');
    await lab.getByRole("combobox",{name:"Function"}).selectOption({label:"Tangent"});
    const target=lab.getByRole("slider",{name:"Target value"});
    await target.press("Home");
    for(let i=0;i<20;i++) await target.press("ArrowRight");
    await expect(lab.locator("[data-trig-branch]")).toHaveCount(3);
    await expect(lab.locator("[data-trig-asymptote]")).toHaveCount(2);
    await expect(lab.locator("[data-trig-root]")).toHaveCount(0);
    await lab.getByRole("textbox",{name:"Your prediction"}).fill("three");
    await lab.getByRole("button",{name:"Reveal values"}).tap();
    await expect(lab.locator("[data-trig-root]")).toHaveCount(3);
    await expect(lab.locator("[data-trig-results] annotation").last()).toContainText("360");
    const diagram=lab.locator("[data-trig-figure]"), width=(await diagram.boundingBox())!.width;
    await lab.getByRole("button",{name:"Enlarge diagram"}).tap();
    expect((await diagram.boundingBox())!.width).toBeGreaterThan(width*1.2);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(391);
  }finally{await context.close();}
});

test("guided SSA feedback stays gated while a live tangent counts only one triangle",async({page})=>{
  await page.goto(url("sine-rule"));
  const guided=page.locator('[data-trigonometry-guided="sine-rule"]');
  const caseSelect=guided.getByRole("combobox",{name:"Case"});
  const solution=guided.locator("[data-geometry-solution]");
  const reveal=guided.getByRole("button",{name:"Reveal explanation"});
  await expect(caseSelect.locator("option")).toHaveCount(4);
  await reveal.click();
  await expect(solution).toHaveCount(0);
  await guided.getByRole("textbox",{name:"Your prediction"}).fill("Check both angle candidates");
  await reveal.click();
  await expect(solution).toBeVisible();
  await caseSelect.press("End");
  await expect(solution).toHaveCount(0);
  const lab=page.locator('[data-trigonometry-lab="sine-rule"]');
  await lab.getByRole("slider",{name:"Side a"}).press("ArrowLeft");
  await lab.getByRole("textbox",{name:"Your prediction"}).fill("one");
  await lab.getByRole("button",{name:"Reveal values"}).click();
  await expect(lab.locator("[data-trig-ssa-hit]")).toHaveCount(1);
  await lab.getByRole("slider",{name:"Side a"}).press("ArrowLeft");
  await lab.getByRole("textbox",{name:"Your prediction"}).fill("none");
  await lab.getByRole("button",{name:"Reveal values"}).click();
  await expect(lab.locator("[data-trig-ssa-hit]")).toHaveCount(0);
  await expect(lab.locator("[data-trig-results]")).toContainText("None");
});

test("paper routing and the production grader make exact values and complete angle sets usable",async({page,request})=>{
  await page.goto(url("three-dimensional-trigonometry")+"?paper=3");
  await expect(page).toHaveURL(/pythagoras\?paper=3#practice$/);
  await page.goto(url("sine-rule")+"?view=revision&paper=1");
  await expect(page).toHaveURL(/right-triangle-ratios\?view=revision&paper=1$/);
  const exact=uid+"05-Q003", roots=uid+"07-Q001";
  const direct="/api/learning/packages/"+prefix+"exact-values/question?uid="+exact+"&version=1.1.0";
  expect((await request.get(direct+"&paper=1")).status()).toBe(404);
  expect((await request.get(direct+"&paper=2")).status()).toBe(200);
  const calculator="/api/learning/packages/"+prefix+"pythagoras/question?uid="+uid+"01-Q001&version=1.1.0";
  expect((await request.get(calculator+"&paper=1")).status()).toBe(404);
  expect((await request.get(calculator+"&paper=3")).status()).toBe(200);
  for(const [key,id,wrong,right] of [
    ["exact-values",exact,"0.7071","1/sqrt(2)"],
    ["trig-equations",roots,"17.5°","162.5°, 17.5°"],
  ]) {
    await page.goto(url(key)+"?paper="+(key==="exact-values" ? 2 : 4)+"&item="+id+"#practice");
    const card=page.locator('#practice [data-question-id="'+id+'"]');
    const input=card.getByRole("textbox").first();
    const check=card.getByRole("button",{name:"Check answer"});
    await input.fill(wrong);
    await check.click();
    await expect(card).not.toContainText("All final answers are correct");
    await input.fill(right);
    await check.click();
    await expect(card).toContainText("All final answers are correct");
  }
});

test("all ten revision sheets print on one A4 page",async({page})=>{
  test.slow();
  for(const key of lessons) {
    expect((await page.goto(url(key)+"?view=revision"))?.status()).toBe(200);
    const pdf=(await page.pdf({format:"A4",preferCSSPageSize:true})).toString("latin1");
    expect([...pdf.matchAll(/\/Type\s*\/Page\b/g)]).toHaveLength(1);
    expect(pdf).toMatch(/\/MediaBox\s*\[0 0 59[3456]\.\d+ 84[0123]\.\d+\]/);
  }
});

test("teacher tests, Classroom and View as student retain the assessment permissions",async({browser,request,baseURL})=>{
  expect(new URL(baseURL!).hostname).toBe("127.0.0.1");
  const accounts=JSON.parse(await readFile(process.env.ARENA_UX_ACCOUNTS_FILE!,"utf8"));
  const headers={Origin:baseURL!}, endpoint="/api/learning/trigonometry-assessments";
  expect((await request.get(endpoint)).status()).toBe(401);
  expect(accounts.student.username).toMatch(/^stage2\.qa\.student\./);
  expect((await request.post("/api/auth/login",{headers,data:accounts.student})).status()).toBe(200);
  expect((await request.get(endpoint)).status()).toBe(403);
  const context=await browser.newContext({baseURL,viewport:{width:375,height:900}});
  try {
    expect(accounts.teacher.username).toMatch(/^stage2\.qa\.teacher\./);
    expect((await context.request.post("/api/auth/login",{headers,data:accounts.teacher})).status()).toBe(200);
    const deck=await context.request.get("/api/teaching/topics/"+prefix+"sine-rule/classroom");
    expect(deck.status()).toBe(200);
    expect((await deck.json()).slides).toContainEqual(expect.objectContaining({
      kind:"explorer",block:expect.objectContaining({kind:"igcseTrigonometryLab",model:"sine-rule"}),
    }));
    const page=await context.newPage();
    await page.goto(url("pythagoras"));
    await page.getByRole("button",{name:"Load teacher assessments"}).click();
    const papers=page.locator("[data-trigonometry-assessment]");
    await expect(papers).toHaveCount(2);
    for(const paper of await papers.all()) {
      await paper.locator(":scope > summary").click();
      await expect(paper.getByText("12 shared Core and Extended marks. 21 additional Extended marks.")).toBeVisible();
      await expect(paper.locator(":scope > details")).toHaveCount(13);
      const question=paper.locator(":scope > details").first();
      await question.locator(":scope > summary").click();
      await question.getByText("Worked solution",{exact:true}).click();
      await expect(question.locator("details[open] ol")).toBeVisible();
    }
    expect((await context.request.post("/api/view/enter",{headers,data:{mode:"ROLE",role:"STUDENT"}})).status()).toBe(200);
    const {lens}=await (await context.request.get("/api/auth/me")).json();
    expect((await context.request.get(endpoint,{headers:{"x-arena-view":lens.nonce}})).status()).toBe(403);
    await page.goto(url("pythagoras"));
    await expect(page.getByRole("button",{name:"Load teacher assessments"})).toHaveCount(0);
    expect(await page.content()).not.toMatch(/M4U-0580-PKG35-\d{2}-[AB]\d{3}/);
    await page.goto(url("trig-graphs")+"?exam="+uid+"06-Q008#challenge");
    const exam=page.locator('#challenge [data-question-id="'+uid+'06-Q008"]');
    await expect(exam).toBeVisible();
    await expect(exam.locator(".support-solution")).toBeEmpty();
    await exam.getByRole("button",{name:"I’ve finished on paper"}).click();
    await exam.getByRole("button",{name:"Worked solution",exact:true}).click();
    const answer=exam.locator(".support-solution");
    await expect(answer).toBeVisible();
    const img=answer.getByRole("img");
    await img.scrollIntoViewIfNeeded();
    await expect.poll(()=>img.evaluate((el:HTMLImageElement)=>el.naturalWidth)).toBeGreaterThan(0);
  }finally{await context.close();}
});

test("native SVGs fit and a solution-only URL requires a grant",async({page,request})=>{
  const statement=bank.assets.find(a=>a.question_uid===uid+"06-Q008"&&a.role==="STATEMENT")!;
  const solution=bank.assets.find(a=>a.question_uid===uid+"07-Q001"&&a.role==="SOLUTION")!;
  expect((await request.get("/api/files/"+statement.file_id)).status()).toBe(200);
  expect((await request.get("/api/files/"+solution.file_id)).status()).toBe(404);
  const paths=[...new Set(bank.assets.map(asset=>asset.path))];
  const figures=await Promise.all(paths.map(path=>readFile(path,"utf8")));
  await page.setContent('<meta charset="utf-8"><style>svg {width:100%;max-width:420px}</style>'+figures.join(""));
  await page.evaluate(()=>document.fonts.ready);
  for(const width of [360,390,1440]) {
    await page.setViewportSize({width,height:880});
    const errors=await page.locator("svg").evaluateAll(figures=>figures.flatMap((svg,index)=>{
      const frame=(svg as SVGSVGElement).viewBox.baseVal;
      return [...svg.querySelectorAll("text")].filter(text=>{
        const rect=text.getBBox();
        return rect.x<-.5||rect.y<-.5||rect.x+rect.width>frame.width+.5||rect.y+rect.height>frame.height+.5;
      }).map(text=>[index,text.textContent]);
    }));
    expect(errors).toEqual([]);
  }
});
