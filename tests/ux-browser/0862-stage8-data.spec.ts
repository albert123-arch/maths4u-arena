import { test, expect, type Locator } from "@playwright/test";

const course = "/courses/maths4u-0862-stage-8/topics/lower-0862-s8-";
const samples = [
  ["sampling", "P02-0", "sports club", "sampling-3.svg"],
  ["tables-charts", "P01-0", "chose both", "tables-charts-1.svg"],
  ["data-graphs", "P04-0", "equal-sized badges", "data-graphs-7.svg"],
  ["compare-data", "P02-0", "Dot plots on the same scale", "compare-data-3.svg"],
] as const;

async function loaded(image: Locator, width: number) {
  await expect.poll(() => image.evaluate((element: HTMLImageElement) => {
    element.scrollIntoView({ block: "center" });
    return element.naturalWidth;
  })).toBeGreaterThan(0);
  expect(await image.evaluate(node => node.getBoundingClientRect().width)).toBeLessThanOrEqual(width);
}

for (const width of [375, 1280]) {
  test(`Stage 8 statistics illustrations load in Practice and Notes at ${width}px`, async ({ page }) => {
    test.setTimeout(180000);
    await page.setViewportSize({ width, height: 812 });
    await page.emulateMedia({ colorScheme: width === 375 ? "dark" : "light" });
    for (const [lesson, question, caption, path] of samples) {
      await page.goto(course + lesson + "?item=lower-0862-s8-" + lesson + "-" + question + "#practice", { timeout: 90000 });
      const practice = page.locator('#practice .square-question img[src*="pkg_data8_"]').filter({ visible: true });
      await expect(practice).toHaveAttribute("alt", new RegExp(caption));
      await loaded(practice, width);
      await expect(page.locator("#practice .support-solution")).toBeHidden();
      await loaded(page.locator(`#notes img[src$="/worked-data-${path}"]`), width);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }
  });
}

test("changing the outer readings changes spread while both medians stay at 8", async ({ page }) => {
  await page.goto(course + "compare-data#same-median-different-range", { timeout: 90000 });
  await expect(page.locator("#notes[data-interactive]")).toBeAttached();
  const lab = page.locator('[data-statistics-explorer="compare-spread"]');
  const scale = lab.getByRole("img", { name: /Group A:.*Group B:/ });
  const reveal = lab.getByText("Check the medians and ranges", { exact: true });
  const b = lab.getByRole("row", { name: /^Group B/ });
  await expect(scale).toHaveAttribute("aria-label", /Group B: 4, 8, 8, 8, 12/);
  await expect(b).toBeHidden();
  await reveal.click();
  await expect(b.getByRole("cell")).toHaveText(["8", "8"]);
  await lab.getByRole("slider", { name: /Group B distance from 8/ }).press("Home");
  await expect(scale).toHaveAttribute("aria-label", /Group B: 7, 8, 8, 8, 9/);
  await expect(b).toBeHidden();
  await reveal.click();
  await expect(b.getByRole("cell")).toHaveText(["8", "2"]);
  await page.getByRole("link", { name: "Compare two different groups in Practice" }).click();
  await expect(page.locator('#practice .square-question img[src*="pkg_data8_"]')).toBeVisible();
});

test("the written frequency task leaves the graph empty", async ({ page }) => {
  const uid = "lower-0862-s8-data-graphs-E01-0";
  await page.goto(course + "data-graphs?exam=" + uid + "#challenge", { timeout: 90000 });
  const question = page.locator(`#challenge [data-question-id="${uid}"]`);
  const image = question.locator('img[src*="pkg_data8_"]');
  await expect(image).toHaveAttribute("alt", /Blank grid for planning/);
  await loaded(image, 1280);
  await expect(question.getByText("Describe a frequency diagram that represents these data.")).toBeVisible();
  await expect(question.locator(".support-solution")).toBeHidden();
});
