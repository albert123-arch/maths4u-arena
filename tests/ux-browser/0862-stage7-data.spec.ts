import { test, expect } from "@playwright/test";

const course = "/courses/maths4u-0862-stage-7/topics/lower-0862-s7-";
const figures = [
  ["sorting-tables", "P03-0", "the overlap has"],
  ["bars-pies", "P03-0", "to below"],
  ["interpreting-graphs", "P03-0", "whole icons"],
  ["interpreting-graphs", "P01-1", "below the mark"],
  ["averages-range", "P01-0", "One dot for each value"],
] as const;

for (const width of [375, 1280]) {
  test(`Stage 7 data graphics load in Practice at ${width}px`, async ({ page }) => {
    test.setTimeout(180000);
    await page.setViewportSize({ width, height: 812 });
    await page.emulateMedia({ colorScheme: width === 375 ? "dark" : "light" });
    for (const [lesson, question, caption] of figures) {
      await page.goto(course + lesson + "?item=lower-0862-s7-" + lesson + "-" + question + "#practice", { timeout: 90000 });
      const image = page.locator('#practice .square-question img[src*="pkg_data_"]').filter({ visible: true });
      await expect(image).toHaveAttribute("alt", new RegExp(caption));
      await expect.poll(() => image.evaluate((element: HTMLImageElement) => {
        element.scrollIntoView({ block: "center" });
        return element.naturalWidth;
      })).toBeGreaterThan(0);
      expect(await image.evaluate(node => node.getBoundingClientRect().width)).toBeLessThanOrEqual(width);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      await expect(page.locator("#practice .support-solution")).toBeHidden();
    }
  });
}

test("the Venn lab changes the overlap before revealing the new counts", async ({ page }) => {
  await page.goto(course + "sorting-tables#venn-overlap-investigation", { timeout: 90000 });
  await expect(page.locator("#notes[data-interactive]")).toBeAttached();
  const lab = page.locator('[data-statistics-explorer="venn-overlap"]');
  const diagram = lab.getByRole("img", { name: /pupils.*chose both/ });
  const reveal = lab.getByText("Check the four counts", { exact: true });
  const neither = lab.getByRole("row", { name: /^Neither/ }).getByRole("cell");
  await expect(diagram).toHaveAttribute("aria-label", /4 chose both/);
  await expect(neither).toBeHidden();
  await reveal.click();
  await expect(neither).toHaveText("5");
  await lab.getByRole("slider", { name: /Number who chose both/ }).press("End");
  await expect(diagram).toHaveAttribute("aria-label", /8 chose both/);
  await expect(neither).toBeHidden();
  await reveal.click();
  await expect(neither).toHaveText("9");
  await page.getByRole("link", { name: "Try a Venn problem with new counts" }).click();
  await expect(page.locator('#practice .square-question img[src*="pkg_data_"]')).toBeVisible();
});

test("changing an outlier moves its marker while the median stays fixed", async ({ page }) => {
  await page.goto(course + "averages-range#s7-centre-activity", { timeout: 90000 });
  await expect(page.locator("#notes[data-interactive]")).toBeAttached();
  const lab = page.locator('[data-statistics-explorer="averages-and-range"]');
  const diagram = lab.getByRole("img", { name: /adjustable last reading/ });
  await expect(diagram).toHaveAttribute("aria-label", /reading is 17/);
  await lab.getByRole("slider", { name: /Largest value adjustment/ }).press("End");
  await expect(diagram).toHaveAttribute("aria-label", /reading is 21/);
  await expect(lab.getByRole("status").filter({ hasText: "Mean" })).toHaveText("Mean 8.375 · Median 7 · Range 19");
});

test("a written data correction shows the original points", async ({ page }) => {
  await page.goto(course + "averages-range?exam=s7-reading-visits-0#challenge", { timeout: 90000 });
  const question = page.locator('#challenge [data-question-id="s7-reading-visits-0"]');
  const image = question.locator('img[src*="pkg_data_"]');
  await expect(image).toHaveAttribute("alt", /before the correction: 2, 4, 4, 6, 9/);
  await expect.poll(() => image.evaluate((element: HTMLImageElement) => {
    element.scrollIntoView({ block: "center" });
    return element.naturalWidth;
  })).toBeGreaterThan(0);
  await expect(question.getByText("Find the mean and median before the correction.")).toBeVisible();
  await expect(question.locator(".support-solution")).toBeHidden();
});
