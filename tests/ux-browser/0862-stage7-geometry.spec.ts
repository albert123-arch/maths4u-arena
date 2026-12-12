import { test, expect } from "@playwright/test";

const course = "/courses/maths4u-0862-stage-7/topics/lower-0862-s7-";
const figures = [
  ["shapes-lines", "P01-0", "Congruent triangles"],
  ["area", "P03-0", "shares its"],
  ["solids-volume", "P04-0", "Two adjoining blocks"],
  ["views-surface", "P01-0", "Box with front width"],
  ["angle-reasoning", "P03-0", "Two parallel lines"],
] as const;

for (const width of [375, 1280]) {
  test(`Stage 7 statements show their diagrams at ${width}px`, async ({ page }) => {
    test.setTimeout(180000);
    await page.setViewportSize({ width, height: 812 });
    await page.emulateMedia({ colorScheme: width === 375 ? "dark" : "light" });
    for (const [lesson, question, caption] of figures) {
      await page.goto(course + lesson + "?item=lower-0862-s7-" + lesson + "-" + question + "#practice", { timeout: 90000 });
      const image = page.locator('#practice .square-question img[src*="pkg_geom_"]');
      await image.scrollIntoViewIfNeeded();
      await expect(image).toHaveAttribute("alt", new RegExp(caption));
      await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth)).toBeGreaterThan(0);
      expect(await image.evaluate(node => node.getBoundingClientRect().width)).toBeLessThanOrEqual(width);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      await expect(page.locator("#practice .support-solution")).toBeHidden();
    }
  });
}

test("an area investigation compares two cuts and then links to independent practice", async ({ page }) => {
  await page.goto(course + "area#split-area-investigation", { timeout: 90000 });
  await expect(page.locator("#notes[data-interactive]")).toBeVisible();
  const lab = page.locator('[data-mensuration-lab="split-area"]');
  const cut = lab.getByRole("combobox", { name: "Cut direction" });
  const reveal = lab.getByRole("button", { name: "Reveal calculations" });
  const results = lab.locator("[data-mensuration-results]");
  await expect(results).toBeHidden();
  await cut.selectOption({ label: "Vertical" });
  await reveal.click();
  await expect(results.getByText("Left rectangle")).toBeVisible();
  await expect(results.getByText("Total area")).toBeVisible();
  await cut.selectOption({ label: "Horizontal" });
  await expect(results).toBeHidden();
  await reveal.click();
  await expect(results.getByText("Upper rectangle")).toBeVisible();
  await expect(results.getByText("Total area")).toBeVisible();
  await page.getByRole("link", { name: "Try an area problem with a diagram" }).click();
  await expect(page.locator('#practice .square-question img[src*="pkg_geom_"]')).toBeVisible();
});
