import { expect, test } from "@playwright/test";
import { checkNumberChapter } from "./igcse-number-chapter";

const prefix = "igcse-0580-exponential-growth-decay-";
const route = "/courses/maths4u-0580/topics/"+prefix;
const id = (number: string) => "ig0580-new-ch17-v1-"+number;
const predictions: Record<string,string> = {multiplier:"432.00","linear-exp":"54.72",doubling:"800",decay:"820.31",reverse:"400",threshold:"2"};

checkNumberChapter({
  prefix,topics:{growth:["multiplier","linear-exp","doubling"],decay:["decay"],"recover-model":["reverse"],thresholds:["threshold"]},
  labAttribute:"data-growth-decay-lab",explorerKind:"growthDecayLab",
  classroomTopic:"growth",examTopic:"thresholds",examQuestion:id("100"),
  exercise:async (lab,name)=>{
    const status = lab.locator('p[role="status"]');
    const input = lab.getByLabel("Your prediction");
    const check = lab.getByRole("button",{name:"Check prediction"});
    await expect(status).toHaveCount(0);
    await input.fill(predictions[name]);
    await check.click();
    await expect(status).toContainText("Correct.");
    if (name==="reverse") await expect(lab.getByRole("table")).toContainText("691.2");
    else await expect(lab.getByRole("img")).toBeVisible();
    if (name==="threshold") {
      await lab.getByRole("slider",{name:"Target as % of initial"}).press("Home");
      await lab.getByRole("slider",{name:"Target as % of initial"}).press("ArrowRight");
      await lab.getByRole("slider",{name:"Target as % of initial"}).press("ArrowRight");
      await lab.getByRole("slider",{name:"Target as % of initial"}).press("ArrowRight");
      await lab.getByRole("slider",{name:"Rate (%)",exact:true}).press("Home");
      await lab.getByRole("slider",{name:"Rate (%)",exact:true}).press("ArrowRight");
      await expect(input).toHaveValue("");
      await input.fill("1");
      await check.click();
      await expect(status).toContainText("Try again.");
      await lab.getByRole("combobox",{name:"Threshold",exact:true}).selectOption("inclusive");
      await expect(input).toHaveValue("");
      await input.fill("1");
      await check.click();
      await expect(status).toContainText("Period 1 gives 80 and qualifies.");
    }
  },
});

test("percentage answers survive a guest reload",async ({page})=>{
  await page.goto(route+"recover-model?item="+id("059")+"#practice");
  const practice = page.locator("#practice [data-question-viewer]");
  await expect(practice).toHaveAttribute("data-question-id",id("059"));
  const input = practice.getByRole("textbox");
  await input.fill("20");
  await practice.getByRole("button",{name:"Check answer"}).click();
  await expect(practice).toContainText("All final answers are correct");
  await page.reload();
  await expect(input).toHaveValue("20");
});

test("Extended paper routes redirect Core requests and gate the chapter tests",async ({page})=>{
  for (const paper of [2,4]) {
    await page.goto(route+"growth?paper="+(paper-1));
    await expect(page).toHaveURL(new RegExp("[?&]paper="+paper+"(?:[&#]|$)"));
    await page.goto(route+"growth?paper="+paper+"&exam="+id("097")+"#challenge");
    const nav = page.getByRole("navigation",{name:"Exponential growth and decay paper practice"});
    await expect(nav.getByRole("link",{name:/Paper [1234]$/})).toHaveCount(2);
    await expect(nav.getByRole("link",{name:"Paper "+paper})).toHaveAttribute("aria-current","page");
    await expect(page.locator('#challenge [data-question-id="'+id("097")+'"]')).toHaveCount(paper===4 ? 1 : 0);
    const testId = "0580-growth-decay-test-"+(paper===4 ? "B" : "A");
    await page.goto(route+"thresholds?paper="+paper+"#"+testId);
    const assessment = page.locator('[data-chapter-test="'+testId+'"]');
    await expect(page.locator('[data-chapter-test^="0580-growth-decay-test-"]')).toHaveCount(1);
    const items = assessment.locator(":scope > details");
    await expect(items).toHaveCount(10);
    await items.first().locator(":scope > summary").click();
    const solutions = assessment.getByText("Worked solution",{exact:true});
    await expect(solutions).toHaveCount(0);
    await assessment.getByRole("button",{name:"I’ve finished the test"}).click();
    await expect(solutions).toHaveCount(10);
    await expect(solutions.first()).toBeVisible();
  }
});
