import { test, expect } from "@playwright/test";

const course = "/courses/maths4u-0862-stage-7/topics/lower-0862-s7-";
const figures = [
  ["sequences", "P02-0", "Row 4:"],
  ["functions", "P02-0", "input is blank"],
  ["straight-line-graphs", "P02-0", "dashed line is horizontal"],
  ["rate-graphs", "P03-0", "Water depth over time"],
] as const;

for (const width of [375, 1280]) {
  test(`Stage 7 sequence and graph figures load at ${width}px`, async ({ page }) => {
    test.setTimeout(180000);
    await page.setViewportSize({ width, height: 812 });
    await page.emulateMedia({ colorScheme: width === 375 ? "dark" : "light" });
    for (const [lesson, question, caption] of figures) {
      await page.goto(course + lesson + "?item=lower-0862-s7-" + lesson + "-" + question + "#practice", { timeout: 90000 });
      const image = page.locator('#practice .square-question img[src*="pkg_graph_"]').filter({ visible: true });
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

test("the machine lab accepts a rule and resets the result when the evidence changes", async ({ page }) => {
  await page.goto(course + "functions#identify-machine-investigation", { timeout: 90000 });
  await expect(page.locator("#notes[data-interactive]")).toBeAttached();
  const lab = page.locator('[data-functions-lab="identify-machine"]');
  const examples = lab.locator("[data-functions-examples]");
  const machine = lab.getByRole("combobox", { name: "Machine to identify" });
  const prediction = lab.getByRole("combobox", { name: "Which rule fits all three rows?" });
  const result = lab.locator("[data-functions-result]");
  await expect(examples.getByRole("row")).toHaveCount(4);
  await expect(result).toBeHidden();
  await prediction.selectOption("add");
  await lab.getByRole("button", { name: "Check prediction and reveal" }).click();
  await expect(lab.getByText("Correct prediction.")).toBeVisible();
  await expect(result.locator(".katex-html")).toContainText("11");
  await machine.selectOption({ label: "Machine C" });
  await expect(result).toBeHidden();
  await expect(examples.getByRole("cell", { name: "14" })).toBeVisible();
});

test("a misplaced point receives specific feedback in the drawing lab", async ({ page }) => {
  await page.goto(course + "straight-line-graphs#plot-and-check-line", { timeout: 90000 });
  await expect(page.locator("#notes[data-interactive]")).toBeAttached();
  const lab = page.locator('[data-coordinate-lab="drawing-lines"]');
  for (const [x, y] of [[-2, -1], [0, 1], [2, 4]]) {
    await lab.getByRole("spinbutton", { name: "Plot x" }).fill(String(x));
    await lab.getByRole("spinbutton", { name: "Plot y" }).fill(String(y));
    await lab.getByRole("button", { name: "Add point" }).click();
    await expect(lab.locator("[data-coordinate-result]")).toHaveCount(0);
    await expect(lab.locator("[data-coordinate-grid] g[clip-path] > *")).toHaveCount(0);
  }
  await lab.getByRole("textbox", { name: "Predict y at x = 2" }).fill("3");
  await lab.getByRole("button", { name: "Check prediction and reveal" }).click();
  await expect(lab.getByText("Some plotted points miss the line.", { exact: false })).toBeVisible();
  await expect(lab.locator("[data-coordinate-result] table")).toBeVisible();
});

test("the written drawing question leaves axes, scale and answers to the learner", async ({ page }) => {
  const uid = "lower-0862-s7-straight-line-graphs-E01-0";
  await page.goto(course + "straight-line-graphs?exam=" + uid + "#challenge", { timeout: 90000 });
  const question = page.locator(`#challenge [data-question-id="${uid}"]`);
  const image = question.locator('img[src*="pkg_graph_"]');
  await expect(image).toHaveAttribute("alt", "Blank x and y axes. There are no scales or plotted points.");
  await expect.poll(() => image.evaluate((element: HTMLImageElement) => {
    element.scrollIntoView({ block: "center" });
    return element.naturalWidth;
  })).toBeGreaterThan(0);
  await expect(question.getByText("Choose and label suitable axis scales", { exact: false })).toBeVisible();
  await expect(question.locator(".support-solution")).toBeHidden();
});
