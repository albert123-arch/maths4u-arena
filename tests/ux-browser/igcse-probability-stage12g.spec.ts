import { readFile } from "node:fs/promises";
import { expect, test, type Locator, type Page } from "@playwright/test";
import type { ProbabilityDiagram } from "../../src/lib/igcse-probability-answer";
import { probabilityOutcomes } from "../../src/lib/igcse-probability-answer";
import bank from "../../content/original/0580/probability-stage12g-bank.json";

const prefix="igcse-0580-prob-", uid="M4U-0580-PKG37-";
const url=(lesson:string)=>"/courses/maths4u-0580/topics/"+prefix+lesson;
const practice=(lesson:string,suffix:string,paper=4)=>url(lesson)+"?paper="+paper+"&item="+uid+suffix+"#practice";
const lessons=["single-events","relative-frequency","sample-spaces","two-set-venn","trees-with-replacement","extended-venn", "trees-without-replacement","conditional-groups","conditional-trees"];
const editor=(scope:Page|Locator)=>scope.locator("[data-probability-editor]");
const card=(page:Page,suffix:string)=>page.locator(`#practice [data-question-id="${uid+suffix}"]`);

function source(suffix:string) {
  const row=bank.questions.find(q=>q.id===uid+suffix)!;
  const field=row.fields[0];
  return {row,diagram:(field.igcse_format as {kind:string;diagram:ProbabilityDiagram}).diagram,
    key:JSON.parse(field.expected) as {slots:Record<string,string>;target:string[];answer:string}};
}

async function fill(scope:Locator,suffix:string,{touch=false,omitLast=false}={}) {
  const {diagram,key}=source(suffix);
  await expect(scope.getByRole("textbox",{name:"Final probability"})).toBeEnabled();
  for(const slot of diagram.slots) if(slot.given===undefined) await scope.getByRole("textbox",{name:slot.label,exact:true}).fill(key.slots[slot.id]);
  const labels=new Map(probabilityOutcomes(diagram).map(o=>[o.id,o.label]));
  for(const id of (omitLast ? key.target.slice(0,-1) : key.target)) {
    const button=scope.getByRole("button",{name:`Select ${labels.get(id)}`,exact:true});
    if(touch) await button.tap();
    else await button.press("Space");
    await expect(button).toHaveAttribute("aria-pressed","true");
  }
  await scope.getByRole("checkbox",{name:/Confirm selection/}).check();
  await scope.getByRole("textbox",{name:"Final probability"}).fill(key.answer);
}

for(const lesson of lessons){
  test(`${lesson} explorer responds at desktop and mobile widths`,async({page})=>{
    const errors:string[]=[];
    page.on("pageerror",e=>errors.push(e.message));
    await page.setViewportSize({width:375,height:900});
    expect((await page.goto(url(lesson)))?.status()).toBe(200);
    const lab=page.locator(`#notes [data-probability-model="${lesson}"]`), status=lab.getByRole("status");
    if(lesson==="relative-frequency"){
      await lab.getByRole("button",{name:"Run 100",exact:true}).click();
      await expect(status).toContainText("Trials 100");
      await lab.getByRole("slider").press("End");
      await expect(status).toContainText("Trials 0");
    }else{
      const original=await status.innerText();
      await lab.getByRole("slider").first().press("End");
      await expect(status).not.toHaveText(original);
    }
    for(const width of [360,375,390,1280,1440]){
      await page.setViewportSize({width,height:900});
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
    }
    await expect(page.locator(".katex-error")).toHaveCount(0);
    expect(errors).toEqual([]);
  });
}

for(const [lesson,suffix] of [["sample-spaces","03-P001"],["extended-venn","06-P021"],["conditional-groups","08-P021"],["conditional-trees","09-P021"]]) {
  test(`${lesson} completes its structured editor and preserves the exact response on reload`,async({browser,baseURL})=>{
    const context=await browser.newContext({baseURL,viewport:{width:360,height:880},hasTouch:true,isMobile:true});
    try {
      const page=await context.newPage();
      await page.goto(practice(lesson,suffix));
      const question=card(page,suffix), diagram=editor(question);
      await expect(diagram).toBeVisible();
      await expect(diagram.locator('button[aria-pressed="true"]')).toHaveCount(0);
      const {key}=source(suffix);
      await fill(diagram,suffix,{touch:true,omitLast:true});
      const check=question.getByRole("button",{name:"Check answer",exact:true});
      await check.click();
      await expect(question).toContainText("Selected outcomes: check the complete set");
      const last=probabilityOutcomes(source(suffix).diagram).find(o=>o.id===key.target.at(-1))!;
      await diagram.getByRole("button",{name:`Select ${last.label}`,exact:true}).tap();
      await expect(diagram.getByRole("checkbox",{name:/Confirm selection/})).not.toBeChecked();
      await diagram.getByRole("checkbox",{name:/Confirm selection/}).check();
      await check.click();
      await expect(question).toContainText("All final answers are correct");
      await page.reload();
      await expect(diagram.getByRole("textbox",{name:"Final probability"})).toHaveValue(key.answer);
      await expect(diagram.getByRole("checkbox",{name:/Confirm selection/})).toBeChecked();
      await expect(diagram.locator('button[aria-pressed="true"]')).toHaveCount(key.target.length);
      if(lesson==="extended-venn") {
        const blanks=source(suffix).diagram.slots.filter(slot=>slot.given===undefined);
        for(const slot of blanks) await diagram.getByRole("textbox",{name:slot.label,exact:true}).fill(key.slots[slot.id].padStart(40,"0"));
        await page.reload();
        await expect(diagram.getByRole("textbox",{name:blanks.at(-1)?.label,exact:true})).toHaveValue(key.slots[blanks.at(-1)!.id].padStart(40,"0"));
        await check.click();
        await expect(question).toContainText("All final answers are correct");
      }
      for(const width of [360,390,1280]){
        await page.setViewportSize({width,height:900});
        const overflows=await diagram.evaluate(el=>el.scrollWidth>el.clientWidth+1 || document.documentElement.scrollWidth>document.documentElement.clientWidth+1);
        expect(overflows).toBe(false);
      }
    } finally { await context.close(); }
  });
}

test("all nine sheets print on one A4 page",async({page})=>{
  for(const lesson of lessons){
    expect((await page.goto(url(lesson)+"?view=revision"))?.status()).toBe(200);
    const pdf=(await page.pdf({format:"A4",preferCSSPageSize:true})).toString("latin1");
    expect([...pdf.matchAll(/\/Type\s*\/Page\b/g)],lesson).toHaveLength(1);
    expect(pdf).toMatch(/\/MediaBox\s*\[0 0 59[3456]\.\d+ 84[0123]\.\d+\]/);
  }
});

test("Core excludes conditional lessons and answers require intentional release",async({page,request})=>{
  const redirected=await page.goto(url("conditional-trees")+"?paper=1");
  expect(redirected?.url()).toContain("igcse-0580-prob-single-events");
  await page.goto(practice("sample-spaces","03-P001",1));
  const question=card(page,"03-P001"), shape=editor(question);
  const asset=bank.assets.find(a=>a.question_uid===uid+"03-P001")!;
  expect((await request.get(`/api/files/${asset.file_id}`)).status()).toBe(404);
  const info=await request.get(`/api/learning/packages/${prefix}sample-spaces/question?uid=${uid}03-P001&paper=1&version=1.1.0`);
  expect(info.status()).toBe(200);
  expect(JSON.stringify(await info.json())).not.toMatch(/"(?:target|expected|oracle|answer)":/);
  await expect(question.locator(".support-solution")).toBeEmpty();
  await fill(shape,"03-P001");
  await question.getByRole("button",{name:"Check answer",exact:true}).click();
  await expect(question).toContainText("All final answers are correct");
  await question.getByRole("button",{name:"Worked solution",exact:true}).click();
  const img=question.locator(".support-solution").getByRole("img");
  await img.scrollIntoViewIfNeeded();
  await expect.poll(()=>img.evaluate((el:HTMLImageElement)=>el.naturalWidth)).toBeGreaterThan(0);
});

async function fixtures(baseURL:string) {
  expect(new URL(baseURL).hostname).toBe("127.0.0.1");
  const accounts=JSON.parse(await readFile(process.env.ARENA_UX_ACCOUNTS_FILE!,"utf8"));
  expect(accounts.student.username).toMatch(/^stage2\.qa\.student\./);
  expect(accounts.teacher.username).toMatch(/^stage2\.qa\.teacher\./);
  return accounts;
}

test("authenticated practice records mastery and restores the question bookmark",async({browser,baseURL})=>{
  const accounts=await fixtures(baseURL!),headers={Origin:baseURL!},suffix="03-P001";
  const context=await browser.newContext({baseURL});
  try{
    expect((await context.request.post("/api/auth/login",{headers,data:accounts.student})).status()).toBe(200);
    const page=await context.newPage();
    await page.goto(practice("sample-spaces",suffix,1));
    const question=card(page,suffix);
    await fill(editor(question),suffix);
    await question.getByRole("button",{name:"Check answer",exact:true}).click();
    await expect(question).toContainText("All final answers are correct");
    const progress=await context.request.get(`/api/learning/packages/${prefix}sample-spaces/progress`);
    expect(progress.status()).toBe(200);
    expect((await progress.json()).evidence).toContainEqual(expect.objectContaining({uid:uid+suffix,correct:true}));
    await question.getByRole("button",{name:"Save question"}).click();
    await expect(question.getByRole("button",{name:"Remove bookmark"})).toBeVisible();
    await page.reload();
    await expect(question.getByRole("button",{name:"Remove bookmark"})).toBeVisible();
    await question.getByRole("button",{name:"Remove bookmark"}).click();
    await expect(question.getByRole("button",{name:"Save question"})).toBeVisible();
  } finally { await context.close(); }
});

test("assessments serve only staff and View as student keeps ordinary practice available",async({browser,request,baseURL})=>{
  const accounts=await fixtures(baseURL!), headers={Origin:baseURL!}, endpoint="/api/learning/probability-assessments";
  expect((await request.get(endpoint)).status()).toBe(401);
  expect((await request.post("/api/auth/login",{headers,data:accounts.student})).status()).toBe(200);
  expect((await request.get(endpoint)).status()).toBe(403);
  const context=await browser.newContext({baseURL});
  try{
    expect((await context.request.post("/api/auth/login",{headers,data:accounts.teacher})).status()).toBe(200);
    const deck=await context.request.get(`/api/teaching/topics/${prefix}conditional-trees/classroom`);
    expect(deck.status()).toBe(200);
    expect((await deck.json()).slides).toContainEqual(expect.objectContaining({kind:"explorer",
      block:expect.objectContaining({kind:"igcseProbabilityLab",model:"conditional-trees"})}));
    const page=await context.newPage();
    await page.goto(url("single-events"));
    await page.getByRole("button",{name:"Load teacher assessments"}).click();
    const panels=page.locator("[data-probability-assessment]");
    await expect(panels).toHaveCount(2);
    for(const panel of await panels.all()){
      await panel.locator(":scope > summary").click();
      await expect(panel).toContainText("23 shared Core and Extended marks. 27 additional Extended marks.");
      await expect(panel.locator(":scope > details")).toHaveCount(14);
    }
    expect((await context.request.post("/api/view/enter",{headers,data:{mode:"ROLE",role:"STUDENT"}})).status()).toBe(200);
    const {lens}=await (await context.request.get("/api/auth/me")).json();
    expect((await context.request.get(endpoint,{headers:{"x-arena-view":lens.nonce}})).status()).toBe(403);
    await page.goto(practice("sample-spaces","03-P001",1));
    const question=card(page,"03-P001");
    await expect(page.getByRole("button",{name:"Load teacher assessments"})).toHaveCount(0);
    await fill(editor(question),"03-P001");
    await question.getByRole("button",{name:"Check answer",exact:true}).click();
    await question.getByRole("button",{name:"Worked solution",exact:true}).click();
    await expect(question.locator(".support-solution").getByRole("img")).toBeVisible();
  } finally { await context.close(); }
});

test("teacher assignment restores diagram state from the server and reserves method marks",async({browser,baseURL})=>{
  const accounts=await fixtures(baseURL!), headers={Origin:baseURL!};
  const teacher=await browser.newContext({baseURL}), student=await browser.newContext({baseURL,viewport:{width:390,height:900}});
  let workId:string|undefined,classId:string|undefined;
  try {
    expect((await teacher.request.post("/api/auth/login",{headers,data:accounts.teacher})).status()).toBe(200);
    expect((await student.request.post("/api/auth/login",{headers,data:accounts.student})).status()).toBe(200);
    const makeClass=await teacher.request.post("/api/classes",{headers,data:{title:"QA Chapter 37 probability class"}});
    expect(makeClass.status()).toBe(201);
    const classroom=await makeClass.json();
    classId=classroom.id;
    expect((await student.request.post("/api/classes/join",{headers,data:{code:classroom.joinCode}})).status()).toBe(200);
    const suffix="09-P021", {key}=source(suffix);
    const row=await teacher.request.get(`/api/teacher/package-task-preview?lessonId=${prefix}conditional-trees&uid=${uid+suffix}&version=1.1.0&lang=en&questionOnly=1`);
    expect(row.status()).toBe(200);
    const {taskId}=await row.json();
    const made=await teacher.request.post("/api/works",{headers,data:{title:"QA Chapter 37 probability work",classId,
      kind:"HOMEWORK",taskIds:[taskId],opensAt:new Date(Date.now()-10000).toISOString(),
      dueAt:new Date(Date.now()+3600000).toISOString(),resultPolicy:"AFTER_SUBMIT",revealSolutions:true}});
    expect(made.status()).toBe(201);
    workId=(await made.json()).id;
    const start=await student.request.post(`/api/works/${workId}/start`,{headers,data:{}});
    expect(start.status()).toBe(200);
    const {id}=await start.json();
    const before=await (await student.request.get(`/api/attempts/${id}`)).json();
    expect(JSON.stringify(before.questions)).not.toMatch(/"(?:target|expected|oracle|answer)":/);
    const page=await student.newPage();
    await page.goto(`/attempts/${id}`);
    await fill(editor(page),suffix);
    await expect.poll(async()=>{
      const saved=await (await student.request.get(`/api/attempts/${id}`)).json();
      return JSON.parse(saved.answers.find((a:{partId:string})=>a.partId===before.questions[0].parts[0].id)?.response.value??"null");
    }).toEqual({slots:key.slots,selected:key.target,answer:key.answer,confirmed:true});
    await page.reload();
    await expect(editor(page).getByRole("textbox",{name:"Final probability"})).toHaveValue(key.answer);
    const submitted=page.waitForResponse(r=>new URL(r.url()).pathname===`/api/attempts/${id}/submit` && r.request().method()==="POST");
    await page.getByRole("button",{name:"Submit work",exact:true}).click();
    expect((await submitted).status()).toBe(200);
    const result=await (await teacher.request.get(`/api/attempts/${id}`)).json();
    expect(result.status).toBe("SUBMITTED");
    expect(result.answers.find((a:{partId:string})=>a.partId===before.questions[0].parts[0].id).points).toBe(3);
    expect(result.answers.find((a:{partId:string})=>a.partId===before.questions[0].parts[1].id).points).toBeNull();
  }finally{
    if(workId) await teacher.request.post(`/api/works/${workId}/archive`,{headers,data:{}});
    if(classId) await teacher.request.patch(`/api/classes/${classId}`,{headers,data:{archive:true}});
    await Promise.all([teacher.close(),student.close()]);
  }
});
