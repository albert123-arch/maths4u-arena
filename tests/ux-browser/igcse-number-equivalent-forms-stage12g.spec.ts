import { expect, test } from "@playwright/test";
import { checkNumberChapter } from "./igcse-number-chapter";

const prefix = "igcse-0580-fdp-";
checkNumberChapter({
  prefix,
  topics: {
    "fraction-forms": ["bar", "eq", "mix"],
    "terminating-decimals": ["cv"],
    percentages: ["grid", "method"],
    recurring: ["rec", "ld", "method"],
  },
  labAttribute: "data-equivalent-forms-lab",
  explorerKind: "equivalentFormsLab",
  classroomTopic: "fraction-forms",
  examTopic: "fraction-forms",
  examQuestion: "ig0580-new-fdp-v1-077",
  exercise: async (lab, name) => {
    if (name === "method") {
      await lab.getByRole("button", { name: "Next scenario" }).click();
      await expect(lab.getByLabel("First step")).toBeVisible();
      return;
    }
    await lab.getByRole("button", { name: "Reveal", exact: true }).click();
    await expect(lab.locator('p[role="status"]')).not.toBeEmpty();
    if (name === "ld") {
      await lab.getByRole("button", { name: "Advance one digit" }).click();
      await expect(lab).toContainText("Quotient so far 0.2");
    }
  },
});

test("Core and Extended retain separate tests and recurring practice", async ({ page }) => {
  const topic = (suffix: string) => "/courses/maths4u-0580/topics/" + prefix + suffix;
  await page.goto(topic("percentages"));
  await expect(page.locator('[data-equivalent-forms-lab="rec"]')).toHaveCount(0);
  await expect(page.locator('[data-chapter-test="0580-fdp-test-B"]')).toHaveCount(0);
  for (const [suffix, name] of [["percentages", "A"], ["recurring", "B"]]) {
    await page.goto(topic(suffix));
    const paper = page.locator(`[data-chapter-test="0580-fdp-test-${name}"]`);
    await expect(paper.locator(":scope > details")).toHaveCount(10);
    expect((await paper.locator(":scope > details > summary .muted").allTextContents()).reduce((n, s) => n + parseInt(s), 0)).toBe(30);
    await paper.locator(":scope > details > summary").first().click();
    await expect(paper.getByText("Worked solution", { exact: true })).toHaveCount(0);
    const solution = page.waitForResponse(response => response.url().endsWith("/api/learning/study-solution"));
    await paper.getByRole("button", { name: "I’ve finished the test" }).click();
    expect((await solution).status()).toBe(200);
    await expect(paper.getByText("Worked solution", { exact: true }).first()).toBeVisible();
  }
});
