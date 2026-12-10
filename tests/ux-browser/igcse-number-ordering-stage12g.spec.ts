import { expect, test } from "@playwright/test";
import { checkNumberChapter } from "./igcse-number-chapter";

const prefix = "igcse-0580-ordering-";
checkNumberChapter({
  prefix,
  topics: { "signed-values": ["line", "boundary", "method"], "same-form": ["decimal", "fraction"], "mixed-forms": ["sort"] },
  labAttribute: "data-ordering-lab",
  explorerKind: "orderingLab",
  classroomTopic: "signed-values",
  examTopic: "signed-values",
  examQuestion: "ig0580-new-order-v1-071",
  exercise: async (lab, name) => {
    if (name === "sort") {
      for (const value of ["3/5", "61%", "0.62", "5/8"]) await lab.getByRole("button", { name: value, exact: true }).click();
      await lab.getByRole("button", { name: "Check order" }).click();
      await expect(lab.locator('p[role="status"]')).toContainText("Correct complete order");
      return;
    }
    if (name === "method") await lab.getByRole("button", { name: "Align place values", exact: true }).click();
    else if (name === "boundary") await lab.getByRole("button", { name: "Check selected integers" }).click();
    else await lab.getByRole("button", { name: "<", exact: true }).click();
    await expect(lab.locator('p[role="status"]')).not.toBeEmpty();
  },
});

test("two paper tests and the recurring supplement have separate entry points", async ({ page }) => {
  await page.goto("/courses/maths4u-0580/topics/" + prefix + "mixed-forms");
  await expect(page.locator('[data-chapter-test="0580-ordering-extended-practice"] > details')).toHaveCount(6);
  for (const name of ["A", "B"]) {
    const paper = page.locator(`[data-chapter-test="0580-ordering-test-${name}"]`);
    await expect(paper.locator(":scope > details")).toHaveCount(10);
    expect((await paper.locator(":scope > details > summary .muted").allTextContents()).reduce((n, s) => n + parseInt(s), 0)).toBe(30);
    await paper.locator(":scope > details > summary").first().click();
    await expect(paper.getByText("Worked solution", { exact: true })).toHaveCount(0);
    await paper.getByRole("button", { name: "I’ve finished the test" }).click();
    await expect(paper.getByText("Worked solution", { exact: true }).first()).toBeVisible();
  }
});
