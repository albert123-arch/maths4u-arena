import { test, expect } from "@playwright/test";

const course = "/courses/maths4u-0862-stage-7/topics/lower-0862-s7-";
const sample = [
  ["polygons-symmetry", "polygons-symmetry-5.svg", "4 equal sectors"],
  ["shapes-lines", "shapes-lines-1.svg", "Congruent triangles"],
  ["area", "area-3.svg", "perpendicular height"],
  ["solids-volume", "solids-volume-7.svg", "Two adjoining blocks"],
  ["views-surface", "views-surface-5.svg", "Box with front width"],
  ["angle-reasoning", "conditions-right-angle-56.svg", "Angle EOC is x°"],
] as const;

for (const width of [375, 1280]) {
  test(`chapter three worked illustrations load in Notes at ${width}px`, async ({ page }) => {
    test.setTimeout(180000);
    await page.setViewportSize({ width, height: 850 });
    for (const [lesson, path, text] of sample) {
      await page.goto(course + lesson + "#notes", { timeout: 90000 });
      const image = page.locator(`#notes img[src$="/${path.startsWith("conditions-") ? path : "worked-geometry-" + path}"]`);
      await expect(image).toHaveAttribute("alt", new RegExp(text));
      await expect.poll(() => image.evaluate((element: HTMLImageElement) => {
        element.scrollIntoView({ block: "center" });
        return element.naturalWidth;
      })).toBeGreaterThan(0);
      expect(await image.evaluate(node => node.getBoundingClientRect().width)).toBeLessThanOrEqual(width);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }
  });
}
