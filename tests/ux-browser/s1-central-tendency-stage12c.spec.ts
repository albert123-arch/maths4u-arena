import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

const lesson = (suffix: string) => `/courses/maths4u-9709-s1/topics/orig_9709_s1_ct_${suffix}`;
const labs = [
  ["centre_raw", "outlier", "Replacement reading", "80", "Mean", "24"],
  ["coding", "coding", "Coded total", "0", "Original mean", "18"],
  ["frequency", "grouping", "Last reading", "4", "Exact mean", "3.5"],
  ["combining", "weighted", "Group B size", "10", "Overall mean", "70"],
  ["changes", "records", "Correct reading", "19", "Corrected mean", "12"],
] as const;

for (const [suffix, labName, parameter, input, metric, result] of labs) {
  test(`${suffix} opens with an accurate explorer at mobile and desktop widths`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    for (const width of [375, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ colorScheme: width === 375 ? "dark" : "light" });
      expect((await page.goto(lesson(suffix)))?.status()).toBe(200);
      await expect(page.locator("[data-course-reader] h1")).toBeVisible();
      const section = page.locator(`#s1ct-${labName}`);
      const figure = section.locator("figure img").first();
      await figure.scrollIntoViewIfNeeded();
      await expect.poll(() => figure.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
      const lab = section.locator(`[data-mechanics-explorer=s1ct-${labName}]`);
      const reading = lab.getByRole("spinbutton", { name: parameter });
      await reading.fill(input);
      const value = lab.getByRole("status").getByText(metric, { exact: true }).locator("xpath=following-sibling::dd");
      await expect(value).toHaveText(result);
      const image = lab.getByRole("img");
      const measured = () => image.evaluate(node => node.getBoundingClientRect().width);
      const fitted = await measured();
      await lab.getByRole("slider", { name: "Diagram size" }).press("End");
      await expect.poll(measured).toBeGreaterThan(2.8 * fitted);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);
      await reading.fill("");
      await expect(lab.getByRole("status")).toContainText("Enter a whole number");
      await lab.getByRole("button", { name: "Reset explorer" }).click();
      await expect(value).toBeVisible();
      await expect(page.locator(".katex-error")).toHaveCount(0);
    }
    expect(errors).toEqual([]);
  });
}

test("teacher classroom and View as student use the new lesson and kept worked-solution boundary", async ({ browser, baseURL }) => {
  expect(new URL(baseURL!).hostname).toBe("127.0.0.1");
  const account = JSON.parse(await readFile(process.env.ARENA_UX_ACCOUNTS_FILE!, "utf8")).teacher;
  expect(account.username).toMatch(/^stage2\.qa\.teacher\./);
  const context = await browser.newContext({ baseURL, viewport: { width: 375, height: 900 } });
  try {
    const headers = { Origin: baseURL! };
    expect((await context.request.post("/api/auth/login", { headers, data: account })).status()).toBe(200);
    const deck = await context.request.get("/api/teaching/topics/orig_9709_s1_ct_frequency/classroom");
    expect(deck.status()).toBe(200);
    expect((await deck.json()).slides).toContainEqual(expect.objectContaining({ kind: "explorer",
      block: expect.objectContaining({ kind: "centreLab" }) }));
    expect((await context.request.post("/api/view/enter", { headers, data: { mode: "ROLE", role: "STUDENT" } })).status()).toBe(200);
    const page = await context.newPage();
    const id = "S1RD-C02-EXAM-019";
    await page.goto(lesson("frequency") + `?exam=${id}#challenge`);
    const exam = page.locator("#challenge [data-question-viewer]");
    await expect(exam).toHaveAttribute("data-question-id", id);
    await expect(exam.locator(".support-solution")).toBeEmpty();
    await exam.getByRole("button", { name: "I’ve finished on paper" }).click();
    await exam.getByRole("button", { name: "Worked solution", exact: true }).click();
    await expect(exam.locator(".support-solution")).toBeVisible();
    await expect(exam.locator(".support-solution")).toContainText(/midpoint/i);
  } finally { await context.close(); }
});

test("central-tendency revision pages have one A4 page each", async ({ page }) => {
  for (const [suffix] of labs) {
    expect((await page.goto(lesson(suffix) + "?view=revision"))?.status()).toBe(200);
    const pdf = (await page.pdf({ format: "A4", preferCSSPageSize: true })).toString("latin1");
    expect([...pdf.matchAll(/\/Type\s*\/Page\b/g)], suffix).toHaveLength(1);
    const dimensions = pdf.match(/\/MediaBox\s*\[0 0 ([\d.]+) ([\d.]+)\]/);
    expect(Math.abs(Number(dimensions?.[1]) - 595.28)).toBeLessThan(2);
    expect(Math.abs(Number(dimensions?.[2]) - 841.89)).toBeLessThan(2);
  }
});
