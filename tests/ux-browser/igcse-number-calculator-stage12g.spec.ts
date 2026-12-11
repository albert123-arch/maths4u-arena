import { expect, test } from "@playwright/test";
import { checkNumberChapter } from "./igcse-number-chapter";

const prefix = "igcse-0580-calc-";
const route = "/courses/maths4u-0580/topics/"+prefix;
const predictions: Record<string,string> = {
  grouping:"3", signroot:"9", exp:"0.000047", precision:"104.62", decimalhours:"2.8", interpret:"18",
};

checkNumberChapter({
  prefix, topics: {
    "enter-expressions":["grouping"], "read-display":["signroot","exp"],
    "precision-and-checking":["precision"], "money-and-time-display":["decimalhours","interpret"],
  },
  labAttribute:"data-calculator-lab", explorerKind:"calculatorLab",
  classroomTopic:"enter-expressions", examTopic:"precision-and-checking", examQuestion:"ig0580-new-ch14-v1-081",
  exercise:async (lab,name)=>{
    const status = lab.locator('p[role="status"]');
    const input = lab.getByLabel("Your prediction");
    await expect(status).toHaveCount(0);
    await input.fill(predictions[name]);
    await lab.getByRole("button",{name:"Check prediction"}).click();
    await expect(status).toContainText("Correct.");
    if (name==="signroot") {
      await lab.getByRole("combobox",{name:"Expression",exact:true}).selectOption("root of sum of squares");
      await input.fill("5.000");
      await lab.getByRole("button",{name:"Check prediction"}).click();
      await expect(status).toContainText("Correct.");
    }
    if (name==="exp") {
      await lab.getByRole("slider",{name:"Exponent",exact:true}).press("ArrowRight");
      await expect(input).toHaveValue("");
      await expect(lab.getByRole("img",{name:"Scientific display: 4.7E-4"})).toBeVisible();
      await input.fill("0.00047");
      await lab.getByRole("button",{name:"Check prediction"}).click();
      await expect(status).toContainText("Correct.");
    }
    if (name==="precision") {
      await expect(lab.getByRole("table")).toContainText("104.80");
    }
  },
});

test("calculator practice checks ordinary numbers and keeps monetary precision",async ({page})=>{
  for (const [topic,number,answer] of [["read-display","047","20300000000000"],["money-and-time-display","065","8.90"]] as const) {
    const id = "ig0580-new-ch14-v1-"+number;
    await page.goto(route+topic+"?paper=3&item="+id+"#practice");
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

test("calculator chapter directs paper links to 3 and 4 and unlocks its two tests independently",async ({page})=>{
  for (const [requested,paper] of [[1,3],[2,4]]) {
    await page.goto(route+"money-and-time-display?paper="+requested);
    await expect(page).toHaveURL(new RegExp("money-and-time-display\\?paper="+paper+"#practice"));
    const navigation = page.getByRole("navigation",{name:"Calculator paper practice"});
    await expect(navigation.getByRole("link",{name:"Paper "+paper})).toHaveAttribute("aria-current","page");
    await expect(navigation.getByRole("link",{name:/^Paper [12]$/})).toHaveCount(0);
    for (const name of ["A","B"]) {
      const id = "0580-calculator-test-"+name;
      await expect(page.locator('section[id="'+id+'"]')).toContainText("Calculator permitted. Allow 40 minutes for 30 marks.");
      const assessment = page.locator('[data-chapter-test="'+id+'"]');
      await expect(assessment.locator(":scope > details")).toHaveCount(10);
      await assessment.locator(":scope > details > summary").first().click();
      const solutions = assessment.getByText("Worked solution",{exact:true});
      await expect(solutions).toHaveCount(0);
      await assessment.getByRole("button",{name:"I’ve finished the test"}).click();
      await expect(solutions).toHaveCount(10);
      await expect(solutions.first()).toBeVisible();
    }
  }
});
