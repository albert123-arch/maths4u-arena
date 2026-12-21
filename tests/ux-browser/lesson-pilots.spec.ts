import { expect, test, type Locator } from "@playwright/test";

const area = "/courses/maths4u-9709-s1/topics/orig_9709_s1_norm_normal_areas";
const roots = "/courses/maths4u-9709-p1/topics/orig_quadratics_factorisation";
const action = (part: Locator, name: string) => part.getByRole("button",{name,exact:true});
const form = (part: Locator, key: string) => part.locator('[data-lesson-check="'+key+'"]');

async function answer(part: Locator, key: string, value: string, feedback = /Correct\./) {
  const check = form(part,key);
  await check.locator("input").fill(value);
  await action(check,"Check").click();
  await expect(check.getByRole("status")).toContainText(feedback,{timeout:6000});
}

for (const width of [375,1280]) {
  test.describe("Public lesson formats at "+width,()=>{
    test.use({viewport:{width,height:850},hasTouch:width===375});

    test("shade, predict, compare the means, extend a sample and recover a cutoff",async({page})=>{
      const errors:string[]=[];
      page.on("pageerror",e=>errors.push(e.message));
      await page.goto(area);
      const read = page.locator("#area-lesson"), modal=page.locator("dialog[open]");
      await expect(read.locator(":scope > section")).toHaveCount(8);
      await answer(read,"sd","25",/variance/);
      await answer(read,"sd","5");
      const present=action(read,"Present step 2");
      if(width===375) await present.tap();
      else await present.click();
      await action(modal,"Left of 66").click();
      await expect(modal.getByRole("status")).toContainText("earlier");
      await action(modal,"Right of 66").click();
      await modal.getByLabel(/My estimate/).selectOption("less");
      await expect(modal.getByRole("img")).toHaveAccessibleName(/right of 66/);
      await expect(modal.getByRole("status")).toContainText("Correct.");
      await action(modal,"Next").click();
      await expect(page).toHaveURL(/#present-area-shift$/);
      const range=modal.getByRole("slider");
      await range.press("ArrowRight");
      await expect(range).toHaveValue("61");
      await range.press("Home");
      for(const [mean,probability] of [[60,"0.1587"],[66,"0.5000"],[72,"0.8413"]] as const) {
        await action(modal,mean+" min").click();
        await expect(modal.getByRole("status")).toContainText(probability);
        await action(modal,"Record result").click();
        await expect(action(modal,"Record result")).toBeDisabled();
      }
      await action(modal,"Read").click();
      await expect(read.locator("#area-shift tbody tr")).toHaveCount(3);
      await expect(action(read,"Right of 66")).toHaveAttribute("aria-pressed","true");
      await action(read,"60 min").click();
      await action(read,"Present step 4").click();
      await action(modal,"Run 100").click();
      await expect(modal).toContainText("24 / 100");
      await action(modal,"Run 1000").click();
      await expect(modal).toContainText("165 / 1000");
      await action(modal,"New sample").click();
      await expect(modal).toContainText("162 / 1000");
      await expect(modal).toContainText("0.1587");
      await action(modal,"Reset sample").click();
      await expect(modal).not.toContainText("Observed proportion");
      await action(modal,"Next").click();
      await action(modal,"Next step").click();
      await page.keyboard.press("Escape");
      await expect(read.locator("#area-standardise ol li")).toHaveCount(2);
      await action(read,"Reset model").click();
      await expect(read.locator("#area-shift table")).toHaveCount(0);
      await answer(read,"z","3/2");
      await answer(read,"mass","0.9332",/left tail/);
      await answer(read,"mass","0.0668");
      await answer(read,"interval","0.5328");
      await action(read,"Show inverse method").click();
      await answer(read,"cutoff","43.8");
      await expect(read.locator('[data-correct="true"]')).toHaveCount(5);
      await expect(read.locator(".katex-error")).toHaveCount(0);
      expect(errors).toEqual([]);
    });

    test("use both forms of the same curve and validate roots without watching the video",async({page})=>{
      const media:string[]=[],errors:string[]=[];
      page.on("pageerror",e=>errors.push(e.message));
      page.on("request",r=>{if(r.url().includes("/lessons/9709/zero-root/")) media.push(r.url());});
      await page.goto(roots);
      const read=page.locator("#roots-lesson"),modal=page.locator("dialog[open]");
      const show=action(read,"Presentation");
      if(width===375) await show.tap();
      else await show.click();
      await action(modal,"At least one factor must be zero").click();
      await expect(modal.getByRole("status")).toContainText("Correct.");
      await page.keyboard.press("ArrowRight");
      await answer(modal,"zero","-9",/lost/);
      const draft=form(modal,"zero").locator("input");
      await draft.fill("-9,0");
      await draft.press("ArrowLeft");
      await expect(page).toHaveURL(/#present-roots-zero$/);
      await action(modal,"Read").click();
      await expect(form(read,"zero").locator("input")).toHaveValue("-9,0");
      await answer(read,"zero","0,-9");
      await action(read,"Present step 3").click();
      const diagram=modal.getByRole("img");
      const before=await diagram.innerHTML();
      await action(modal,"Expanded form").click();
      expect(await diagram.innerHTML()).toEqual(before);
      await action(modal,"1").click();
      await expect(action(modal,"Record result")).toBeDisabled();
      for(const [k,n] of [[-4,2],[0,1],[3,0]]) {
        await action(modal,"k = "+k).click();
        await action(modal,String(n)).click();
        await expect(modal.getByRole("status")).toContainText("Correct.");
        await action(modal,"Record result").click();
      }
      await page.keyboard.press("Escape");
      const graph=read.locator("#roots-graph");
      await expect(graph.locator("tbody tr")).toHaveCount(3);
      await expect(action(graph,"Expanded form")).toHaveAttribute("aria-pressed","true");
      await action(graph,"Reset model").click();
      await expect(graph.getByRole("slider")).toHaveValue("-4");
      await expect(graph.locator("table")).toHaveCount(0);
      await answer(read,"monic","-4, 3");
      await answer(read,"split","-3, 4");
      await answer(read,"factors","1/2, -2/3");
      await answer(read,"exact","-0.225, 2.225",/exact/);
      await answer(read,"exact","(2-sqrt(6))/2, (2+sqrt(6))/2");
      await answer(read,"touch","9");
      await answer(read,"width","6");
      await expect(read.locator('[data-correct="true"]')).toHaveCount(7);
      expect(media).toEqual([]);
      expect(errors).toEqual([]);
    });
  });
}

test("a slow script leaves the text readable and never takes an answer too early",async({page})=>{
  let resume!: () => void;
  const ready=new Promise<void>(resolve=>{resume=resolve;});
  await page.route("**/_next/static/**/*.js*",async route=>{
    await ready;
    await route.continue();
  });
  const read=page.locator("#area-lesson");
  const input=form(read,"sd").locator("input");
  try {
    await page.goto(area,{waitUntil:"commit"});
    await expect(read.locator(":scope > header h2")).toContainText("Normal areas",{timeout:6000});
    await expect(input).toBeDisabled({timeout:3000});
  } finally { resume(); }
  await expect(input).toBeEnabled({timeout:10000});
  await answer(read,"sd","5");
});

test("the on-demand clip plays from its chosen step and keeps its position across formats",async({page})=>{
  await page.goto(roots);
  const read=page.locator("#roots-lesson");
  await expect(read.locator("video")).toHaveCount(0);
  await action(read,"Watch the zero root example · 1:18").click();
  const video=page.locator("video");
  await expect.poll(()=>video.evaluate((e:HTMLVideoElement)=>e.currentTime),{timeout:7500}).toBeGreaterThan(.1);
  await expect.poll(()=>video.evaluate((e:HTMLVideoElement)=>e.textTracks[0]?.cues?.length)).toBe(21);
  await action(read,"Solve both factors · 0:41").click();
  await expect.poll(()=>video.evaluate((e:HTMLVideoElement)=>e.currentTime)).toBeGreaterThan(41);
  await expect.poll(()=>video.evaluate((e:HTMLVideoElement)=>{
    const canvas=document.createElement("canvas");
    const context=canvas.getContext("2d")!;
    context.drawImage(e,0,0,32,18);
    return context.getImageData(16,9,1,1).data[0];
  })).toBeGreaterThan(120);
  await video.evaluate((e:HTMLVideoElement)=>e.pause());
  const position=await video.evaluate((e:HTMLVideoElement)=>e.currentTime);
  expect(position).toBeLessThan(48);
  await action(read,"Present step 2").click();
  await expect.poll(()=>video.evaluate((e:HTMLVideoElement,t)=>Math.abs(e.currentTime-t),position)).toBeLessThan(1);
  await expect(video).toHaveJSProperty("paused",true);
  await expect.poll(()=>video.evaluate((e:HTMLVideoElement)=>e.videoWidth)).toBe(1088);
  await action(page.locator("dialog[open]"),"Close video").click();
  await expect(video).toHaveCount(0);
});

test("blocked media still leaves captions as text, steps and a different question",async({page})=>{
  await page.route("**/zero-root/lesson.mp4*",route=>route.abort());
  await page.goto(roots+"#present-roots-zero");
  const modal=page.locator("dialog[open]");
  await form(modal,"zero").locator("input").fill("0,-9");
  await action(modal,"Watch this step · 1:18").click();
  await expect(modal.getByRole("alert")).toContainText("Video unavailable",{timeout:7000});
  await expect(modal).toContainText("Both roots are valid");
  await action(modal,"Show all steps").click();
  await expect(modal.locator("ol li")).toHaveCount(4);
  await expect(form(modal,"zero").locator("input")).toHaveValue("0,-9");
  await action(form(modal,"zero"),"Check").click();
  await expect(form(modal,"zero").getByRole("status")).toContainText("Correct.");
});

for(const [key,path] of [["area",area],["roots",roots]]) {
  test(key+" has stable lesson links, responsive steps and its own A4 handout",async({page})=>{
    await page.emulateMedia({colorScheme:"dark"});
    await page.goto(path);
    const read=page.locator("#"+key+"-lesson");
    for(const btn of await read.getByRole("button",{name:"Show all steps"}).all())await btn.click();
    for(const width of [375,390,1280]){
      await page.setViewportSize({width,height:860});
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
      expect(await read.locator(":scope > section").evaluateAll(els=>els.every(e=>e.scrollWidth<=e.clientWidth+1))).toBe(true);
      await expect(read.locator(".katex-error")).toHaveCount(0);
    }
    const sheet=await read.getByRole("link",{name:/A4 summary/}).getAttribute("href");
    expect(sheet).toBe(path+"?view="+key+"-summary");
    await read.getByRole("link",{name:/Go to practice/}).click();
    await expect(page).toHaveURL(/#practice$/);
    await expect(page.locator("#practice [data-question-id]").first()).toBeVisible();
    await page.goto(sheet!);
    await expect(page.locator('article svg[role="img"]')).toHaveCount(key==="area"?2:1);
    await expect(page.locator("input,video,.katex-error")).toHaveCount(0);
    const pdf=(await page.pdf({format:"A4",preferCSSPageSize:true})).toString("latin1");
    expect([...pdf.matchAll(/\/Type\s*\/Page\b/g)]).toHaveLength(1);
    expect(pdf).toMatch(/\/MediaBox\s*\[0 0 59[3456]\.\d+ 84[0123]\.\d+\]/);
    await page.getByRole("link",{name:/Back to the lesson/}).click();
    await expect(read).toBeVisible();
    await expect(page).toHaveURL(new RegExp("#"+key+"-lesson$"));
  });
}

test("a pilot check cannot record a progress event or work on another lesson",async({request,baseURL})=>{
  expect(new URL(baseURL!).hostname).toBe("127.0.0.1");
  const check="/api/learning/study-check",headers={Origin:baseURL!};
  const data={lessonId:roots.split("/").at(-1),id:"roots-pilot-zero",answer:"0,-9"};
  const response=await request.post(check,{headers,data});
  expect(await response.json()).toEqual({correct:true,feedback:expect.any(String)});
  const event={key:"18ff0318-c7a3-4990-adde-da6a5a88c1a6",helpUsed:false};
  expect((await request.post(check,{headers,data:{...data,event}})).status()).toBe(400);
  expect((await request.post(check,{headers,data:{...data,lessonId:area.split("/").at(-1)}})).status()).toBe(404);
});
