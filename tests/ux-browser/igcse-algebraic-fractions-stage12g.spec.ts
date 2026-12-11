import { expect, test } from "@playwright/test";
import { checkNumberChapter } from "./igcse-number-chapter";

const prefix = "igcse-0580-af-";
const route = "/courses/maths4u-0580/topics/"+prefix;
const id = (number:string) => "ig0580-new-ch21-v1-"+number;
const predictions: Record<string,string> = {cancel:"5/7",domain:"3","multiply-divide":"8/5",align:"3x/2",subtract:"13/6",
  quadratic:"(x-3)/(x-5)","variable-lcd":"(3x+14)/((x-2)(x+3))"};

checkNumberChapter({
  prefix,topics:{"numerical-denominators":["align","subtract"],"multiply-and-divide":["multiply-divide"],
    "algebraic-denominators":["variable-lcd"],"factorise-and-restrict":["cancel","domain","quadratic"]},
  labAttribute:"data-algebraic-fractions-lab",explorerKind:"algebraicFractionsLab",classroomTopic:"factorise-and-restrict",
  examTopic:"factorise-and-restrict",examQuestion:id("099"),
  exercise:async(lab,name)=>{
    const status = lab.locator('p[role="status"]');
    const input = lab.getByLabel("Your prediction");
    const check = lab.getByRole("button",{name:"Check prediction"});
    await expect(status).toHaveCount(0);
    await input.fill(predictions[name]);
    await check.click();
    await expect(status).toContainText("Correct.");
    await expect(lab.getByRole("table")).toBeVisible();
    if (["cancel","domain","multiply-divide","quadratic","variable-lcd"].includes(name)) {
      await expect(lab.getByRole("rowheader",{name:"Original restrictions"})).toBeVisible();
    }
    if (name==="multiply-divide") {
      await lab.getByRole("combobox",{name:"Operation",exact:true}).selectOption("multiply");
      await expect(input).toHaveValue("");
      await input.fill("9x²/10");
      await check.click();
      await expect(status).toContainText("Correct.");
      await expect(lab.getByRole("rowheader",{name:"Original restrictions"})).toHaveCount(0);
    }
  },
});

test("practice rejects a common factor left in the fraction and restores the reduced answer",async({page})=>{
  await page.goto(route+"factorise-and-restrict?paper=2&item="+id("067")+"#practice");
  const practice = page.locator("#practice [data-question-viewer]");
  await expect(practice).toHaveAttribute("data-question-id",id("067"));
  const input = practice.getByRole("textbox");
  await input.fill("x(x+7)/(x(x+3))");
  await practice.getByRole("button",{name:"Check answer"}).click();
  await expect(practice).toContainText("Look again");
  await input.fill("(x+7)/(x+3)");
  await practice.getByRole("button",{name:"Check answer"}).click();
  await expect(practice).toContainText("All final answers are correct");
  await page.reload();
  await expect(input).toHaveValue("(x+7)/(x+3)");
});

test("both Extended papers show the two chapter tests and gate worked solutions",async({page})=>{
  for (const paper of [2,4]) {
    await page.goto(route+"factorise-and-restrict?paper="+(paper-1));
    await expect(page).toHaveURL(new RegExp("[?&]paper="+paper+"(?:[&#]|$)"));
    const nav = page.getByRole("navigation",{name:"Algebraic fractions paper practice"});
    await expect(nav.getByRole("link",{name:/Paper [1234]$/})).toHaveCount(2);
    await expect(nav.getByRole("link",{name:"Paper "+paper})).toHaveAttribute("aria-current","page");
    await expect(page.locator('[data-chapter-test^="0580-algebraic-fractions-test-"]')).toHaveCount(2);
    const name = paper===2 ? "A" : "B";
    const assessment = page.locator('[data-chapter-test="0580-algebraic-fractions-test-'+name+'"]');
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
