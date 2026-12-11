import { expect, test } from "@playwright/test";
import { checkNumberChapter } from "./igcse-number-chapter";

const prefix = "igcse-0580-time-";
const route = "/courses/maths4u-0580/topics/"+prefix;
const predictions: Record<string,string> = {
  units:"12438", clock:"15:35", twelve:"0015", timeline:"01:20", timetable:"0840", zones:"Tuesday 06:30",
};

checkNumberChapter({
  prefix, topics: {units:["units"],clocks:["clock","twelve"],elapsed:["timeline"],timetables:["timetable","zones"]},
  labAttribute:"data-time-lab", explorerKind:"timeLab",
  classroomTopic:"clocks", examTopic:"timetables", examQuestion:"ig0580-new-ch15-v1-081",
  exercise:async (lab,name)=>{
    const status = lab.locator('p[role="status"]');
    const input = lab.getByLabel("Your prediction");
    await expect(status).toHaveCount(0);
    await input.fill(predictions[name]);
    await lab.getByRole("button",{name:"Check prediction"}).click();
    await expect(status).toContainText("Correct.");
    if (name==="clock") {
      await expect(lab.getByRole("img",{name:/Analogue clock/})).toBeVisible();
      const picture = lab.page().locator('#notes img[src$="/time/clock-explorer.svg"]');
      await picture.scrollIntoViewIfNeeded();
      await expect.poll(()=>picture.evaluate((img:HTMLImageElement)=>img.naturalWidth)).toBeGreaterThan(0);
    }
    if (name==="timeline") {
      await lab.getByRole("slider",{name:"Duration (min)",exact:true}).press("Home");
      await expect(input).toHaveValue("");
      await input.fill("2240");
      await lab.getByRole("button",{name:"Check prediction"}).click();
      await expect(status).toContainText("Correct.");
      await expect(status).toContainText("same day");
    }
    if (name==="timetable") await expect(lab.getByRole("table")).toContainText("08:40");
  },
});

test("clock entry accepts 24-hour notation and 12-hour a.m./p.m. answers",async ({page})=>{
  for (const [number,answer] of [["053","0425"],["050","9:05 pm"]] as const) {
    const id = "ig0580-new-ch15-v1-"+number;
    await page.goto(route+"clocks?item="+id+"#practice");
    const practice = page.locator("#practice [data-question-viewer]");
    await expect(practice).toHaveAttribute("data-question-id",id);
    if (number==="053") {
      const image = practice.getByRole("img",{name:/Analogue clock/});
      await expect(image).toBeVisible();
      await expect.poll(()=>image.evaluate((img:HTMLImageElement)=>img.naturalWidth)).toBeGreaterThan(0);
    }
    const input = practice.getByRole("textbox");
    await input.fill(answer);
    await practice.getByRole("button",{name:"Check answer"}).click();
    await expect(practice).toContainText("All final answers are correct");
    await page.reload();
    await expect(input).toHaveValue(answer);
  }
});

test("both paper modes preserve the clock and timetable in the gated assessments",async ({page})=>{
  for (const paper of [1,2,3,4]) {
    const calculator = paper>=3;
    await page.goto(route+"timetables?paper="+paper);
    const navigation = page.getByRole("navigation",{name:"Time paper practice"});
    await expect(navigation.getByRole("link",{name:"Paper "+paper})).toHaveAttribute("aria-current","page");
    const id = "0580-time-test-"+(calculator ? "B" : "A");
    await expect(page.locator('[data-chapter-test^="0580-time-test-"]')).toHaveCount(1);
    const assessment = page.locator('[data-chapter-test="'+id+'"]');
    await expect(page.locator('section[id="'+id+'"]')).toContainText(calculator ? "Calculator permitted." : "Non-calculator.");
    const items = assessment.locator(":scope > details");
    await expect(items).toHaveCount(10);
    await items.nth(2).locator(":scope > summary").click();
    const image = items.nth(2).getByRole("img",{name:/Analogue clock/});
    await expect(image).toBeVisible();
    await expect.poll(()=>image.evaluate((img:HTMLImageElement)=>img.naturalWidth)).toBeGreaterThan(0);
    await items.nth(4).locator(":scope > summary").click();
    await expect(items.nth(4).getByRole("table")).toBeVisible();
    const solutions = assessment.getByText("Worked solution",{exact:true});
    await expect(solutions).toHaveCount(0);
    await assessment.getByRole("button",{name:"I’ve finished the test"}).click();
    await expect(solutions).toHaveCount(10);
    await expect(solutions.nth(2)).toBeVisible();
  }
});
