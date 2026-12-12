import { test, expect } from "@playwright/test";

const samples = [
  [7, "scales-coordinates", "P01-0"],
  [7, "polygons-symmetry", "P01-0"],
  [8, "translations-reflections", "P03-0"],
  [8, "rotations-enlargements", "P01-0"],
  [9, "rigid-moves", "P04-0"],
  [9, "scale-and-area", "P03-0"],
] as const;

for (const width of [375, 1280]) {
  test(`source diagrams load inside the question at ${width}px`, async ({ page }) => {
    test.setTimeout(180000);
    await page.setViewportSize({ width, height: 812 });
    await page.emulateMedia({ colorScheme: width === 375 ? "dark" : "light" });
    for (const [stage, slug, id] of samples) {
      const topic = "lower-0862-s" + stage + "-" + slug;
      await page.goto("/courses/maths4u-0862-stage-" + stage + "/topics/" + topic + "?item=" + topic + "-" + id + "#practice", { timeout: 90000 });
      const image = page.locator('#practice .square-question img[src*="pkg_coord_"]').first();
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth)).toBeGreaterThan(0);
      expect(await image.evaluate(node => node.getBoundingClientRect().width)).toBeLessThanOrEqual(width);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      await expect(page.locator("#practice .support-solution")).toBeHidden();
    }
  });
}

test("the symmetry lab accepts a prediction, tests an axis, and can reset", async ({ page }) => {
  await page.goto("/courses/maths4u-0862-stage-7/topics/lower-0862-s7-polygons-symmetry#symmetry-investigation", { timeout: 90000 });
  await expect(page.locator("#notes[data-interactive]")).toBeVisible();
  const lab = page.locator('[data-transformations-lab="symmetry-overlap"]');
  await expect(lab.getByText("Will the two outlines match exactly?")).toBeVisible();
  await lab.getByRole("button", { name: "Test this line" }).click();
  await expect(lab.getByText("This is not a line of symmetry.", { exact: false })).toBeVisible();
  await lab.getByRole("combobox", { name: "Shape", exact: true }).selectOption("1");
  await expect(lab.getByText("Will the two outlines match exactly?")).toBeVisible();
  await lab.getByRole("button", { name: "Test this line" }).click();
  await expect(lab.getByText("This is a line of symmetry.", { exact: false })).toBeVisible();
});
