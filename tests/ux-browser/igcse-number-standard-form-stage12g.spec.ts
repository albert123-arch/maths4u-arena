import { expect, test } from "@playwright/test";
import { checkNumberChapter } from "./igcse-number-chapter";

const prefix = "igcse-0580-standard-form-";
const route = "/courses/maths4u-0580/topics/" + prefix;
checkNumberChapter({
  prefix,
  topics: { "large-numbers": ["shuttle", "convert"], "small-numbers": ["balance", "compare"],
    "multiply-divide": ["product", "power", "root"], "add-subtract": ["align", "method"] },
  labAttribute: "data-standard-form-lab",
  explorerKind: "standardFormLab",
  classroomTopic: "large-numbers",
  examTopic: "multiply-divide",
  examQuestion: "ig0580-new-sf-v1-081",
  exercise: async (lab, name) => {
    if (name === "method") {
      await lab.getByRole("button", { name: "Place value" }).click();
      await expect(lab.locator('div[role="status"]')).toContainText("Correct.");
    } else if (name === "compare") {
      await lab.getByRole("textbox").fill("<");
      await lab.getByRole("button", { name: "Check prediction" }).click();
      await expect(lab.locator('div[role="status"]')).toContainText("Correct.");
      await expect(lab.getByRole("img", { name: /Logarithmic magnitude/ })).toBeVisible();
    } else if (name === "shuttle") {
      await lab.getByRole("textbox").fill("0.0037");
      await lab.getByRole("button", { name: "Check prediction" }).click();
      await expect(lab.locator('div[role="status"]')).toContainText("Correct.");
    } else {
      await lab.getByRole("button", { name: "Show explanation" }).click();
      await expect(lab.locator('div[role="status"]')).not.toBeEmpty();
    }
  },
});

test("paper filters keep calculations on 2/3/4 and roots on 2/4", async ({ page }) => {
  const controls = page.getByRole("navigation", { name: "Standard form paper practice" });
  await page.goto(route + "multiply-divide");
  await controls.getByRole("link", { name: "Paper 1" }).click();
  await expect(page).toHaveURL(/large-numbers\?paper=1/);
  await expect(page.locator('[data-standard-form-lab="shuttle"]')).toHaveCount(1);
  await expect(page.locator('[data-standard-form-lab="product"]')).toHaveCount(0);
  await page.goto(route + "multiply-divide?paper=3&exam=ig0580-new-sf-v1-092");
  await expect(page.locator('[data-standard-form-lab="product"]')).toHaveCount(1);
  await expect(page.locator('[data-standard-form-lab="root"]')).toHaveCount(0);
  await expect(page.locator("#challenge [data-question-viewer]")).not.toHaveAttribute("data-question-id", "ig0580-new-sf-v1-092");
  await page.goto(route + "multiply-divide?paper=4&exam=ig0580-new-sf-v1-092");
  await expect(page.locator('[data-standard-form-lab="root"]')).toHaveCount(1);
  await expect(page.locator("#challenge [data-question-viewer]")).toHaveAttribute("data-question-id", "ig0580-new-sf-v1-092");
});

test("Paper 3 and Paper 2 use their own timed assessments and gated solutions", async ({ page }) => {
  for (const [name, mode, number] of [["A", "Calculator allowed", 3], ["B", "Non-calculator", 2]] as const) {
    await page.goto(route + "add-subtract?paper=" + number);
    const id = "0580-standard-test-" + name;
    const other = "0580-standard-test-" + (name === "A" ? "B" : "A");
    await expect(page.locator(`section[id="${id}"]`)).toContainText(mode);
    await expect(page.locator(`section[id="${id}"]`)).toContainText("Allow 40 minutes for 30 marks");
    await expect(page.locator(`section[id="${other}"]`)).toHaveCount(0);
    const paper = page.locator(`[data-chapter-test="${id}"]`);
    await expect(paper.locator(":scope > details")).toHaveCount(10);
    await paper.locator(":scope > details > summary").first().click();
    await expect(paper.getByText("Worked solution", { exact: true })).toHaveCount(0);
    await paper.getByRole("button", { name: "I’ve finished the test" }).click();
    await expect(paper.getByText("Worked solution", { exact: true }).first()).toBeVisible();
  }
});
