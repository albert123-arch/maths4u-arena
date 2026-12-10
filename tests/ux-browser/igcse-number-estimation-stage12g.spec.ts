import { expect, test } from "@playwright/test";
import { checkNumberChapter } from "./igcse-number-chapter";

const prefix = "igcse-0580-estimation-";
const route = "/courses/maths4u-0580/topics/" + prefix;
checkNumberChapter({
  prefix,
  topics: { "rounding-places": ["line", "dp"], "significant-figures": ["sf", "carry"],
    "estimate-calculations": ["estimate", "direction"], "appropriate-accuracy": ["context", "reasonable", "method"] },
  labAttribute: "data-estimation-lab",
  explorerKind: "estimationLab",
  classroomTopic: "rounding-places",
  examTopic: "rounding-places",
  examQuestion: "ig0580-new-est-v1-077",
  exercise: async (lab, name) => {
    const status = lab.locator('div[role="status"]');
    if (name === "estimate") {
      await lab.getByRole("textbox", { name: "Estimate", exact: true }).fill("4");
      await lab.getByRole("button", { name: "Check prediction" }).click();
      await expect(status).toContainText("Check each rounded input");
      for (const [n, answer] of ["80", "0.3", "6"].entries()) {
        await lab.getByRole("textbox", { name: `Rounded input ${n + 1}` }).fill(answer);
      }
      await lab.getByRole("button", { name: "Check prediction" }).click();
      await expect(status).toContainText("Correct.");
    } else if (name === "carry") {
      await lab.getByRole("textbox", { name: "Rounded value" }).fill("5.4");
      await lab.getByRole("button", { name: "Check prediction" }).click();
      await expect(status).toContainText("Correct. Direct rounding gives 5.4");
      await expect(status).toContainText("5.5");
    } else {
      await lab.getByRole("button", { name: "Show explanation" }).click();
      await expect(status).not.toBeEmpty();
    }
  },
});

test("calculator filtering keeps the calculator-only question in Papers 3 and 4", async ({ page }) => {
  const path = route + "appropriate-accuracy";
  const exam = page.locator("#challenge [data-question-viewer]");
  const uid = "ig0580-new-est-v1-099";
  await page.goto(path + `?paper=2&exam=${uid}`);
  await expect(exam).not.toHaveAttribute("data-question-id", uid);
  await expect(page.getByRole("navigation", { name: "Estimation paper practice" }).getByRole("link", { name: "Paper 2" })).toHaveAttribute("aria-current", "page");
  for (const paper of [3,4]) {
    await page.goto(path + `?paper=${paper}&exam=${uid}`);
    await expect(exam).toHaveAttribute("data-question-id", uid);
  }
});

test("both chapter tests use paper settings and reveal the 30-mark solutions after completion", async ({ page }) => {
  for (const [name, mode, number] of [["A", "Non-calculator", 1], ["B", "Calculator allowed", 4]] as const) {
    await page.goto(route + "appropriate-accuracy?paper=" + number);
    const id = "0580-estimation-test-" + name;
    await expect(page.locator(`section[id="${id}"]`)).toContainText(mode);
    await expect(page.locator(`section[id="${id}"]`)).toContainText("Allow 40 minutes for 30 marks");
    await expect(page.locator('section[id^="0580-estimation-test-"]')).toHaveCount(1);
    const paper = page.locator(`[data-chapter-test="${id}"]`);
    await expect(paper.locator(":scope > details")).toHaveCount(10);
    await paper.locator(":scope > details > summary").first().click();
    await expect(paper.getByText("Worked solution", { exact: true })).toHaveCount(0);
    await paper.getByRole("button", { name: "I’ve finished the test" }).click();
    await expect(paper.getByText("Worked solution", { exact: true }).first()).toBeVisible();
  }
});

test("search, reading controls and guest progress work with both final chapters", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  const reader = page.locator("[data-course-reader]");
  const display = reader.getByRole("group", { name: "Reading display" });
  for (const [lesson, title, uid, answer] of [
    ["igcse-0580-standard-form-small-numbers", "Standard form for small numbers", "ig0580-new-sf-v1-039", "4.06e-5"],
    [prefix + "rounding-places", "Rounding to the nearest place value", "ig0580-new-est-v1-038", "88.00"],
  ]) {
    const path = "/courses/maths4u-0580/topics/" + lesson;
    await page.goto("/search?q=" + encodeURIComponent(title));
    await expect(page.locator(`a[href="${path}"]`).first()).toBeVisible();
    await page.goto(path + `?item=${uid}#practice`);
    await display.getByRole("button", { name: "Focus mode", exact: true }).click();
    await expect(reader).toHaveAttribute("data-reader-focus", "true");
    await display.getByRole("button", { name: "Exit focus", exact: true }).click();
    await display.getByRole("button", { name: "Fullscreen", exact: true }).click();
    await expect.poll(() => page.evaluate(() => !!document.fullscreenElement)).toBe(true);
    await display.getByRole("button", { name: "Exit fullscreen", exact: true }).click();
    const practice = page.locator("#practice [data-question-viewer]");
    await expect(practice).toHaveAttribute("data-question-id", uid);
    await practice.getByRole("textbox").fill(answer);
    await practice.getByRole("button", { name: "Check answer" }).click();
    await expect(practice).toContainText("All final answers are correct");
    await page.reload();
    await expect(practice).toHaveAttribute("data-question-id", uid);
    await expect(practice.getByRole("textbox")).toHaveValue(answer);
  }
});
