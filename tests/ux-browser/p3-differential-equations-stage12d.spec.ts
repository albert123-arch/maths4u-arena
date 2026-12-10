import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

const topic = (suffix: string) => `/courses/maths4u-9709-p3/topics/orig_9709_p3_de_${suffix}`;
const sections = {
  forming: ["formulation"],
  general: ["family"],
  separation: ["separation", "stocks"],
  particular: ["particular"],
  interpretation: ["limits", "geometry"],
} as const;
const models = new Map<string, [string, string, string, string]>([
  ["family", ["Integration constant C", "0", "Equilibrium solution", "Yes"]],
  ["limits", ["Target temperature (°C)", "18", "Time (minutes)", "No finite time"]],
  ["stocks", ["Elapsed time (hours)", "0", "Output", "0"]],
  ["geometry", ["Elapsed time (seconds)", "4", "Depth (cm)", "0"]],
]);

for (const [suffix, chapterSections] of Object.entries(sections)) {
  test(`check the ${suffix} notes and models at 375 and 1280 pixels`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    for (const width of [375, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      expect((await page.goto(topic(suffix)))?.status()).toBe(200);
      await expect(page.locator("[data-course-reader] h1")).toBeVisible();
      for (const name of chapterSections) {
        const section = page.locator(`#p3-differential-equations-${name}`);
        const figure = section.locator("figure img").first();
        await figure.scrollIntoViewIfNeeded();
        await expect.poll(() => figure.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
        const scenario = models.get(name);
        if (scenario) {
          const [parameter, input, metric, result] = scenario;
          const model = section.locator(`[data-mechanics-explorer=p3-differential-equations-${name}]`);
          const value = model.getByRole("status").getByText(metric, { exact: true }).locator("xpath=following-sibling::dd");
          const control = model.getByRole("spinbutton", { name: parameter });
          await expect(async () => {
            await control.clear();
            await control.fill(input);
            await expect(value).toHaveText(result, { timeout: 1500 });
          }).toPass({ timeout: 20000 });
          const measured = () => model.getByRole("img").evaluate(node => node.getBoundingClientRect().width);
          const fitted = await measured();
          await model.getByRole("slider", { name: "Diagram size" }).press("End");
          await expect.poll(measured).toBeGreaterThan(2.8 * fitted);
        }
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
    const deck = await context.request.get("/api/teaching/topics/orig_9709_p3_de_general/classroom");
    expect(deck.status()).toBe(200);
    expect((await deck.json()).slides).toContainEqual(expect.objectContaining({ kind: "explorer",
      block: expect.objectContaining({ kind: "differentialEquationsLab" }) }));
    expect((await context.request.post("/api/view/enter", { headers, data: { mode: "ROLE", role: "STUDENT" } })).status()).toBe(200);
    const page = await context.newPage();
    const id = "P3-C10-EXAM-007";
    await page.goto(topic("general") + `?exam=${id}#challenge`);
    const exam = page.locator("#challenge [data-question-viewer]");
    await expect(exam).toHaveAttribute("data-question-id", id);
    await expect(exam.locator(".support-solution")).toBeEmpty();
    await exam.getByRole("button", { name: "I’ve finished on paper" }).click();
    await exam.getByRole("button", { name: "Worked solution", exact: true }).click();
    await expect(exam.locator(".support-solution")).toBeVisible();
    await expect(exam.locator(".support-solution")).toContainText("gives the constant solution directly");
  } finally { await context.close(); }
});

test("Differential equations revision pages print as individual A4 sheets", async ({ page }) => {
  for (const suffix of Object.keys(sections)) {
    expect((await page.goto(topic(suffix) + "?view=revision"))?.status()).toBe(200);
    const pdf = (await page.pdf({ format: "A4", preferCSSPageSize: true })).toString("latin1");
    expect([...pdf.matchAll(/\/Type\s*\/Page\b/g)], suffix).toHaveLength(1);
    const dimensions = pdf.match(/\/MediaBox\s*\[0 0 ([\d.]+) ([\d.]+)\]/);
    expect(Math.abs(Number(dimensions?.[1]) - 595.28)).toBeLessThan(2);
    expect(Math.abs(Number(dimensions?.[2]) - 841.89)).toBeLessThan(2);
  }
});
