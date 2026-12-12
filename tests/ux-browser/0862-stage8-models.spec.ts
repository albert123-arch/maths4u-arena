import { expect, test, type Locator } from "@playwright/test";

const base = "/courses/maths4u-0862-stage-8/topics/lower-0862-s8-";
const lessons = ["place-value-rounding", "integer-calculations", "factors-multiples", "fraction-calculations",
  "decimals-percentages", "ratio-proportion", "probability-models"];

async function loaded(image: Locator, width: number) {
  await expect(async () => {
    const size = await image.evaluate((img: HTMLImageElement) => {
      img.scrollIntoView({ block: "center" });
      return [img.naturalWidth, img.getBoundingClientRect().width];
    }, undefined, { timeout: 2000 });
    expect(size[0]).toBeGreaterThan(0);
    expect(size[1]).toBeLessThanOrEqual(width);
  }).toPass({ timeout: 30000 });
}

for (const width of [375, 1280]) {
  test(`all seven lessons have practice and worked drawings at ${width}px`, async ({ page }) => {
    test.setTimeout(240000);
    await page.setViewportSize({ width, height: 850 });
    await page.emulateMedia({ colorScheme: width === 375 ? "dark" : "light" });
    for (const lesson of lessons) {
      await page.goto(base + lesson + "?item=lower-0862-s8-" + lesson + "-P01-0#practice", { timeout: 60000 });
      await loaded(page.locator('#practice .square-question img[src*="pkg_model8_"]').filter({ visible: true }), width);
      await loaded(page.locator(`#notes img[src$="/worked-models-${lesson}-1.svg"]`), width);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }
  });
}

test("the written spinner question gives an empty outcome grid and retains the task", async ({ page }) => {
  await page.goto(base + "probability-models?exam=s8-size-two-spinners-0#challenge");
  const written = page.locator("#challenge");
  const grid = written.locator('img[src*="pkg_model8_"]').filter({ visible: true });
  await expect(grid).toHaveAttribute("alt", /rows are the first spinner, 1 to 3.*second, 1 to 4.*No outcomes are marked/i);
  await loaded(grid, 1280);
  await expect(written.getByText("List all ordered pairs with total 4.", { exact: true })).toBeVisible();
});
