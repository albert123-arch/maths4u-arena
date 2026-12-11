import { expect, test } from "@playwright/test";
import { checkNumberChapter } from "./igcse-number-chapter";

const prefix = "igcse-0580-percentages-";
const route = "/courses/maths4u-0580/topics/"+prefix;
const predictions: Record<string,string> = {
  "percentage-bar":"84", reference:"A", change:"210", interest:"262.48", reverse:"200", repeated:"-4%",
};

checkNumberChapter({
  prefix, topics: {
    amounts:["percentage-bar"], "increase-decrease":["change","interest"], "change-and-points":["reference"],
    reverse:["reverse"], successive:["repeated"],
  },
  labAttribute:"data-percentages-lab", explorerKind:"percentagesLab",
  classroomTopic:"amounts", examTopic:"increase-decrease", examQuestion:"ig0580-new-ch13-v1-096",
  exercise:async (lab,name)=>{
    const status = lab.locator('p[role="status"]');
    const input = lab.getByLabel("Your prediction");
    await expect(status).toHaveCount(0);
    if (name==="reference") await input.selectOption(predictions[name]);
    else await input.fill(predictions[name]);
    await lab.getByRole("button",{name:"Check prediction"}).click();
    await expect(status).toContainText("Correct.");
    if (name==="percentage-bar") {
      await lab.getByRole("slider",{name:"Percentage",exact:true}).press("End");
      await expect(input).toHaveValue("");
      await input.fill("360");
      await lab.getByRole("button",{name:"Check prediction"}).click();
      await expect(status).toContainText("Correct.");
      await expect(lab.getByRole("img",{name:/360 \(150%\)/})).toBeVisible();
    }
  },
});

test("practice checks percentage notation and cent precision",async ({page})=>{
  for (const [topic,number,answer] of [["change-and-points","042","26.25%"],["increase-decrease","059","842.70"]] as const) {
    const id = "ig0580-new-ch13-v1-"+number;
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

test("paper selection keeps Extended teaching and both full calculator tests in the correct papers",async ({page})=>{
  for (const paper of [1,3]) {
    await page.goto(route+"reverse?paper="+paper);
    await expect(page).toHaveURL(new RegExp("change-and-points\\?paper="+paper));
    await expect(page.locator('[data-percentages-lab="reverse"]')).toHaveCount(0);
  }
  await page.goto(route+"successive?paper=2&exam=ig0580-new-ch13-v1-087");
  await expect(page.locator('[data-percentages-lab="repeated"]')).toHaveCount(1);
  await expect(page.locator('[data-question-id="ig0580-new-ch13-v1-087"]')).toHaveCount(0);
  await expect(page.locator('[data-chapter-test^="0580-percentages-test-"]')).toHaveCount(0);

  for (const [name,topic,paper] of [["A","change-and-points",3],["B","successive",4]] as const) {
    await page.goto(route+topic+"?paper="+paper+(paper===4 ? "&exam=ig0580-new-ch13-v1-087#challenge" : ""));
    const navigation = page.getByRole("navigation",{name:"Percentages paper practice"});
    await expect(navigation.getByRole("link",{name:"Paper "+paper})).toHaveAttribute("aria-current","page");
    if (paper===4) await expect(page.locator('[data-question-id="ig0580-new-ch13-v1-087"]')).toHaveCount(1);
    const id = "0580-percentages-test-"+name;
    const assessment = page.locator('[data-chapter-test="'+id+'"]');
    await expect(page.locator('section[id="'+id+'"]')).toContainText("Calculator permitted. Allow 40 minutes for 30 marks.");
    await expect(assessment.locator(":scope > details")).toHaveCount(10);
    await assessment.locator(":scope > details > summary").first().click();
    const solutions = assessment.getByText("Worked solution",{exact:true});
    await expect(solutions).toHaveCount(0);
    await assessment.getByRole("button",{name:"I’ve finished the test"}).click();
    await expect(solutions).toHaveCount(10);
    await expect(solutions.first()).toBeVisible();
  }
});
