import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

const topic = (suffix: string) => `/courses/maths4u-9709-s1/topics/orig_9709_s1_norm_${suffix}`;
const cases = [
  ["normal_areas", "areas", "Measurement cutoff", "46", "Lower-tail area", "0.5"],
  ["inverse_normal", "inverse", "Left-tail percentage", "50", "Measurement cutoff", "160"],
  ["normal_models", "counts", "Delivery cutoff (minutes)", "110", "Estimated count", "210"],
  ["binomial_approximation", "correction", "Strict count threshold", "36", "Corrected cutoff", "35.5"],
  ["mixed_inverse", "mixed", "Packet mass cutoff (g)", "250", "One packet qualifies", "0.5"],
] as const;

for (const [suffix, lab, parameter, input, metric, result] of cases) {
  test(`render ${suffix} and verify its model at both target widths`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    for (const width of [375, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      expect((await page.goto(topic(suffix)))?.status()).toBe(200);
      await expect(page.locator("[data-course-reader] h1")).toBeVisible();
      const section = page.locator(`#s1norm-${lab}`);
      const figure = section.locator("figure img").first();
      await figure.scrollIntoViewIfNeeded();
      await expect.poll(() => figure.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
      const model = section.locator(`[data-mechanics-explorer=s1norm-${lab}]`);
      const value = model.getByRole("status").getByText(metric, { exact: true }).locator("xpath=following-sibling::dd");
      const control = model.getByRole("spinbutton", { name: parameter });
      await expect(async () => {
        await control.clear();
        await control.fill(input);
        await expect(value).toHaveText(result, { timeout: 1500 });
      }).toPass({ timeout: 20000 });
      const image = model.getByRole("img");
      const measured = () => image.evaluate(node => node.getBoundingClientRect().width);
      const fitted = await measured();
      await model.getByRole("slider", { name: "Diagram size" }).press("End");
      await expect.poll(measured).toBeGreaterThan(2.8 * fitted);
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
    const deck = await context.request.get("/api/teaching/topics/orig_9709_s1_norm_normal_areas/classroom");
    expect(deck.status()).toBe(200);
    expect((await deck.json()).slides).toContainEqual(expect.objectContaining({ kind: "explorer",
      block: expect.objectContaining({ kind: "normalLab" }) }));
    expect((await context.request.post("/api/view/enter", { headers, data: { mode: "ROLE", role: "STUDENT" } })).status()).toBe(200);
    const page = await context.newPage();
    const id = "S1NORM-BANK-085";
    await page.goto(topic("binomial_approximation") + `?exam=${id}#challenge`);
    const exam = page.locator("#challenge [data-question-viewer]");
    await expect(exam).toHaveAttribute("data-question-id", id);
    await expect(exam.locator(".support-solution")).toBeEmpty();
    await exam.getByRole("button", { name: "I’ve finished on paper" }).click();
    await exam.getByRole("button", { name: "Worked solution", exact: true }).click();
    await expect(exam.locator(".support-solution")).toBeVisible();
    const diagram = exam.locator(".support-solution img").first();
    await diagram.scrollIntoViewIfNeeded();
    await expect.poll(() => diagram.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  } finally { await context.close(); }
});

test("normal revision pages print as individual A4 sheets", async ({ page }) => {
  for (const [suffix] of cases) {
    expect((await page.goto(topic(suffix) + "?view=revision"))?.status()).toBe(200);
    const pdf = (await page.pdf({ format: "A4", preferCSSPageSize: true })).toString("latin1");
    expect([...pdf.matchAll(/\/Type\s*\/Page\b/g)], suffix).toHaveLength(1);
    const dimensions = pdf.match(/\/MediaBox\s*\[0 0 ([\d.]+) ([\d.]+)\]/);
    expect(Math.abs(Number(dimensions?.[1]) - 595.28)).toBeLessThan(2);
    expect(Math.abs(Number(dimensions?.[2]) - 841.89)).toBeLessThan(2);
  }
});
