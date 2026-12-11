import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import { checkNumberChapter } from "./igcse-number-chapter";

const prefix = "igcse-0580-functions-";
const url = (key: string) => "/courses/maths4u-0580/topics/" + prefix + key;
const answers: Record<string,string> = {
  notation:"-7", "domain-range":"-5", "inverse-linear":"1", "inverse-restrictions":"3",
  composition:"9", "combining-functions":"2, -4",
};
const topics = Object.fromEntries(Object.keys(answers).map(key=>[key,[key]]));

checkNumberChapter({
  prefix, topics, labAttribute:"data-functions-lab", explorerKind:"igcseFunctionsLab", classroomTopic:"inverse-linear",
  examTopic:"composition", examQuestion:"M4U-0580-PKG31-05-Q003",
  exercise:async (lab,key)=>{
    await expect(lab.locator("[data-functions-result]")).toHaveCount(0);
    await lab.getByRole("textbox").fill(answers[key]);
    await lab.getByRole("button",{name:"Check prediction and reveal"}).click();
    await expect(lab.getByText("Correct prediction.")).toBeVisible();
    await expect(lab.locator("[data-functions-result]")).toBeVisible();
  },
});

test("six notes and models fit at 360, 390 and 1440px",async({page})=>{
  for (const key of Object.keys(answers)) {
    await page.goto(url(key));
    const lab = page.locator("[data-functions-lab]");
    await expect(lab).toBeVisible();
    for (const width of [360,390,1440]) {
      await page.setViewportSize({width,height:900});
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
      expect((await lab.boundingBox())!.width).toBeLessThanOrEqual(width);
    }
  }
});

test("keyboard changes reverse endpoint inclusion and reflected coordinates remain exact",async({page})=>{
  await page.goto(url("domain-range"));
  const lab = page.locator("[data-functions-lab]");
  await expect(lab.locator('[data-x="-2"] [data-endpoint="closed"]')).toHaveCount(1);
  await expect(lab.locator('[data-x="3"] [data-endpoint="open"]')).toHaveCount(1);
  await lab.getByRole("slider",{name:"Slope"}).press("End");
  await lab.getByRole("textbox").fill("-5");
  await lab.getByRole("textbox").press("Enter");
  await expect(lab.getByText("Correct prediction.")).toBeVisible();
  await expect(lab.getByText("The included left endpoint gives the lower bound.")).toBeVisible();
  await page.goto(url("inverse-linear"));
  const plot = lab.locator("[data-functions-plot]");
  const grid = plot.locator("clipPath rect");
  await expect(grid).toHaveAttribute("width","280");
  await expect(grid).toHaveAttribute("height","280");
  await expect(plot.locator('[data-functions-curve="inverse"]')).toHaveCount(0);
  await lab.getByRole("textbox").fill("2/2");
  await lab.getByRole("textbox").press("Enter");
  await expect(plot.locator('[data-functions-point="function"]')).toHaveAttribute("data-x","1");
  await expect(plot.locator('[data-functions-point="inverse"]')).toHaveAttribute("data-x","4");
  await expect(plot.locator('[data-functions-point="inverse"]')).toHaveAttribute("data-y","1");
});

test("touch can reveal the left inverse branch and check both roots in either order",async({browser,baseURL})=>{
  const context=await browser.newContext({baseURL,isMobile:true,hasTouch:true,viewport:{width:390,height:900}});
  try {
    const page=await context.newPage();
    await page.goto(url("inverse-restrictions"));
    const lab=page.locator("[data-functions-lab]");
    await lab.getByRole("combobox",{name:"Domain"}).selectOption("-1");
    await lab.getByRole("textbox").fill("-1");
    await lab.getByRole("button",{name:"Check prediction and reveal"}).tap();
    await expect(lab.getByText("Correct prediction.")).toBeVisible();
    await expect(lab.locator('[data-functions-point="inverse"][data-x="4"]')).toHaveAttribute("data-y","-1");
    await lab.getByRole("combobox",{name:"Domain"}).selectOption("0");
    await lab.getByRole("combobox",{name:"Does an inverse function exist?"}).selectOption("no");
    await lab.getByRole("button",{name:"Check prediction and reveal"}).tap();
    await expect(lab.getByText("Correct prediction.")).toBeVisible();
    await expect(lab.locator('[data-functions-curve="inverse"]')).toHaveCount(0);
    await page.goto(url("combining-functions"));
    await lab.getByRole("textbox").fill("2");
    await lab.getByRole("button",{name:"Check prediction and reveal"}).tap();
    await expect(lab.getByText("Compare your prediction with the worked steps.")).toBeVisible();
    await lab.getByRole("button",{name:"Hide result"}).tap();
    await lab.getByRole("textbox").fill("2, -4");
    await lab.getByRole("button",{name:"Check prediction and reveal"}).tap();
    await expect(lab.getByText("Correct prediction.")).toBeVisible();
  } finally { await context.close(); }
});

test("mapping practice loads the accessible diagram with Paper 2 and Paper 4 routes",async({page})=>{
  const id="M4U-0580-PKG31-01-Q004", route=url("notation");
  await page.goto(route + "?paper=1");
  await expect(page).toHaveURL(/\?paper=2#practice$/);
  for (const paper of [2,4]) {
    await page.goto(route + `?paper=${paper}&item=${id}#practice`);
    const navigation=page.getByRole("navigation",{name:"Functions paper practice"});
    await expect(navigation.getByRole("link",{name:`Paper ${paper}`})).toHaveAttribute("aria-current","page");
    await expect(navigation.getByRole("link",{name:/^Paper [1-4]$/})).toHaveCount(2);
    const practice=page.locator(`#practice [data-question-id="${id}"]`);
    const image=practice.getByRole("img",{name:/mapping arrows/i});
    await image.scrollIntoViewIfNeeded();
    await expect.poll(()=>image.evaluate((img:HTMLImageElement)=>img.naturalWidth)).toBeGreaterThan(0);
  }
});

test("both A/B assessments and their mapping diagrams are served to staff outside student preview",async({browser,request,baseURL})=>{
  expect(new URL(baseURL!).hostname).toBe("127.0.0.1");
  const accounts=JSON.parse(await readFile(process.env.ARENA_UX_ACCOUNTS_FILE!,"utf8"));
  const headers={Origin:baseURL!}, endpoint="/api/learning/functions-assessments";
  expect((await request.get(endpoint)).status()).toBe(401);
  expect(accounts.student.username).toMatch(/^stage2\.qa\.student\./);
  expect((await request.post("/api/auth/login",{headers,data:accounts.student})).status()).toBe(200);
  expect((await request.get(endpoint)).status()).toBe(403);
  const context=await browser.newContext({baseURL,viewport:{width:375,height:900}});
  try {
    expect(accounts.teacher.username).toMatch(/^stage2\.qa\.teacher\./);
    expect((await context.request.post("/api/auth/login",{headers,data:accounts.teacher})).status()).toBe(200);
    const response=await context.request.get(endpoint);
    expect(response.status()).toBe(200);
    expect(response.headers()["cache-control"]).toBe("private, no-store");
    const page=await context.newPage();
    await page.goto(url("notation"));
    await page.getByRole("button",{name:"Load teacher assessments"}).click();
    const papers=page.locator("[data-functions-assessment]");
    await expect(papers).toHaveCount(2);
    for (const paper of await papers.all()) {
      await paper.locator(":scope > summary").click();
      await expect(paper.locator(":scope > details")).toHaveCount(12);
      const mapping=paper.locator(":scope > details").filter({has:page.getByRole("img",{name:/mapping arrows/i,includeHidden:true})});
      await mapping.locator(":scope > summary").click();
      await expect(mapping.getByRole("img",{name:/mapping arrows/i})).toBeVisible();
      await mapping.getByText("Worked solution",{exact:true}).click();
      await expect(mapping.locator("details[open] ol")).toBeVisible();
    }
    expect((await context.request.post("/api/view/enter",{headers,data:{mode:"ROLE",role:"STUDENT"}})).status()).toBe(200);
    const {lens}=await (await context.request.get("/api/auth/me")).json();
    expect((await context.request.get(endpoint,{headers:{"x-arena-view":lens.nonce}})).status()).toBe(403);
    await page.goto(url("notation"));
    await expect(page.getByRole("button",{name:"Load teacher assessments"})).toHaveCount(0);
    expect(await page.content()).not.toMatch(/M4U-0580-PKG31-\d{2}-[AB]\d{3}/);
  } finally { await context.close(); }
});
