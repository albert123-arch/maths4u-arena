import { expect, test } from "@playwright/test";
import { checkNumberChapter } from "./igcse-number-chapter";

const prefix = "igcse-0580-surds-";
const route = "/courses/maths4u-0580/topics/"+prefix;
const id = (number: string) => "ig0580-new-ch18-v1-"+number;
const predictions: Record<string,string> = {extract:"6√5",collect:"2sqrt(3)",product:"12sqrt(15)",grid:"6-2√3",conjugate:"-3",rationalise:"7sqrt(5)/10",conjfrac:"(20+5√3)/13"};

checkNumberChapter({
  prefix,topics:{"exact-roots":["extract"],"surds-operations":["collect","product"],"surds-brackets":["grid","conjugate"],
    "single-denominators":["rationalise"],conjugates:["conjfrac"]},
  labAttribute:"data-surds-lab",explorerKind:"surdsLab",classroomTopic:"surds-brackets",examTopic:"conjugates",examQuestion:id("100"),
  exercise:async (lab,name)=>{
    const status = lab.locator('p[role="status"]');
    const input = lab.getByLabel("Your prediction");
    const check = lab.getByRole("button",{name:"Check prediction"});
    await expect(status).toHaveCount(0);
    if (name==="extract" || name==="rationalise") {
      await input.fill(name==="extract" ? "sqrt(180)" : "7/(2sqrt(5))");
      await check.click();
      await expect(status).toContainText("Try again.");
    }
    await input.fill(predictions[name]);
    await check.click();
    await expect(status).toContainText("Correct.");
    await expect(lab.getByRole("table")).toBeVisible();
    if (name==="extract") {
      await lab.getByRole("slider",{name:"Square factor root"}).press("Home");
      await expect(input).toHaveValue("");
      await input.fill("2√5");
      await check.click();
      await expect(status).toContainText("Correct.");
    }
  },
});

test("practice rejects an irrational denominator and restores the corrected guest answer",async ({page})=>{
  await page.goto(route+"single-denominators?item="+id("053")+"#practice");
  const practice = page.locator("#practice [data-question-viewer]");
  await expect(practice).toHaveAttribute("data-question-id",id("053"));
  const input = practice.getByRole("textbox");
  await input.fill("13/(2sqrt(3))");
  await practice.getByRole("button",{name:"Check answer"}).click();
  await expect(practice).toContainText("Look again");
  await input.fill("13sqrt(3)/6");
  await practice.getByRole("button",{name:"Check answer"}).click();
  await expect(practice).toContainText("All final answers are correct");
  await page.reload();
  await expect(input).toHaveValue("13sqrt(3)/6");
});

test("both Extended papers show both tests and unlock their solutions separately",async ({page})=>{
  for (const paper of [2,4]) {
    await page.goto(route+"conjugates?paper="+(paper-1));
    await expect(page).toHaveURL(new RegExp("[?&]paper="+paper+"(?:[&#]|$)"));
    const nav = page.getByRole("navigation",{name:"Surds paper practice"});
    await expect(nav.getByRole("link",{name:/Paper [1234]$/})).toHaveCount(2);
    await expect(nav.getByRole("link",{name:"Paper "+paper})).toHaveAttribute("aria-current","page");
    const assessments = page.locator('[data-chapter-test^="0580-surds-test-"]');
    await expect(assessments).toHaveCount(2);
    for (const name of ["A","B"]) {
      const assessment = page.locator('[data-chapter-test="0580-surds-test-'+name+'"]');
      const items = assessment.locator(":scope > details");
      await expect(items).toHaveCount(10);
      await items.first().locator(":scope > summary").click();
      const solutions = assessment.getByText("Worked solution",{exact:true});
      await expect(solutions).toHaveCount(0);
      await assessment.getByRole("button",{name:"I’ve finished the test"}).click();
      await expect(solutions).toHaveCount(10);
      await expect(solutions.first()).toBeVisible();
    }
  }
});
