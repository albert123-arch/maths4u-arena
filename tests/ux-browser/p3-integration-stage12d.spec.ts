import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

const topic = (suffix: string) => `/courses/maths4u-9709-p3/topics/orig_9709_p3_int_${suffix}`;
const cases = [
  ["standard", "standard", "Constant C", "-2", "Value at x = 0", "-2"],
  ["trig_log", "trig_log", "Number of π/12 steps", "0", "Definite integral", "0"],
  ["partial_fractions", "partial_fractions", "Coefficient A", "0", "Integral of the first term", "0"],
  ["substitution", "substitution", "Upper x-limit", "1", "Transformed upper limit", "9"],
  ["parts", "parts", "Linear coefficient a", "0", "Remaining integral", "0"],
] as const;

for (const [suffix, lab, parameter, input, metric, result] of cases) {
  test(`render ${suffix} and verify its model at both target widths`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    for (const width of [375, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      expect((await page.goto(topic(suffix)))?.status()).toBe(200);
      await expect(page.locator("[data-course-reader] h1")).toBeVisible();
      const section = page.locator(`#p3-integration-${lab}`);
      const figure = section.locator("figure img").first();
      await figure.scrollIntoViewIfNeeded();
      await expect.poll(() => figure.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
      const model = section.locator(`[data-mechanics-explorer=p3-integration-${lab}]`);
      const value = model.getByRole("status").getByText(metric, { exact: true }).locator("xpath=following-sibling::dd");
      const control = model.getByRole("spinbutton", { name: parameter });
      await expect(async () => {
        await control.clear();
        await control.fill(input);
        await expect(value).toHaveText(result, { timeout: 1500 });
      }).toPass({ timeout: 20000 });
      {
        const image = model.getByRole("img");
        const measured = () => image.evaluate(node => node.getBoundingClientRect().width);
        const fitted = await measured();
        await model.getByRole("slider", { name: "Diagram size" }).press("End");
        await expect.poll(measured).toBeGreaterThan(2.8 * fitted);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);
      await expect(page.locator(".katex-error")).toHaveCount(0);
    }
    expect(errors).toEqual([]);
  });
}

test("teacher classroom and View as student use the new section without leaking worked solutions", async ({ browser, baseURL }) => {
  expect(new URL(baseURL!).hostname).toBe("127.0.0.1");
  const account = JSON.parse(await readFile(process.env.ARENA_UX_ACCOUNTS_FILE!, "utf8")).teacher;
  expect(account.username).toMatch(/^stage2\.qa\.teacher\./);
  const context = await browser.newContext({ baseURL, viewport: { width: 375, height: 900 } });
  try {
    const headers = { Origin: baseURL! };
    expect((await context.request.post("/api/auth/login", { headers, data: account })).status()).toBe(200);
    const deck = await context.request.get("/api/teaching/topics/orig_9709_p3_int_standard/classroom");
    expect(deck.status()).toBe(200);
    expect((await deck.json()).slides).toContainEqual(expect.objectContaining({ kind: "explorer",
      block: expect.objectContaining({ kind: "integrationLab" }) }));
    expect((await context.request.post("/api/view/enter", { headers, data: { mode: "ROLE", role: "STUDENT" } })).status()).toBe(200);
    const page = await context.newPage();
    const id = "m4u_p3_int_v1_146";
    await page.goto(topic("substitution") + `?exam=${id}#challenge`);
    const exam = page.locator("#challenge [data-question-viewer]");
    await expect(exam).toHaveAttribute("data-question-id", id);
    await expect(exam.locator(".support-solution")).toBeEmpty();
    await exam.getByRole("button", { name: "I’ve finished on paper" }).click();
    await exam.getByRole("button", { name: "Worked solution", exact: true }).click();
    await expect(exam.locator(".support-solution")).toBeVisible();
    await expect(exam.locator(".support-solution")).toContainText("The transformed integrand is");
  } finally { await context.close(); }
});

test("Integration revision pages print as individual A4 sheets", async ({ page }) => {
  for (const [suffix] of cases) {
    expect((await page.goto(topic(suffix) + "?view=revision"))?.status()).toBe(200);
    const pdf = (await page.pdf({ format: "A4", preferCSSPageSize: true })).toString("latin1");
    expect([...pdf.matchAll(/\/Type\s*\/Page\b/g)], suffix).toHaveLength(1);
    const dimensions = pdf.match(/\/MediaBox\s*\[0 0 ([\d.]+) ([\d.]+)\]/);
    expect(Math.abs(Number(dimensions?.[1]) - 595.28)).toBeLessThan(2);
    expect(Math.abs(Number(dimensions?.[2]) - 841.89)).toBeLessThan(2);
  }
});
test("existing integration quick checks show their two labelled fields", async ({ page }) => {
  const items = [
    ["partial_fractions", "M4U-9709-P3-INT-PF-01-0", "Coefficient a", "Coefficient b"],
    ["substitution", "M4U-9709-P3-INT-SUB-01-0", "Coefficient a", "Exponent n"],
    ["parts", "M4U-9709-P3-INT-PARTS-01-0", "A", "B"],
    ["parts", "M4U-9709-P3-INT-PARTS-01-1", "A", "B"],
  ];
  for (const width of [375, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    for (const [suffix, id, first, second] of items) {
      await page.goto(topic(suffix) + `?item=${id}#practice`);
      const question = page.locator("#practice [data-question-viewer]");
      await expect(question).toHaveAttribute("data-question-id", id);
      await expect(question.getByRole("textbox", { name: first, exact: true })).toBeVisible();
      await expect(question.getByRole("textbox", { name: second, exact: true })).toBeVisible();
      await expect(question.locator(".square-template")).toHaveCount(0);
    }
  }
});
