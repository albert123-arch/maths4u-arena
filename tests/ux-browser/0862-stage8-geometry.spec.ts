import { test, expect } from "@playwright/test";

const course = "/courses/maths4u-0862-stage-8/topics/lower-0862-s8-";
const figures = [
  ["polygons-circles", "P03-1", "marked radius"],
  ["area-distance", "P01-0", "perpendicular height"],
  ["solids", "P02-0", "triangular prism"],
  ["angles-bearings", "P06-0", "west of north"],
  ["constructions-midpoints", "P02-0", "Starting segment AB"],
] as const;

for (const width of [375, 1280]) {
  test(`Stage 8 geometry diagrams load in Practice at ${width}px`, async ({ page }) => {
    test.setTimeout(180000);
    await page.setViewportSize({ width, height: 812 });
    await page.emulateMedia({ colorScheme: width === 375 ? "dark" : "light" });
    for (const [lesson, question, caption] of figures) {
      await page.goto(course + lesson + "?item=lower-0862-s8-" + lesson + "-" + question + "#practice", { timeout: 90000 });
      const image = page.locator('#practice .square-question img[src*="pkg_geom_"]').filter({ visible: true });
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

test("the area lab moves the highlighted triangle and lets the learner proceed to Practice", async ({ page }) => {
  await page.goto(course + "area-distance#slide-parallelogram-investigation", { timeout: 90000 });
  await expect(page.locator("#notes[data-interactive]")).toBeVisible();
  const lab = page.locator('[data-mensuration-lab="slide-parallelogram"]');
  const highlight = lab.locator('polygon[fill="#f6d487"]');
  const cut = lab.getByRole("combobox", { name: "Triangle position" });
  const results = lab.locator("[data-mensuration-results]");
  await expect(highlight).toBeVisible();
  const before = await highlight.getAttribute("points");
  await expect(results).toBeHidden();
  await cut.selectOption({ label: "Move to the right" });
  await expect(highlight).not.toHaveAttribute("points", before!);
  await lab.getByRole("button", { name: "Reveal calculations" }).click();
  await expect(results.getByText("Area", { exact: true })).toBeVisible();
  await expect(results.locator(".katex-html")).toContainText("45");
  await cut.selectOption({ label: "On the left" });
  await expect(results).toBeHidden();
  await page.getByRole("link", { name: "Read the dimensions on a new panel" }).click();
  await expect(page.locator('#practice .square-question img[src*="pkg_geom_"]')).toBeVisible();
});

test("a written midpoint question displays only the starting points", async ({ page }) => {
  await page.goto(course + "constructions-midpoints?exam=s8-survey-midpoints-0#challenge", { timeout: 90000 });
  await expect(page.locator("#notes[data-interactive]")).toBeAttached();
  const question = page.locator('#challenge [data-question-id="s8-survey-midpoints-0"]');
  const image = question.locator('img[src*="pkg_geom_"]');
  await image.scrollIntoViewIfNeeded();
  await expect(image).toHaveAttribute("alt", "Coordinate grid showing A (-3, 2) and M (1, 4).");
  await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth)).toBeGreaterThan(0);
  await expect(question.getByText("Find the coordinates of B.")).toBeVisible();
  await expect(question.locator(".support-solution")).toBeHidden();
});
