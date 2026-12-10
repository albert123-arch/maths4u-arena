import { expect, test } from "@playwright/test";
import { checkNumberChapter } from "./igcse-number-chapter";

const prefix = "igcse-0580-indices-";
checkNumberChapter({
  prefix,
  topics: { "integer-laws": ["cancel", "groups"], "zero-negative": ["factor", "stairs", "reciprocal"],
    "mixed-integer": ["common", "method"], "fractional-extended": ["fractional", "method"] },
  labAttribute: "data-indices-lab",
  explorerKind: "indicesLab",
  classroomTopic: "integer-laws",
  examTopic: "integer-laws",
  examQuestion: "ig0580-new-ind1-v1-083",
  exercise: async (lab, name) => {
    if (name === "method") {
      const select = lab.getByLabel("First method");
      const core = await select.locator("option").filter({ hasText: "Add the indices" }).count();
      await select.selectOption(core ? "Add the indices" : "Take the indicated root first");
      await lab.getByRole("button", { name: "Check method" }).click();
      await expect(lab.locator('p[role="status"]')).toContainText("Correct.");
    } else {
      await lab.getByRole("button", { name: "Show explanation" }).click();
      await expect(lab.locator('p[role="status"]')).not.toBeEmpty();
    }
  },
});

test("Core and Extended paper routes keep their respective assessment conditions", async ({ page }) => {
  for (const [name, suffix, mode] of [["A", "mixed-integer", "Non-calculator"], ["B", "fractional-extended", "Calculator allowed"]]) {
    await page.goto("/courses/maths4u-0580/topics/" + prefix + suffix);
    const id = "0580-indices-test-" + name;
    await expect(page.locator(`section[id="${id}"]`)).toContainText(mode);
    await expect(page.locator(`section[id="${id}"]`)).toContainText("Allow 40 minutes for 30 marks");
    if (name === "A") await expect(page.locator('[data-indices-lab="fractional"]')).toHaveCount(0);
    const paper = page.locator(`[data-chapter-test="${id}"]`);
    await expect(paper.locator(":scope > details")).toHaveCount(10);
    await paper.locator(":scope > details > summary").first().click();
    await expect(paper.getByText("Worked solution", { exact: true })).toHaveCount(0);
    await paper.getByRole("button", { name: "I’ve finished the test" }).click();
    await expect(paper.getByText("Worked solution", { exact: true }).first()).toBeVisible();
  }
});
