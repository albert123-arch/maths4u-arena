import { expect, test } from "@playwright/test";
import { checkNumberChapter } from "./igcse-number-chapter";

const prefix = "igcse-0580-indices-ii-";
const route = "/courses/maths4u-0580/topics/"+prefix;
const id = (number:string) => "ig0580-new-ch22-v1-"+number;
const predictions: Record<string,string> = {
  "idx-stair":"1/9","idx-cancel":"2x^6","idx-power":"27x⁶",
  "idx-root":"1/9","idx-common":"-2","idx-affine":"2",
};

checkNumberChapter({
  prefix, topics:{"zero-negative-powers":["idx-stair","idx-power"],"products-quotients":["idx-cancel"],
    "algebraic-fractional":["idx-root"],"direct-index-equations":["idx-common"],"common-base-equations":["idx-affine"]},
  labAttribute:"data-indices-ii-lab",explorerKind:"indicesIILab",classroomTopic:"common-base-equations",
  examTopic:"common-base-equations",examQuestion:id("081"),
  exercise:async(lab,name)=>{
    const result = lab.locator('p[role="status"]');
    const input = lab.getByLabel("Your prediction");
    await expect(result).toHaveCount(0);
    await input.fill("0/0");
    await input.press("Enter");
    await expect(result).toContainText("Try again.");
    await input.fill(predictions[name]);
    await lab.getByRole("button",{name:"Check prediction"}).click();
    await expect(result).toContainText("Correct.");
    await expect(lab.getByRole("table")).toBeVisible();
    if (name==="idx-stair") {
      await lab.getByRole("slider",{name:"Index",exact:true}).press("ArrowRight");
      await expect(input).toHaveValue("");
      await input.fill("1/3");
      await input.press("Enter");
      await expect(result).toContainText("Correct.");
    }
    if (name==="idx-cancel") {
      await lab.getByRole("combobox",{name:"Operation",exact:true}).selectOption("multiply");
      await expect(input).toHaveValue("");
      await input.fill("18x²");
      await input.press("Enter");
      await expect(result).toContainText("Correct.");
    }
  },
});

test("practice grades fractional indices exactly and restores a guest answer",async({page})=>{
  await page.goto(route+"algebraic-fractional?paper=2&item="+id("038")+"#practice");
  const practice = page.locator("#practice [data-question-viewer]");
  await expect(practice).toHaveAttribute("data-question-id",id("038"));
  const input = practice.getByRole("textbox");
  await input.fill("12/x^1.49");
  await practice.getByRole("button",{name:"Check answer"}).click();
  await expect(practice).toContainText("Give one monomial or an equivalent fraction");
  await input.fill("12/sqrt(x^3)");
  await practice.getByRole("button",{name:"Check answer"}).click();
  await expect(practice).toContainText("All final answers are correct");
  await page.reload();
  await expect(input).toHaveValue("12/sqrt(x^3)");
});

test("each paper shows its applicable assessments and Core falls back from Extended lessons",async({page})=>{
  for (const paper of [1,2,3,4]) {
    await page.goto(route+(paper%2 ? "common-base-equations" : "direct-index-equations")+"?paper="+paper);
    await expect(page).toHaveURL(new RegExp("direct-index-equations\\?paper="+paper+"(?:[&#]|$)"));
    const nav = page.getByRole("navigation",{name:"Indices II paper practice"});
    await expect(nav.getByRole("link",{name:"Paper "+paper})).toHaveAttribute("aria-current","page");
    await expect(page.locator('[data-chapter-test^="0580-indices-ii-test-"]')).toHaveCount(paper%2 ? 1 : 2);
    const assessment = page.locator('[data-chapter-test="0580-indices-ii-test-'+(paper%2 ? "A" : "B")+'"]');
    const items = assessment.locator(":scope > details");
    await expect(items).toHaveCount(10);
    await items.first().locator(":scope > summary").click();
    const solutions = assessment.getByText("Worked solution",{exact:true});
    await expect(solutions).toHaveCount(0);
    await assessment.getByRole("button",{name:"I’ve finished the test"}).click();
    await expect(solutions).toHaveCount(10);
    await expect(solutions.first()).toBeVisible();
  }
  await page.goto(route+"algebraic-fractional?paper=1");
  await expect(page).toHaveURL(/zero-negative-powers\?paper=1/);
  await expect(page.locator('[data-indices-ii-lab="idx-root"]')).toHaveCount(0);
});
