import { expect, test } from "@playwright/test";
import { checkNumberChapter } from "./igcse-number-chapter";

const prefix = "igcse-0580-intro-algebra-";
const route = "/courses/maths4u-0580/topics/"+prefix;
const id = (number: string) => "ig0580-new-ch19-v1-"+number;
const predictions: Record<string,string> = {language:"3x+4",coefficient:"-3",substitution:"16","sign-square":"-16",formula:"40"};

checkNumberChapter({
  prefix,topics:{letters:["language","coefficient"],substitution:["substitution","sign-square"],formulae:["formula"]},
  labAttribute:"data-intro-algebra-lab",explorerKind:"introAlgebraLab",classroomTopic:"letters",examTopic:"formulae",examQuestion:id("097"),
  exercise:async (lab,name)=>{
    const status = lab.locator('p[role="status"]');
    const input = lab.getByLabel("Your prediction");
    const check = lab.getByRole("button",{name:"Check prediction"});
    await expect(status).toHaveCount(0);
    await input.fill(predictions[name]);
    await check.click();
    await expect(status).toContainText("Correct.");
    await expect(lab.getByRole("table")).toBeVisible();
    if (name==="language") {
      await lab.getByRole("combobox",{name:"Operation order"}).selectOption("add then multiply");
      await expect(input).toHaveValue("");
      await input.fill("3x+4");
      await check.click();
      await expect(status).toContainText("Try again.");
      await input.fill("3x+12");
      await check.click();
      await expect(status).toContainText("Correct.");
    }
    if (name==="sign-square") {
      await lab.getByRole("combobox",{name:"Expression"}).selectOption("(-x)²");
      await expect(input).toHaveValue("");
      await input.fill("16");
      await check.click();
      await expect(status).toContainText("Correct.");
    }
  },
});

test("practice accepts an equivalent grouped expression and restores the guest answer",async ({page})=>{
  await page.goto(route+"letters?item="+id("036")+"#practice");
  const practice = page.locator("#practice [data-question-viewer]");
  await expect(practice).toHaveAttribute("data-question-id",id("036"));
  const input = practice.getByRole("textbox");
  await input.fill("n/4-6");
  await practice.getByRole("button",{name:"Check answer"}).click();
  await expect(practice).toContainText("Look again");
  await input.fill("(n-6)/4");
  await practice.getByRole("button",{name:"Check answer"}).click();
  await expect(practice).toContainText("All final answers are correct");
  await page.reload();
  await expect(input).toHaveValue("(n-6)/4");
});

test("all four papers show both chapter tests and gate their worked solutions",async ({page})=>{
  for (const paper of [1,2,3,4]) {
    await page.goto(route+"formulae?paper="+paper);
    const nav = page.getByRole("navigation",{name:"Introduction to algebra paper practice"});
    await expect(nav.getByRole("link",{name:/Paper [1234]$/})).toHaveCount(4);
    await expect(nav.getByRole("link",{name:"Paper "+paper})).toHaveAttribute("aria-current","page");
    await expect(page.locator('[data-chapter-test^="0580-intro-algebra-test-"]')).toHaveCount(2);
    if (paper!==1 && paper!==4) continue;
    const name = paper===1 ? "A" : "B";
    const assessment = page.locator('[data-chapter-test="0580-intro-algebra-test-'+name+'"]');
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
