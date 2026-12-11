import { readFile } from "node:fs/promises";
import { expect, test, type Locator, type Page } from "@playwright/test";
import bank from "../../content/original/0580/statistics-stage12g-bank.json";
import enrichment from "../../content/original/0580/statistics-stage12g-enrichment.json";
import { chartLabels, type ChartPoint, type StatisticsChart } from "../../src/lib/igcse-statistics-chart";

const prefix="igcse-0580-statistics-", uid="M4U-0580-PKG38-";
const url=(lesson:string)=>"/courses/maths4u-0580/topics/"+prefix+lesson;
const lessonList=["data-and-tables","averages-and-range","frequency-tables","bar-charts-and-pictograms","pie-charts","stem-and-leaf",
  "scatter-diagrams","quartiles-and-spread","grouped-data","cumulative-frequency","percentiles-from-graphs","histograms"];
const source=(suffix:string)=>bank.questions.find(q=>q.id===uid+suffix)!;
const practice=(suffix:string,paper=4)=>url(source(suffix).lesson)+`?paper=${paper}&item=${uid+suffix}#practice`;
const card=(page:Page,suffix:string)=>page.locator(`#practice [data-question-id="${uid+suffix}"]`);
const editor=(scope:Locator|Page)=>scope.locator("[data-statistics-chart]");

async function plot(scope:Locator,points:ChartPoint[]){
  for(const [x,y] of points){
    await scope.getByRole("textbox",{name:"x-coordinate"}).fill(String(x));
    await scope.getByRole("textbox",{name:"y-coordinate"}).fill(String(y));
    await scope.getByRole("button",{name:"Add point",exact:true}).click();
  }
}

async function chartAnswer(scope:Locator,suffix:string) {
  const f=source(suffix).fields[0];
  const {chart}=f.igcse_format as {chart:StatisticsChart};
  const key=JSON.parse(f.expected);
  if(chart.kind==="cf"||chart.kind==="scatter"){
    await plot(scope,key.points);
    if(chart.kind==="cf") await scope.getByRole("button",{name:"Join points",exact:true}).click();
    if(chart.kind==="scatter"&&chart.fit){
      await scope.getByLabel("Plotting mode").selectOption("line");
      await plot(scope,[[key.points[0][0],8],[key.points.at(-1)[0],17]]);
    }
  }else{
    for(const [i,label] of chartLabels(chart).entries()){
      const value=key.values[i];
      await scope.getByRole("textbox",{name:label,exact:true}).fill(Array.isArray(value)?value.join(" "):String(value));
    }
    if(chart.kind==="stem") await scope.getByRole("textbox",{name:"Stem-and-leaf key"}).fill("3 | 2 = 32");
  }
}

for(const lesson of lessonList){
  test(`${lesson} explorer works on desktop and mobile`,async({page})=>{
    const errors:string[]=[];
    page.on("pageerror",e=>errors.push(e.message));
    await page.setViewportSize({width:375,height:900});
    expect((await page.goto(url(lesson)))?.status()).toBe(200);
    const explorer=page.locator(`[data-statistics-explorer="${lesson}"]`), input=explorer.getByRole("slider");
    const initial=await explorer.innerText();
    await input.press("End");
    await expect(explorer).not.toHaveText(initial);
    if(lesson==="grouped-data"){
      await explorer.getByLabel("Data representation").selectOption("discrete");
      await expect(explorer).toContainText("1–4");
      await expect(explorer).toContainText("6.5");
      await expect(explorer.getByRole("status")).toContainText("Estimated mean");
      await explorer.getByLabel("Data representation").selectOption("continuous");
      await expect(explorer).toContainText("4 to below 8");
    }
    for(const width of [360,375,390,1280,1440]){
      await page.setViewportSize({width,height:900});
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
    }
    await expect(page.locator(".katex-error")).toHaveCount(0);
    expect(errors).toEqual([]);
  });
}

for(const suffix of ["04-P001","04-P002","04-P003","04-P004","05-P001","06-P001","07-P002","10-P001","12-P001"]){
  test(`${suffix} builds and grades its chart and restores the draft`,async({page})=>{
    await page.setViewportSize({width:360,height:925});
    await page.goto(practice(suffix));
    const q=card(page,suffix), view=editor(q), check=q.getByRole("button",{name:"Check answer",exact:true});
    await expect(check).toBeEnabled();
    await expect(q.locator(".support-solution")).toBeEmpty();
    await chartAnswer(view,suffix);
    for(const field of source(suffix).fields.slice(1)){
      await q.getByRole("textbox",{name:field.label,exact:true}).fill(field.expected);
    }
    await check.click();
    await expect(q).toContainText("All final answers are correct");
    await page.reload();
    await expect(check).toBeEnabled();
    await check.click();
    await expect(q).toContainText("All final answers are correct");
    expect(await view.evaluate(el=>el.scrollWidth<=el.clientWidth+1 && document.documentElement.scrollWidth<=document.documentElement.clientWidth+1)).toBe(true);
  });
}

test("touch plots bars on the axis, supports undo/reset and enlarges the artwork",async({browser,baseURL})=>{
  const context=await browser.newContext({baseURL,viewport:{width:390,height:900},hasTouch:true,isMobile:true,colorScheme:"dark"});
  try{
    const page=await context.newPage();
    await page.goto(practice("04-P001",1));
    const q=card(page,"04-P001"), chart=editor(q), fig=chart.locator("svg");
    await expect(q.getByRole("button",{name:"Check answer",exact:true})).toBeEnabled();
    await fig.scrollIntoViewIfNeeded();
    // SVG coordinates (first category centre, height eight) mapped into the rendered box.
    const box=(await fig.boundingBox())!;
    await page.touchscreen.tap(box.x+102/440*box.width,box.y+(207-8/20*192)/254*box.height);
    const value=chart.getByRole("textbox",{name:"Class A · Art"});
    await expect(value).toHaveValue("8");
    await chart.getByRole("button",{name:"Undo",exact:true}).click();
    await expect(value).toHaveValue("");
    await chart.getByRole("button",{name:"Enlarge diagram"}).click();
    expect((await fig.boundingBox())!.width).toBeGreaterThan(box.width);
    await chart.getByRole("button",{name:"Reset chart"}).click();
    await expect(value).toHaveValue("");
    await page.goto(practice("05-P001",1));
    const pie=editor(card(page,"05-P001")), dial=pie.locator("svg");
    await expect(pie.getByRole("textbox",{name:"Walk angle (degrees)"})).toBeEnabled();
    await dial.scrollIntoViewIfNeeded();
    const face=(await dial.boundingBox())!;
    await page.touchscreen.tap(face.x+300/440*face.width,face.y+112/242*face.height);
    await expect.poll(async()=>Math.abs(90-Number(await pie.getByRole("textbox",{name:"Walk angle (degrees)"}).inputValue()))).toBeLessThanOrEqual(1);
  }finally{await context.close();}
});

test("the four optional box plots remain outside the question bank",async({page,request})=>{
  await page.goto(url("quartiles-and-spread")+"?paper=4");
  const optional=page.getByRole("region",{name:"Optional box plots"});
  await optional.getByText("Box plot 1",{exact:true}).click();
  const view=editor(optional);
  const data=Object.values(enrichment)[0];
  const labels=chartLabels(data.chart as StatisticsChart), values=JSON.parse(data.expected).values;
  for(const [i,label] of labels.entries()) await view.getByRole("textbox",{name:label,exact:true}).fill(String(values[i]));
  await optional.getByRole("button",{name:"Check box plot"}).click();
  await expect(optional.getByText("The completed chart is correct.",{exact:true})).toBeVisible();
  await optional.getByRole("button",{name:"Worked construction"}).click();
  await expect(optional.locator(".math-content ol")).toBeVisible();
  await page.reload();
  await optional.getByText("Box plot 1",{exact:true}).click();
  await expect(view.getByRole("textbox",{name:"Median",exact:true})).toHaveValue(String(values[2]));
  const row=await request.get(`/api/learning/packages/${prefix}quartiles-and-spread/question?version=1.1.0&uid=${data.id}`);
  expect(row.status()).toBe(404);
});

test("all twelve revision sheets fit on one A4 page",async({page})=>{
  for(const lesson of lessonList){
    expect((await page.goto(url(lesson)+"?view=revision"))?.status()).toBe(200);
    const pdf=(await page.pdf({format:"A4",preferCSSPageSize:true})).toString("latin1");
    expect([...pdf.matchAll(/\/Type\s*\/Page\b/g)],lesson).toHaveLength(1);
    expect(pdf).toMatch(/\/MediaBox\s*\[0 0 59[3456]\.\d+ 84[0123]\.\d+\]/);
  }
});

test("Core routes to a shared lesson and protects the solution chart",async({page,request})=>{
  const route=await page.goto(url("histograms")+"?paper=1");
  expect(route?.url()).toContain(prefix+"data-and-tables");
  const suffix="04-P001", asset=bank.assets.find(a=>a.question_uid===uid+suffix && a.role==="SOLUTION")!;
  expect((await request.get(`/api/files/${asset.file_id}`)).status()).toBe(404);
  const content=await request.get(`/api/learning/packages/${prefix}bar-charts-and-pictograms/question?version=1.1.0&paper=1&uid=${uid+suffix}`);
  expect(content.status()).toBe(200);
  expect(JSON.stringify(await content.json())).not.toMatch(/"(?:reference|expected|oracle)":/);
  await page.goto(practice(suffix,1));
  const q=card(page,suffix);
  await chartAnswer(editor(q),suffix);
  await q.getByRole("button",{name:"Check answer",exact:true}).click();
  await q.getByRole("button",{name:"Worked solution",exact:true}).click();
  const pic=q.locator(".support-solution img");
  await pic.scrollIntoViewIfNeeded();
  await expect.poll(()=>pic.evaluate((node:HTMLImageElement)=>node.naturalWidth)).toBeGreaterThan(0);
});

async function fixtures(baseURL:string){
  expect(new URL(baseURL).hostname).toBe("127.0.0.1");
  const accounts=JSON.parse(await readFile(process.env.ARENA_UX_ACCOUNTS_FILE!,"utf8"));
  expect(accounts.student.username).toMatch(/^stage2\.qa\.student\./);
  expect(accounts.teacher.username).toMatch(/^stage2\.qa\.teacher\./);
  return accounts;
}

test("authenticated chart practice records progress and restores a bookmark",async({browser,baseURL})=>{
  const accounts=await fixtures(baseURL!), headers={Origin:baseURL!},suffix="04-P001";
  const context=await browser.newContext({baseURL});
  try{
    expect((await context.request.post("/api/auth/login",{headers,data:accounts.student})).status()).toBe(200);
    const page=await context.newPage();
    await page.goto(practice(suffix,1));
    const q=card(page,suffix), check=q.getByRole("button",{name:"Check answer",exact:true});
    await expect(check).toBeEnabled();
    await chartAnswer(editor(q),suffix);
    await check.click();
    await expect(q).toContainText("All final answers are correct");
    const progress=await context.request.get(`/api/learning/packages/${prefix}bar-charts-and-pictograms/progress`);
    expect(progress.status()).toBe(200);
    expect((await progress.json()).evidence).toContainEqual(expect.objectContaining({uid:uid+suffix,correct:true}));
    await q.getByRole("button",{name:"Save question"}).click();
    await expect(q.getByRole("button",{name:"Remove bookmark"})).toBeVisible();
    await page.reload();
    await q.getByRole("button",{name:"Remove bookmark"}).click();
    await expect(q.getByRole("button",{name:"Save question"})).toBeVisible();
  }finally{await context.close();}
});

test("staff assessments and Classroom respect View as student",async({browser,request,baseURL})=>{
  const accounts=await fixtures(baseURL!), headers={Origin:baseURL!}, endpoint="/api/learning/statistics-assessments";
  expect((await request.get(endpoint)).status()).toBe(401);
  expect((await request.post("/api/auth/login",{headers,data:accounts.student})).status()).toBe(200);
  expect((await request.get(endpoint)).status()).toBe(403);
  const teacher=await browser.newContext({baseURL});
  try{
    expect((await teacher.request.post("/api/auth/login",{headers,data:accounts.teacher})).status()).toBe(200);
    const deck=await (await teacher.request.get(`/api/teaching/topics/${prefix}histograms/classroom`)).json();
    expect(deck.slides).toContainEqual(expect.objectContaining({kind:"explorer",block:expect.objectContaining({kind:"igcseStatisticsLab",model:"histograms"})}));
    const page=await teacher.newPage();
    await page.goto(url("data-and-tables"));
    await page.getByRole("button",{name:"Load teacher assessments"}).click();
    const panels=page.locator("[data-statistics-assessment]");
    await expect(panels).toHaveCount(2);
    for(const panel of await panels.all()){
      await panel.locator(":scope > summary").click();
      await expect(panel).toContainText("18 shared Core and Extended marks. 19 additional Extended marks.");
      await expect(panel.locator(":scope > details")).toHaveCount(12);
    }
    expect((await teacher.request.post("/api/view/enter",{headers,data:{mode:"ROLE",role:"STUDENT"}})).status()).toBe(200);
    const {lens}=await (await teacher.request.get("/api/auth/me")).json();
    expect((await teacher.request.get(endpoint,{headers:{"x-arena-view":lens.nonce}})).status()).toBe(403);
    await page.goto(practice("04-P001",1));
    const q=card(page,"04-P001");
    await chartAnswer(editor(q),"04-P001");
    await q.getByRole("button",{name:"Check answer",exact:true}).click();
    await q.getByRole("button",{name:"Worked solution",exact:true}).click();
    await expect(q.locator(".support-solution img")).toBeVisible();
  }finally{await teacher.close();}
});

test("teacher assignment saves the chart and keeps visual method marks pending",async({browser,baseURL})=>{
  const accounts=await fixtures(baseURL!), headers={Origin:baseURL!};
  const teacher=await browser.newContext({baseURL}),student=await browser.newContext({baseURL,viewport:{width:390,height:900}});
  let workId:string|undefined,classId:string|undefined;
  try{
    expect((await teacher.request.post("/api/auth/login",{headers,data:accounts.teacher})).status()).toBe(200);
    expect((await student.request.post("/api/auth/login",{headers,data:accounts.student})).status()).toBe(200);
    const createdClass=await teacher.request.post("/api/classes",{headers,data:{title:"QA Chapter 38 Statistics"}});
    expect(createdClass.status()).toBe(201);
    const c=await createdClass.json(); classId=c.id;
    expect((await student.request.post("/api/classes/join",{headers,data:{code:c.joinCode}})).status()).toBe(200);
    const suffix="07-P002", response=await teacher.request.get(`/api/teacher/package-task-preview?lessonId=${prefix}scatter-diagrams&uid=${uid+suffix}&version=1.1.0&lang=en&questionOnly=1`);
    expect(response.status()).toBe(200);
    const {taskId}=await response.json();
    const made=await teacher.request.post("/api/works",{headers,data:{title:"QA Chapter 38 best-fit line",classId,
      kind:"HOMEWORK",taskIds:[taskId],opensAt:new Date(Date.now()-10000).toISOString(),dueAt:new Date(Date.now()+3600000).toISOString(),resultPolicy:"AFTER_SUBMIT",revealSolutions:true}});
    expect(made.status()).toBe(201);
    workId=(await made.json()).id;
    const started=await student.request.post(`/api/works/${workId}/start`,{headers,data:{}});
    expect(started.status()).toBe(200);
    const {id}=await started.json();
    const before=await (await student.request.get(`/api/attempts/${id}`)).json();
    expect(JSON.stringify(before.questions)).not.toMatch(/"(?:expected|reference|oracle)":/);
    const page=await student.newPage();
    await page.goto(`/attempts/${id}`);
    await chartAnswer(editor(page),suffix);
    const part=before.questions[0].parts[0].id;
    await expect.poll(async()=>{
      const saved=await (await student.request.get(`/api/attempts/${id}`)).json();
      return JSON.parse(saved.answers.find((a:{partId:string})=>a.partId===part)?.response.value??"null")?.line;
    }).toEqual([[1,8],[8,17]]);
    await page.reload();
    await expect(editor(page)).toContainText("2 best-fit endpoints");
    const sent=page.waitForResponse(r=>new URL(r.url()).pathname===`/api/attempts/${id}/submit` && r.request().method()==="POST");
    await page.getByRole("button",{name:"Submit work",exact:true}).click();
    expect((await sent).status()).toBe(200);
    const result=await (await teacher.request.get(`/api/attempts/${id}`)).json();
    expect(result.answers.find((a:{partId:string})=>a.partId===part).points).toBe(1);
    expect(result.answers.find((a:{partId:string})=>a.partId===before.questions[0].parts.at(-1).id).points).toBeNull();
  }finally{
    if(workId) await teacher.request.post(`/api/works/${workId}/archive`,{headers,data:{}});
    if(classId) await teacher.request.patch(`/api/classes/${classId}`,{headers,data:{archive:true}});
    await Promise.all([teacher.close(),student.close()]);
  }
});
