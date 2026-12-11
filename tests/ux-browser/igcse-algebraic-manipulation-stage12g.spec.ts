import { expect, test } from "@playwright/test";
import { checkNumberChapter } from "./igcse-number-chapter";

const prefix = "igcse-0580-manipulation-";
const route = "/courses/maths4u-0580/topics/"+prefix;
const id = (number:string) => "ig0580-new-ch20-v1-"+number;
const predictions: Record<string,string> = {like:"2x+3y",distribute:"-12x+6",double:"6x^2-x-12",hcf:"6x(5x-7)",
  diffsquare:"(4x-3y)(4x+3y)",group:"(3x+2y)(z+5)",ac:"(2x+3)(x-4)",three:"x^3+3x^2-10x-24",
  "square-area":"(x+3)^2-4",vertex:"2(x-2)^2-3"};

checkNumberChapter({
  prefix,topics:{"collect-like-terms":["like"],"single-brackets":["distribute"],"double-brackets":["double"],"common-factors":["hcf"],
    "grouping-identities":["diffsquare","group"],"quadratic-cubic-factors":["ac"],"extended-products":["three"],"complete-square":["square-area","vertex"]},
  labAttribute:"data-manipulation-lab",explorerKind:"manipulationLab",classroomTopic:"complete-square",examTopic:"complete-square",examQuestion:id("100"),
  exercise:async(lab,name)=>{
    const status = lab.locator('p[role="status"]');
    const input = lab.getByLabel("Your prediction");
    const check = lab.getByRole("button",{name:"Check prediction"});
    await expect(status).toHaveCount(0);
    if (name==="distribute" || name==="vertex") {
      await input.fill(name==="distribute" ? "-3(4x-2)" : "2x²-8x+5");
      await check.click();
      await expect(status).toContainText("Try again.");
    }
    await input.fill(predictions[name]);
    await check.click();
    await expect(status).toContainText("Correct.");
    await expect(lab.getByRole("table").last()).toBeVisible();
    if (name==="hcf") {
      await lab.getByRole("combobox",{name:"Sign",exact:true}).selectOption("+");
      await expect(input).toHaveValue("");
      await input.fill("6x(5x+7)");
      await check.click();
      await expect(status).toContainText("Correct.");
    }
  },
});

test("four-variable practice checks full factorisation and restores the guest answer",async({page})=>{
  await page.goto(route+"grouping-identities?paper=2&item="+id("061")+"#practice");
  const practice = page.locator("#practice [data-question-viewer]");
  await expect(practice).toHaveAttribute("data-question-id",id("061"));
  const input = practice.getByRole("textbox");
  await input.fill("3a(x+y)+2b(x+y)");
  await practice.getByRole("button",{name:"Check answer"}).click();
  await expect(practice).toContainText("Look again");
  await input.fill("(x+y)(3a+2b)");
  await practice.getByRole("button",{name:"Check answer"}).click();
  await expect(practice).toContainText("All final answers are correct");
  await page.reload();
  await expect(input).toHaveValue("(x+y)(3a+2b)");
});

test("Core paper links lead to Core practice and Extended unlocks the second chapter test",async({page})=>{
  for (const paper of [1,2,3,4]) {
    const extended = paper===2 || paper===4;
    await page.goto(route+"complete-square?paper="+paper);
    await expect(page).toHaveURL(new RegExp((extended ? "complete-square" : "common-factors")+"\\?paper="+paper+"(?:#|$)"));
    await page.goto(route+"common-factors?paper="+paper);
    const nav = page.getByRole("navigation",{name:"Algebraic manipulation paper practice"});
    await expect(nav.getByRole("link",{name:/Paper [1234]$/})).toHaveCount(4);
    await expect(nav.getByRole("link",{name:"Paper "+paper})).toHaveAttribute("aria-current","page");
    await expect(page.locator('[data-chapter-test^="0580-manipulation-test-"]')).toHaveCount(extended ? 2 : 1);
    if (paper!==1 && paper!==4) continue;
    const name = extended ? "B" : "A";
    const assessment = page.locator('[data-chapter-test="0580-manipulation-test-'+name+'"]');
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
