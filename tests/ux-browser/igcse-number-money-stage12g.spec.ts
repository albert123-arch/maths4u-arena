import { expect, test } from "@playwright/test";
import { checkNumberChapter } from "./igcse-number-chapter";

const prefix = "igcse-0580-money-";
const route = "/courses/maths4u-0580/topics/"+prefix;
const predictions: Record<string,string> = {receipt:"8.25",bill:"18.25",wages:"60.00",exchange:"144.00",trip:"180.00",pack:"B"};

checkNumberChapter({
  prefix,topics:{"totals-and-change":["receipt","bill","wages"],"exchange-rates":["exchange","trip","pack"]},
  labAttribute:"data-money-lab",explorerKind:"moneyLab",
  classroomTopic:"totals-and-change",examTopic:"exchange-rates",examQuestion:"ig0580-new-ch16-v1-099",
  exercise:async (lab,name)=>{
    const status = lab.locator('p[role="status"]');
    const input = lab.getByLabel("Your prediction");
    await expect(status).toHaveCount(0);
    if (name==="pack") await input.selectOption(predictions[name]);
    else await input.fill(predictions[name]);
    await lab.getByRole("button",{name:"Check prediction"}).click();
    await expect(status).toContainText("Correct.");
    if (name==="receipt") {
      await lab.getByRole("slider",{name:"Cash paid ($)",exact:true}).press("Home");
      await expect(input).toHaveValue("");
      await expect(lab).toContainText("extra amount needed");
      await input.fill("6.75");
      await lab.getByRole("button",{name:"Check prediction"}).click();
      await expect(status).toContainText("Correct.");
    }
    if (name==="exchange") {
      await lab.getByRole("combobox",{name:"Direction",exact:true}).selectOption("GBP to EUR");
      await expect(input).toHaveValue("");
      await input.fill("225.00");
      await lab.getByRole("button",{name:"Check prediction"}).click();
      await expect(status).toContainText("Correct.");
    }
  },
});

test("practice checks monetary precision and restores guest answers",async ({page})=>{
  for (const [topic,number,answer] of [["totals-and-change","035","9.40"],["exchange-rates","050","76.00"]] as const) {
    const id = "ig0580-new-ch16-v1-"+number;
    await page.goto(route+topic+"?item="+id+"#practice");
    const practice = page.locator("#practice [data-question-viewer]");
    await expect(practice).toHaveAttribute("data-question-id",id);
    const input = practice.getByRole("textbox");
    await input.fill(answer);
    await practice.getByRole("button",{name:"Check answer"}).click();
    await expect(practice).toContainText("All final answers are correct");
    await page.reload();
    await expect(input).toHaveValue(answer);
  }
});

test("paper selection keeps calculator-only items and chapter test solutions in their intended modes",async ({page})=>{
  for (const paper of [1,2,3,4]) {
    const calculator = paper>=3;
    await page.goto(route+"exchange-rates?paper="+paper+"&exam=ig0580-new-ch16-v1-099#challenge");
    await expect(page.getByRole("navigation",{name:"Money paper practice"}).getByRole("link",{name:"Paper "+paper}))
      .toHaveAttribute("aria-current","page");
    await expect(page.locator('[data-question-id="ig0580-new-ch16-v1-099"]')).toHaveCount(calculator ? 1 : 0);
    const id = "0580-money-test-"+(calculator ? "B" : "A");
    const assessment = page.locator('[data-chapter-test="'+id+'"]');
    await expect(page.locator('[data-chapter-test^="0580-money-test-"]')).toHaveCount(1);
    await expect(page.locator('section[id="'+id+'"]')).toContainText(calculator ? "Calculator permitted." : "Non-calculator.");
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

test("the simple and compound interest lessons keep their existing routes",async ({page})=>{
  for (const [topic,title] of [["simple-interest","Work with simple interest"],["compound-interest","Work with annual compound interest"]]) {
    expect((await page.goto(route+topic))?.status()).toBe(200);
    await expect(page.getByRole("heading",{level:1,name:title})).toBeVisible();
    await expect(page.locator("[data-money-lab]")).toHaveCount(0);
  }
});
