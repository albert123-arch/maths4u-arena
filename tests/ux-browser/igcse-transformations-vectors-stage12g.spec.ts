import { readFile } from "node:fs/promises";
import { expect, test, type Locator } from "@playwright/test";
import type { GridPoint } from "../../src/lib/transformation-drawing";
import bank from "../../content/original/0580/transformations-vectors-stage12g-bank.json";

const prefix="igcse-0580-tv-", uid="M4U-0580-PKG36-";
const url=(key:string)=>"/courses/maths4u-0580/topics/"+prefix+key;
const practice=(key:string,suffix:string,paper=4)=>url(key)+"?paper="+paper+"&item="+uid+suffix+"#practice";
const lessons=["translations","reflections","rotations","positive-enlargements","extended-constructions","combined-transformations",
  "vector-arithmetic","vector-magnitude","vector-routes","vector-proofs"];

function key(suffix:string):{final:GridPoint[];stage?:GridPoint[]} {
  const question=bank.questions.find(q=>q.id===uid+suffix)!;
  return JSON.parse(question.fields[0].expected);
}
async function add(draw:Locator, coordinates:GridPoint[]) {
  for(const [x,y] of coordinates) {
    await draw.getByRole("textbox",{name:"x-coordinate"}).fill(String(x));
    await draw.getByRole("textbox",{name:"y-coordinate"}).fill(String(y));
    await draw.getByRole("button",{name:"Add corner",exact:true}).click();
  }
}
const card=(page:import("@playwright/test").Page,suffix:string)=>page.locator('#practice [data-question-id="'+uid+suffix+'"]');

for(const lesson of lessons){
  test(lesson+" changes the diagram with the keyboard at mobile and desktop widths",async({page})=>{
    const errors:string[]=[];
    page.on("pageerror",error=>errors.push(error.message));
    await page.setViewportSize({width:375,height:900});
    expect((await page.goto(url(lesson)))?.status()).toBe(200);
    const lab=page.locator('#notes [data-transformations-lab="'+lesson+'"]');
    const grid=lab.locator("[data-transformation-grid]");
    const original=await grid.innerHTML();
    await lab.locator("input[type=range], select").first().press("End");
    await expect.poll(()=>grid.innerHTML()).not.toBe(original);
    for(const width of [360,375,390,1280,1440]){
      await page.setViewportSize({width,height:900});
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
      expect((await grid.boundingBox())!.width).toBeLessThanOrEqual(width);
    }
    expect(errors).toEqual([]);
    await expect(page.locator(".katex-error")).toHaveCount(0);
  });
}

test("keyboard drawing starts empty, validates the lattice, supports edit and undo, and restores after reload",async({page})=>{
  const suffix="01-Q001", correct=key(suffix).final;
  await page.goto(practice("translations",suffix,1));
  const question=card(page,suffix), draw=question.locator("[data-transformation-drawing]");
  await expect(draw.getByRole("button",{name:/^Corner /})).toHaveCount(0);
  await draw.getByRole("textbox",{name:"x-coordinate"}).fill("1/4");
  await draw.getByRole("textbox",{name:"y-coordinate"}).fill("0");
  await draw.getByRole("button",{name:"Add corner"}).click();
  await expect(draw).toContainText("one-unit grid");
  await expect(draw.getByRole("button",{name:/^Corner /})).toHaveCount(0);
  await draw.getByRole("textbox",{name:"x-coordinate"}).fill("1.0000000000000000001");
  await draw.getByRole("button",{name:"Add corner"}).click();
  await expect(draw.getByRole("button",{name:/^Corner /})).toHaveCount(0);

  const reverse=[...correct].reverse();
  await add(draw,[...reverse.slice(1),reverse[0]]);
  await question.getByRole("button",{name:"Check answer",exact:true}).click();
  await expect(question).toContainText("Close the polygon before checking.");
  await draw.getByRole("button",{name:"Close polygon",exact:true}).click();
  await question.getByRole("button",{name:"Check answer",exact:true}).click();
  await expect(question).toContainText("All final answers are correct");
  await page.reload();
  await expect(draw.getByRole("button",{name:"Reopen polygon"})).toBeVisible();
  await expect(draw.getByRole("button",{name:/^Corner /})).toHaveCount(correct.length);
  await draw.getByRole("button",{name:/^Corner 1 /}).click();
  await draw.getByRole("button",{name:"Remove corner"}).click();
  await expect(draw.getByRole("button",{name:/^Corner /})).toHaveCount(correct.length-1);
  await draw.getByRole("button",{name:"Undo"}).click();
  await expect(draw.getByRole("button",{name:/^Corner /})).toHaveCount(correct.length);
  await draw.getByRole("button",{name:/^Corner 1 /}).click();
  await draw.getByRole("textbox",{name:"x-coordinate"}).fill("0");
  await draw.getByRole("textbox",{name:"y-coordinate"}).fill("0");
  await draw.getByRole("button",{name:"Move corner",exact:true}).click();
  await question.getByRole("button",{name:"Check answer",exact:true}).click();
  await expect(question).toContainText("Check each corner");
});

test("touch construction snaps to half units and displays only the named centre before checking",async({browser,baseURL})=>{
  const context=await browser.newContext({baseURL,isMobile:true,hasTouch:true,viewport:{width:390,height:900},colorScheme:"dark"});
  try{
    const page=await context.newPage(), suffix="04-Q001", expected=key(suffix).final;
    await page.goto(practice("positive-enlargements",suffix,1));
    const question=card(page,suffix), draw=question.locator("[data-transformation-drawing]"), svg=draw.locator("[data-transformation-grid]");
    await expect(svg.locator('[data-grid-reference="centre"]')).toHaveCount(1);
    await expect(svg.locator('[data-grid-reference="mirror"]')).toHaveCount(0);
    await expect(svg.locator('[data-grid-polygon="Your image"] circle')).toHaveCount(0);
    for(const point of expected){
      await svg.scrollIntoViewIfNeeded();
      const {x,y}=await svg.evaluate((el,[x,y])=>{
        const grid=el as SVGSVGElement, extent=Number(grid.dataset.gridExtent);
        const client=new DOMPoint(29+(x+extent)*362/(2*extent),391-(y+extent)*362/(2*extent)).matrixTransform(grid.getScreenCTM()!);
        return {x:client.x,y:client.y};
      },point);
      await page.touchscreen.tap(x,y);
    }
    await expect(draw.getByRole("button",{name:/^Corner /})).toHaveCount(expected.length);
    await draw.getByRole("button",{name:"Close polygon",exact:true}).tap();
    await question.getByRole("button",{name:"Check answer",exact:true}).tap();
    await expect(question).toContainText("All final answers are correct");
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(391);
  }finally{await context.close();}
});

test("compound drawings persist and report the two boundaries independently",async({page,request})=>{
  const suffix="06-Q001";
  await page.goto(url("combined-transformations")+"?paper=1");
  await expect(page).toHaveURL(/translations\?paper=1#practice$/);
  await page.goto(url("vector-proofs")+"?view=revision&paper=3");
  await expect(page).toHaveURL(/translations\?view=revision&paper=3$/);
  const endpoint="/api/learning/packages/"+prefix+"combined-transformations/question?uid="+uid+suffix+"&version=1.1.0";
  expect((await request.get(endpoint+"&paper=1")).status()).toBe(404);
  const response=await request.get(endpoint+"&paper=4");
  expect(response.status()).toBe(200);
  const projection=await response.json();
  expect(projection.fields[0].drawing.intermediate).toBe(true);
  expect(JSON.stringify(projection)).not.toMatch(/"expected"|"final"|"stage"/);
  await page.goto(practice("combined-transformations",suffix));
  const question=card(page,suffix), draw=question.locator("[data-transformation-drawing]");
  const correct=key(suffix);
  await add(draw,correct.stage!);
  await draw.getByRole("button",{name:"Close polygon",exact:true}).click();
  await draw.getByRole("button",{name:"Save intermediate image",exact:true}).click();
  await expect(draw).toContainText("The saved intermediate image is brown.");
  await add(draw,[correct.final[0],correct.final[2],correct.final[1],correct.final[3]]);
  await draw.getByRole("button",{name:"Close polygon",exact:true}).click();
  await page.reload();
  await expect(draw).toContainText("The saved intermediate image is brown.");
  await question.getByRole("button",{name:"Check answer",exact:true}).click();
  await expect(question).toContainText("The intermediate image is correct.");
  await expect(question).toContainText("Check each corner");
});

test("all ten sheets print on A4",async({page})=>{
  test.slow();
  for(const lesson of lessons){
    expect((await page.goto(url(lesson)+"?view=revision"))?.status()).toBe(200);
    const pdf=(await page.pdf({format:"A4",preferCSSPageSize:true})).toString("latin1");
    expect([...pdf.matchAll(/\/Type\s*\/Page\b/g)]).toHaveLength(1);
    expect(pdf).toMatch(/\/MediaBox\s*\[0 0 59[3456]\.\d+ 84[0123]\.\d+\]/);
  }
});

test("A/B papers are staff-only and View as student can reveal an ordinary drawing solution",async({browser,request,baseURL})=>{
  const accounts=JSON.parse(await readFile(process.env.ARENA_UX_ACCOUNTS_FILE!,"utf8"));
  expect(new URL(baseURL!).hostname).toBe("127.0.0.1");
  const headers={Origin:baseURL!}, endpoint="/api/learning/transformations-vectors-assessments";
  expect((await request.get(endpoint)).status()).toBe(401);
  expect(accounts.student.username).toMatch(/^stage2\.qa\.student\./);
  expect((await request.post("/api/auth/login",{headers,data:accounts.student})).status()).toBe(200);
  expect((await request.get(endpoint)).status()).toBe(403);
  const context=await browser.newContext({baseURL,viewport:{width:375,height:900}});
  try{
    expect(accounts.teacher.username).toMatch(/^stage2\.qa\.teacher\./);
    expect((await context.request.post("/api/auth/login",{headers,data:accounts.teacher})).status()).toBe(200);
    const deck=await context.request.get("/api/teaching/topics/"+prefix+"combined-transformations/classroom");
    expect(deck.status()).toBe(200);
    expect((await deck.json()).slides).toContainEqual(expect.objectContaining({
      kind:"explorer",block:expect.objectContaining({kind:"igcseTransformationsLab",model:"combined-transformations"}),
    }));
    const page=await context.newPage();
    await page.goto(url("translations"));
    await page.getByRole("button",{name:"Load teacher assessments"}).click();
    const papers=page.locator("[data-transformations-vectors-assessment]");
    await expect(papers).toHaveCount(2);
    for(const paper of await papers.all()){
      await paper.locator(":scope > summary").click();
      await expect(paper.getByText("18 shared Core and Extended marks. 22 additional Extended marks.")).toBeVisible();
      await expect(paper.locator(":scope > details")).toHaveCount(16);
      const first=paper.locator(":scope > details").first();
      await first.locator(":scope > summary").click();
      await first.getByText("Worked solution",{exact:true}).click();
      await expect(first.locator("details[open] ol")).toBeVisible();
    }
    expect((await context.request.post("/api/view/enter",{headers,data:{mode:"ROLE",role:"STUDENT"}})).status()).toBe(200);
    const {lens}=await (await context.request.get("/api/auth/me")).json();
    expect((await context.request.get(endpoint,{headers:{"x-arena-view":lens.nonce}})).status()).toBe(403);
    const suffix="01-Q001";
    await page.goto(practice("translations",suffix));
    await expect(page.getByRole("button",{name:"Load teacher assessments"})).toHaveCount(0);
    const q=card(page,suffix);
    await expect(q.locator(".support-solution")).toBeEmpty();
    const diagram=bank.assets.find(a=>a.question_uid===uid+suffix&&a.role==="SOLUTION")!;
    expect((await request.get("/api/files/"+diagram.file_id)).status()).toBe(404);
    const draw=q.locator("[data-transformation-drawing]");
    await add(draw,key(suffix).final);
    await draw.getByRole("button",{name:"Close polygon",exact:true}).click();
    await q.getByRole("button",{name:"Check answer",exact:true}).click();
    await q.getByRole("button",{name:"Worked solution",exact:true}).click();
    const image=q.locator(".support-solution").getByRole("img");
    await image.scrollIntoViewIfNeeded();
    await expect.poll(()=>image.evaluate((el:HTMLImageElement)=>el.naturalWidth)).toBeGreaterThan(0);
  }finally{await context.close();}
});

test("a teacher assignment saves and restores the grid and keeps the method mark pending",async({browser,baseURL})=>{
  expect(new URL(baseURL!).hostname).toBe("127.0.0.1");
  const accounts=JSON.parse(await readFile(process.env.ARENA_UX_ACCOUNTS_FILE!,"utf8"));
  expect(accounts.student.username).toMatch(/^stage2\.qa\.student\./);
  expect(accounts.teacher.username).toMatch(/^stage2\.qa\.teacher\./);
  const teacher=await browser.newContext({baseURL}), student=await browser.newContext({baseURL,viewport:{width:390,height:900}});
  const headers={Origin:baseURL!};
  let workId:string|undefined, classId:string|undefined;
  try {
    expect((await teacher.request.post("/api/auth/login",{headers,data:accounts.teacher})).status()).toBe(200);
    expect((await student.request.post("/api/auth/login",{headers,data:accounts.student})).status()).toBe(200);
    const myClasses=await (await student.request.get("/api/classes")).json() as {id:string}[];
    const supervised=await (await teacher.request.get("/api/classes?manage=1")).json() as {id:string;archivedAt?:string}[];
    let shared=supervised.find(c=>!c.archivedAt&&myClasses.some(enrolled=>c.id===enrolled.id));
    if(!shared) {
      const made=await teacher.request.post("/api/classes",{headers,data:{title:"QA Chapter 36 drawing class"}});
      expect(made.status()).toBe(201);
      const classroom=await made.json();
      shared={id:classroom.id};
      classId=shared.id;
      expect((await student.request.post("/api/classes/join",{headers,data:{code:classroom.joinCode}})).status()).toBe(200);
    }
    const suffix="06-Q001", answer=key(suffix);
    const source=await teacher.request.get("/api/teacher/package-task-preview?lessonId="+prefix
      +"combined-transformations&uid="+uid+suffix+"&version=1.1.0&lang=en&questionOnly=1");
    expect(source.status()).toBe(200);
    const {taskId}=await source.json();
    const made=await teacher.request.post("/api/works",{headers,data:{title:"QA Chapter 36 drawing and method",
      classId:shared.id,kind:"HOMEWORK",taskIds:[taskId],opensAt:new Date(Date.now()-10000).toISOString(),
      dueAt:new Date(Date.now()+3600000).toISOString(),resultPolicy:"AFTER_SUBMIT",revealSolutions:true}});
    expect(made.status()).toBe(201);
    workId=(await made.json()).id;
    const start=await student.request.post("/api/works/"+workId+"/start",{headers,data:{}});
    expect(start.status()).toBe(200);
    const {id}=await start.json();
    const page=await student.newPage();
    await page.goto("/attempts/"+id);
    const draw=page.locator("[data-transformation-drawing]");
    await add(draw,answer.stage!);
    await draw.getByRole("button",{name:"Close polygon",exact:true}).click();
    await draw.getByRole("button",{name:"Save intermediate image",exact:true}).click();
    await add(draw,answer.final);
    await draw.getByRole("button",{name:"Close polygon",exact:true}).click();
    await expect.poll(async()=>{
      const attempt=await (await student.request.get("/api/attempts/"+id)).json();
      const part=attempt.questions[0].parts[0].id;
      return JSON.parse(attempt.answers.find((a:{partId:string})=>a.partId===part)?.response.value??"null");
    }).toEqual({vertices:answer.final,closed:true,stage:answer.stage});
    await page.reload();
    await expect(draw.getByRole("button",{name:"Reopen polygon",exact:true})).toBeVisible();
    await expect(draw).toContainText("The saved intermediate image is brown.");
    const submitted=page.waitForResponse(res=>res.url().includes("/api/attempts/"+id+"/submit") && res.request().method()==="POST");
    await page.getByRole("button",{name:"Submit work",exact:true}).click();
    expect((await submitted).status()).toBe(200);
    const result=await (await teacher.request.get("/api/attempts/"+id)).json();
    expect(result.status).toBe("SUBMITTED");
    expect(result.answers.find((a:{partId:string})=>a.partId===result.questions[0].parts[0].id).points).toBe(2);
    expect(result.answers.find((a:{partId:string})=>a.partId===result.questions[0].parts[1].id).points).toBeNull();
  }finally{
    if(workId) await teacher.request.post("/api/works/"+workId+"/archive",{headers,data:{}});
    if(classId) await teacher.request.patch("/api/classes/"+classId,{headers,data:{archive:true}});
    await Promise.all([student.close(),teacher.close()]);
  }
});
