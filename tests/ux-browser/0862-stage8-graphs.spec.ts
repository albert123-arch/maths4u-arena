import { test, expect, type Locator } from "@playwright/test";

const course = "/courses/maths4u-0862-stage-8/topics/lower-0862-s8-";
const samples = [
  ["sequences", "P01-0", "fifth term is blank", "sequences-3.svg"],
  ["linear-functions", "P07-1", "69 over 2", "linear-functions-2.svg"],
  ["straight-lines", "P01-0", "horizontal and vertical guides", "straight-lines-5.svg"],
] as const;

async function loaded(image: Locator, width: number) {
  await expect(async () => {
    const size = await image.evaluate((element: HTMLImageElement) => {
      element.scrollIntoView({ block: "center" });
      return { natural: element.naturalWidth, rendered: element.getBoundingClientRect().width };
    }, undefined, { timeout: 2000 });
    expect(size.natural).toBeGreaterThan(0);
    expect(size.rendered).toBeLessThanOrEqual(width);
  }).toPass({ timeout: 30000 });
}

for (const width of [375, 1280]) {
  test(`Stage 8 graph figures load in Practice and Notes at ${width}px`, async ({ page }) => {
    test.setTimeout(180000);
    await page.setViewportSize({ width, height: 812 });
    await page.emulateMedia({ colorScheme: width === 375 ? "dark" : "light" });
    for (const [lesson, question, caption, path] of samples) {
      await page.goto(course + lesson + "?item=lower-0862-s8-" + lesson + "-" + question + "#practice", { timeout: 90000 });
      const practice = page.locator('#practice .square-question img[src*="pkg_graph8_"]').filter({ visible: true });
      await expect(practice).toHaveAttribute("alt", new RegExp(caption));
      await loaded(practice, width);
      await expect(page.locator("#practice .support-solution")).toBeHidden();
      await loaded(page.locator(`#notes img[src$="/worked-graphs-${path}"]`), width);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }
  });
}

test("changing the position grows the tile pattern and links back to Practice", async ({ page }) => {
  await page.goto(course + "sequences#find-the-tile-position", { timeout: 90000 });
  await expect(page.locator("#notes[data-interactive]")).toBeAttached();
  const lab = page.locator('[data-sequences-lab="pattern"]');
  const diagram = lab.getByRole("img", { name: /Figure has/ });
  await expect(diagram).toHaveAttribute("aria-label", /13 tiles/);
  await lab.getByRole("slider", { name: "Figure", exact: true }).press("End");
  await expect(diagram).toHaveAttribute("aria-label", /22 tiles/);
  await page.getByRole("link", { name: "Count tiles in a new pattern" }).click();
  await expect(page.locator('#practice .square-question img[src*="pkg_graph8_"]')).toBeVisible();
});

test("the written journey task supplies four points and asks the learner to join them", async ({ page }) => {
  const uid = "lower-0862-s8-straight-lines-E03-0";
  await page.goto(course + "straight-lines?exam=" + uid + "#challenge", { timeout: 90000 });
  const question = page.locator(`#challenge [data-question-id="${uid}"]`);
  const image = question.locator('img[src*="pkg_graph8_"]');
  await expect(image).toHaveAttribute("alt", /\(0, 0\).*\(14, 7\).*\(23, 7\).*\(30, 0\)/);
  await loaded(image, 1280);
  await expect(question.getByText("Join consecutive points on the graph with straight segments.", { exact: false })).toBeVisible();
  await expect(question.locator(".support-solution")).toBeHidden();
});

test("the completed worked line appears with the final solution step", async ({ page }) => {
  await page.goto(course + "linear-functions#worked-example-5", { timeout: 90000 });
  await expect(page.locator("#notes[data-interactive]")).toBeAttached();
  const example = page.locator("#worked-example-5");
  const grid = example.locator('img[src$="/worked-graphs-linear-functions-5.svg"]');
  const solution = example.locator('img[src$="/worked-graphs-linear-functions-5-solution.svg"]');
  await loaded(grid, 1280);
  await expect(solution).toBeHidden();
  await example.getByRole("button", { name: "Show all steps" }).click();
  await expect(solution).toBeVisible();
  await expect(solution).toHaveAttribute("alt", /Completed straight line: \(-1, 5\).*\(2, -1\)/);
  await loaded(solution, 1280);
});
