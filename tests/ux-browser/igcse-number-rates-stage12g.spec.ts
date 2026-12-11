import { expect, test } from "@playwright/test";
import { checkNumberChapter } from "./igcse-number-chapter";

const prefix = "igcse-0580-rates-";
const route = "/courses/maths4u-0580/topics/"+prefix;
const predictions: Record<string,string> = {
  "unit-rate":"72", currency:"125", flow:"47", fuel:"B", compound:"8", density:"5",
  speed:"60", units:"72", journey:"40", avg:"32", method:"Convert time to minutes",
};

checkNumberChapter({
  prefix, topics: {
    "pay-exchange":["unit-rate","currency"], "flow-fuel":["flow","fuel"], "compound-measures":["compound","density"],
    "speed-units":["speed","units"], "average-journeys":["journey","avg","method"],
  },
  labAttribute:"data-rates-lab", explorerKind:"ratesLab",
  classroomTopic:"pay-exchange", examTopic:"average-journeys", examQuestion:"ig0580-new-ch12-v1-083",
  exercise:async (lab,name)=>{
    const status = lab.locator('p[role="status"]');
    await expect(status).toHaveCount(0);
    const input = lab.getByLabel("Your prediction");
    if (name==="fuel" || name==="method") await input.selectOption(predictions[name]);
    else await input.fill(predictions[name]);
    await lab.getByRole("button",{name:"Check prediction"}).click();
    await expect(status).toContainText("Correct.");
    if (name==="journey") {
      await expect(lab.getByRole("img",{name:/15 minutes stopped/})).toBeVisible();
      await lab.getByRole("slider",{name:"Stop time (min)"}).press("Home");
      await expect(input).toHaveValue("");
      await expect(status).toHaveCount(0);
      await input.fill("48");
      await lab.getByRole("button",{name:"Check prediction"}).click();
      await expect(status).toContainText("Correct.");
      await expect(lab.getByRole("img",{name:/0 minutes stopped/})).toBeVisible();
    }
    if (name==="speed") {
      await expect(lab.getByRole("slider",{name:"Speed (km/h)"})).toHaveCount(0);
      await lab.getByLabel("Unknown").selectOption("t");
      await expect(lab.getByRole("slider",{name:"Time (min)"})).toHaveCount(0);
      await input.fill("45");
      await lab.getByRole("button",{name:"Check prediction"}).click();
      await expect(status).toContainText("Correct.");
    }
  },
});

test("practice accepts an exact fuel quantity and restores the guest's answer",async ({page})=>{
  const id = "ig0580-new-ch12-v1-076";
  await page.goto(route+"flow-fuel?item="+id+"#practice");
  const practice = page.locator("#practice [data-question-viewer]");
  await expect(practice).toHaveAttribute("data-question-id",id);
  const input = practice.getByRole("textbox");
  await input.fill("176/5");
  await practice.getByRole("button",{name:"Check answer"}).click();
  await expect(practice).toContainText("All final answers are correct");
  await page.reload();
  await expect(input).toHaveValue("176/5");
});

test("paper selection keeps the calculator task and both chapter tests in their correct mode",async ({page})=>{
  for (const paper of [1,2,3,4]) {
    const calculator = paper>=3;
    await page.goto(route+"average-journeys?paper="+paper+"&exam=ig0580-new-ch12-v1-091#challenge");
    const nav = page.getByRole("navigation",{name:"Rates paper practice"});
    await expect(nav.getByRole("link",{name:"Paper "+paper})).toHaveAttribute("aria-current","page");
    await expect(page.locator('[data-question-id="ig0580-new-ch12-v1-091"]')).toHaveCount(calculator ? 1 : 0);
    const id = "0580-rates-test-"+(calculator ? "B" : "A");
    const assessment = page.locator('[data-chapter-test="'+id+'"]');
    await expect(page.locator('[data-chapter-test^="0580-rates-test-"]')).toHaveCount(1);
    await expect(page.locator('section[id="'+id+'"]')).toContainText(calculator ? "Calculator allowed." : "Non-calculator.");
    await expect(page.locator('section[id="'+id+'"]')).toContainText("Allow 40 minutes for 30 marks");
    await expect(assessment.locator(":scope > details")).toHaveCount(10);
    await assessment.locator(":scope > details > summary").first().click();
    await expect(assessment.getByText("Worked solution",{exact:true})).toHaveCount(0);
    await assessment.getByRole("button",{name:"I’ve finished the test"}).click();
    const solutions = assessment.getByText("Worked solution",{exact:true});
    await expect(solutions).toHaveCount(10);
    await expect(solutions.first()).toBeVisible();
  }
});
