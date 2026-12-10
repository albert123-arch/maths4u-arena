import { expect, test } from "@playwright/test";
import { checkNumberChapter } from "./igcse-number-chapter";

const prefix = "igcse-0580-operations-";
checkNumberChapter({
  prefix,
  topics: { signed: ["signed", "sign"], "decimal-add-subtract": [], "decimal-multiply-divide": ["decprod", "decdiv"],
    "fraction-add-subtract": ["fadd"], "fraction-multiply-divide": ["fdiv"], "operation-order": ["orderlab", "methodlab"] },
  tableTopics: ["decimal-add-subtract"],
  labAttribute: "data-operations-lab",
  explorerKind: "operationsLab",
  classroomTopic: "signed",
  examTopic: "signed",
  examQuestion: "ig0580-new-ops-v1-091",
  exercise: async (lab, name) => {
    if (name === "orderlab") {
      await lab.getByRole("button", { name: "34 − 3", exact: true }).click();
      await expect(lab.locator('p[role="status"]')).toContainText("Check brackets");
      await lab.getByRole("button", { name: "8 − 2", exact: true }).click();
      await expect(lab.locator('p[role="status"]')).toContainText("Correct next operation");
    } else if (name === "methodlab") {
      await lab.getByLabel("First method").selectOption("Signed change");
      await lab.getByRole("button", { name: "Check method" }).click();
      await expect(lab.locator('p[role="status"]')).toContainText("Correct.");
    } else {
      await lab.getByRole("button", { name: "Show explanation" }).click();
      await expect(lab.locator('p[role="status"]')).not.toBeEmpty();
    }
  },
});

test("the paper tests state their calculator settings and keep solutions gated", async ({ page }) => {
  await page.goto("/courses/maths4u-0580/topics/" + prefix + "operation-order");
  for (const [name, mode] of [["A", "Non-calculator"], ["B", "Calculator allowed"]]) {
    const id = "0580-operations-test-" + name;
    await expect(page.locator(`section[id="${id}"]`)).toContainText(mode);
    const paper = page.locator(`[data-chapter-test="${id}"]`);
    await expect(paper.locator(":scope > details")).toHaveCount(10);
    expect((await paper.locator(":scope > details > summary .muted").allTextContents()).reduce((n, s) => n + parseInt(s), 0)).toBe(30);
    await paper.locator(":scope > details > summary").first().click();
    await expect(paper.getByText("Worked solution", { exact: true })).toHaveCount(0);
    await paper.getByRole("button", { name: "I’ve finished the test" }).click();
    await expect(paper.getByText("Worked solution", { exact: true }).first()).toBeVisible();
  }
});
