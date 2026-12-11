import { expect, test } from "@playwright/test";
import { checkNumberChapter } from "./igcse-number-chapter";

const prefix = "igcse-0580-ratio-";
const route = "/courses/maths4u-0580/topics/"+prefix;
const predictions: Record<string,string> = {
  strip: "3/8", equivalent: "35", share: "16; 24; 32", difference: "18; 42", recipe: "315",
  linked: "12:20:35", mixture: "1:1", map: "2", value: "B", method: "Divide by the sum of parts",
};

checkNumberChapter({
  prefix, topics: { simplifying: ["strip","equivalent"], sharing: ["share","difference"],
    scale: ["recipe","linked","mixture","map"], "best-value": ["value","method"] },
  labAttribute: "data-ratio-lab", explorerKind: "ratioLab",
  classroomTopic: "simplifying", examTopic: "scale", examQuestion: "ig0580-new-ch11-v1-080",
  exercise: async (lab,name) => {
    const status = lab.locator('p[role="status"]');
    await expect(status).toHaveCount(0);
    const input = lab.getByLabel("Your prediction");
    if (name==="value" || name==="method") await input.selectOption(predictions[name]);
    else await input.fill(predictions[name]);
    await lab.getByRole("button",{name:"Check prediction"}).click();
    await expect(status).toContainText("Correct.");
    if (name==="map") {
      await expect(lab.getByRole("img",{name:/represents 2 kilometres/})).toBeVisible();
      const distance = lab.getByRole("slider",{name:/Map distance/});
      await distance.press("ArrowRight");
      await expect(input).toHaveValue("");
      await expect(status).toHaveCount(0);
      await input.fill("9/4");
      await lab.getByRole("button",{name:"Check prediction"}).click();
      await expect(status).toContainText("Correct.");
      await expect(lab.getByRole("img",{name:/represents 2.25 kilometres/})).toBeVisible();
    }
  },
});

test("practice accepts a simplest ratio and restores the guest answer",async ({page})=>{
  const id = "ig0580-new-ch11-v1-057";
  await page.goto(route+"simplifying?item="+id+"#practice");
  const practice = page.locator("#practice [data-question-viewer]");
  await expect(practice).toHaveAttribute("data-question-id",id);
  const input = practice.getByRole("textbox");
  await input.fill("140:18");
  await practice.getByRole("button",{name:"Check answer"}).click();
  await expect(practice).not.toContainText("All final answers are correct");
  await input.fill("70:9");
  await practice.getByRole("button",{name:"Check answer"}).click();
  await expect(practice).toContainText("All final answers are correct");
  await page.reload();
  await expect(input).toHaveValue("70:9");
});

test("calculator-only tasks and gated test solutions follow paper selection",async ({page})=>{
  for (const paper of [1,2,3,4]) {
    const calculator = paper>=3;
    await page.goto(route+"best-value?paper="+paper+"&exam=ig0580-new-ch11-v1-042#challenge");
    await expect(page.getByRole("navigation",{name:"Ratio and proportion paper practice"}).getByRole("link",{name:"Paper "+paper}))
      .toHaveAttribute("aria-current","page");
    await expect(page.locator('[data-question-id="ig0580-new-ch11-v1-042"]')).toHaveCount(calculator ? 1 : 0);
    await expect(page.locator('[data-chapter-test="0580-ratio-test-B"]')).toHaveCount(calculator ? 1 : 0);
  }
  for (const [name,topic,paper,text] of [["A","sharing",1,"Non-calculator."],["B","best-value",4,"Calculator allowed."]] as const) {
    await page.goto(route+topic+"?paper="+paper);
    const id = "0580-ratio-test-"+name;
    const test = page.locator('[data-chapter-test="'+id+'"]');
    await expect(page.locator('section[id="'+id+'"]')).toContainText(text);
    await expect(page.locator('section[id="'+id+'"]')).toContainText("Allow 40 minutes for 30 marks");
    await expect(test.locator(":scope > details")).toHaveCount(10);
    await test.locator(":scope > details > summary").first().click();
    await expect(test.getByText("Worked solution",{exact:true})).toHaveCount(0);
    await test.getByRole("button",{name:"I’ve finished the test"}).click();
    await expect(test.getByText("Worked solution",{exact:true}).first()).toBeVisible();
  }
});
