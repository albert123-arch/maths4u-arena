import { test, expect } from "@playwright/test";

const course = "/courses/maths4u-0862-stage-9/topics/lower-0862-s9-";
const figures = [
  ["circles-compound", "P02-0", "shared edge is dashed"],
  ["units-volume", "P03-0", "vertical height"],
  ["surface-symmetry", "P03-0", "perpendicular face height"],
  ["pythagoras", "P01-0", "dashed line connects"],
  ["polygons-angles", "P03-0", "At the lower crossing"],
  ["bearings-construction", "P01-0", "lies on a bearing"],
] as const;

for (const width of [375, 1280]) {
  test(`Stage 9 geometry diagrams load in Practice at ${width}px`, async ({ page }) => {
    test.setTimeout(180000);
    await page.setViewportSize({ width, height: 812 });
    await page.emulateMedia({ colorScheme: width === 375 ? "dark" : "light" });
    for (const [lesson, question, caption] of figures) {
      await page.goto(course + lesson + "?item=lower-0862-s9-" + lesson + "-" + question + "#practice", { timeout: 90000 });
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

test("turning the Pythagoras diagram preserves the square areas", async ({ page }) => {
  await page.goto(course + "pythagoras#pythagoras-squares-investigation", { timeout: 90000 });
  await expect(page.locator("#notes[data-interactive]")).toBeAttached();
  const lab = page.locator('[data-mensuration-lab="pythagoras-squares"]');
  const highlight = lab.locator('polygon[fill="#f6d487"]');
  const position = lab.getByRole("combobox", { name: "Triangle position" });
  const results = lab.locator("[data-mensuration-results]");
  await expect(highlight).toBeVisible();
  const before = await highlight.getAttribute("points");
  await expect(results).toBeHidden();
  await position.selectOption({ label: "Turned" });
  await expect(highlight).not.toHaveAttribute("points", before!);
  await lab.getByRole("button", { name: "Reveal calculations" }).click();
  await expect(results.getByText("Square on the longest side")).toBeVisible();
  await expect(results.locator(".katex-html").last()).toContainText("25");
  await position.selectOption({ label: "Flat base" });
  await expect(results).toBeHidden();
  await page.getByRole("link", { name: "Find a direct distance on a route" }).click();
  await expect(page.locator('#practice .square-question img[src*="pkg_geom_"]')).toBeVisible();
});

test("a written reverse bearing uses a start diagram and keeps its solution hidden", async ({ page }) => {
  await page.goto(course + "bearings-construction?exam=s9-reverse-route-1#challenge", { timeout: 90000 });
  const question = page.locator('#challenge [data-question-id="s9-reverse-route-1"]');
  const image = question.locator('img[src*="pkg_geom_"]');
  await expect(image).toHaveAttribute("alt", /235° from P.*450 m.*90 m/);
  await expect.poll(() => image.evaluate((element: HTMLImageElement) => {
    element.scrollIntoView({ block: "center" });
    return element.naturalWidth;
  })).toBeGreaterThan(0);
  await expect(question.getByText("Find the three-figure bearing of P from Q.")).toBeVisible();
  await expect(question.locator(".support-solution")).toBeHidden();
});
