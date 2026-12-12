import { test, expect } from "@playwright/test";

const course = "/courses/maths4u-0862-stage-7/topics/lower-0862-s7-";
const figures = [
  ["signed-integers", "P02-0", "start at"],
  ["fraction-links", "P02-0", "equal-length whole bars"],
  ["calculating-decimals", "P01-0", "initial reading"],
  ["calculating-fractions", "P02-0", "equal whole bars"],
  ["ratio-proportion", "P03-0", "split into equal parts"],
  ["probability-language", "P03-1", "equal sectors"],
  ["probability-experiments", "P03-0", "common scale"],
] as const;

for (const width of [375, 1280]) {
  test(`Stage 7 number and chance diagrams load at ${width}px`, async ({ page }) => {
    test.setTimeout(180000);
    await page.setViewportSize({ width, height: 812 });
    await page.emulateMedia({ colorScheme: width === 375 ? "dark" : "light" });
    for (const [lesson, question, caption] of figures) {
      await page.goto(course + lesson + "?item=lower-0862-s7-" + lesson + "-" + question + "#practice", { timeout: 90000 });
      const image = page.locator('#practice .square-question img[src*="pkg_number_"]').filter({ visible: true });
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

test("observed frequency updates on the same scale as theory and clears on reset", async ({ page }) => {
  await page.goto(course + "probability-experiments#s7-spinner-trials-activity", { timeout: 90000 });
  await expect(page.locator("#notes[data-interactive]")).toBeAttached();
  const simulation = page.locator('[data-probability-model="relative-frequency"]');
  const graph = simulation.locator("[data-frequency-comparison]");
  await expect(graph).toHaveAttribute("aria-label", /No trials yet/);
  await expect(simulation.getByRole("button", { name: "Add 10", exact: true })).toBeDisabled();
  await simulation.getByRole("combobox").selectOption("Not always");
  await simulation.getByRole("button", { name: "Add 10", exact: true }).click();
  await expect(graph).toHaveAttribute("aria-label", /successes in 10 trials/);
  await simulation.getByRole("button", { name: "Add 100", exact: true }).click();
  await expect(graph).toHaveAttribute("aria-label", /successes in 110 trials/);
  await expect(simulation.getByText(/Last batch.*in 100 trials/)).toBeVisible();
  await simulation.getByRole("button", { name: "Reset" }).click();
  await expect(graph).toHaveAttribute("aria-label", /No trials yet/);
  await simulation.getByRole("slider", { name: "Theoretical success chance (%)" }).press("End");
  await simulation.getByRole("combobox").selectOption("Always");
  await simulation.getByRole("button", { name: "Add 100", exact: true }).click();
  await expect(graph).toHaveAttribute("aria-label", /100 per cent.*100 successes in 100 trials/);
});

test("the written route exercise supplies grids with every square unfilled", async ({ page }) => {
  const uid = "lower-0862-s7-fraction-links-E01-0";
  await page.goto(course + "fraction-links?exam=" + uid + "#challenge", { timeout: 90000 });
  const question = page.locator(`#challenge [data-question-id="${uid}"]`);
  const image = question.locator('img[src*="pkg_number_"]');
  await expect(image).toHaveAttribute("alt", /Four blank grids/);
  await expect.poll(() => image.evaluate((element: HTMLImageElement) => {
    element.scrollIntoView({ block: "center" });
    return element.naturalWidth;
  })).toBeGreaterThan(0);
  await expect(question.getByText("How many small squares represent that part of the route?")).toBeVisible();
  await expect(question.locator(".support-solution")).toBeHidden();
});
