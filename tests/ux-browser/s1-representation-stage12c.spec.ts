import { readFile } from "node:fs/promises";
import { expect, test, type Browser } from "@playwright/test";

const course = "/courses/maths4u-9709-s1";
const topic = (key: string) => course + "/topics/orig_9709_s1_rep_" + key;
const lessons = [
  ["stem_reading", "stem", ["1 3 3", "8", "0", "6"]],
  ["stem_comparison", "comparison", ["6 4 1", "0 7 8", "6 1", "2 9"]],
  ["histograms", "histogram", ["2", "5", "12/5"]],
  ["cumulative", "cumulative", ["0", "8", "38", "62"]],
  ["boxplots", "box", ["2", "3.5", "8", "12", "16"]],
] as const;

async function session(browser: Browser, baseURL: string, role: "teacher" | "student") {
  expect(new URL(baseURL).hostname).toBe("127.0.0.1");
  const account = JSON.parse(await readFile(process.env.ARENA_UX_ACCOUNTS_FILE!, "utf8"))[role];
  expect(account.username).toMatch(new RegExp("^stage2\\.qa\\." + role + "\\."));
  const context = await browser.newContext({ baseURL, viewport: { width: 375, height: 900 } });
  expect((await context.request.post("/api/auth/login", { headers: { Origin: baseURL }, data: account })).status()).toBe(200);
  return context;
}

for (const [lesson, name, values] of lessons) {
  test(`${lesson} works at desktop and mobile widths with accurate construction feedback`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    for (const width of [375, 1280]) {
      await page.setViewportSize({ width, height: 880 });
      await page.emulateMedia({ colorScheme: width === 375 ? "dark" : "light" });
      expect((await page.goto(topic(lesson)))?.status()).toBe(200);
      await expect(page.locator("[data-course-reader] h1")).toBeVisible();
      const section = page.locator('section[id^="s1rd-"]').first();
      const asset = section.locator("figure img").first();
      await asset.scrollIntoViewIfNeeded();
      await expect.poll(() => asset.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);
      const lab = page.locator(`[data-mechanics-explorer="s1rd-${name}"]`);
      await lab.getByRole("button", { name: "Check construction" }).click();
      await expect(lab.getByRole("status").last()).not.toHaveText(/Correct/);
      for (const [index, value] of values.entries()) await lab.getByRole("textbox").nth(index).fill(value);
      if (name !== "stem" && name !== "comparison") {
        await lab.getByRole("button", { name: "Check construction" }).click();
        await expect(lab.getByText(/Check the axis labels/)).toBeVisible();
        await lab.getByRole("textbox", { name: "Horizontal axis" }).fill("Time (min)");
        if (name !== "box") await lab.getByRole("textbox", { name: "Vertical axis" }).fill(name === "histogram" ? "Frequency density" : "Cumulative frequency");
        const svg = lab.getByRole("img");
        const widthOf = () => svg.evaluate(node => node.getBoundingClientRect().width);
        const fitted = await widthOf();
        await lab.getByRole("slider", { name: "Diagram size" }).press("Home");
        await expect.poll(widthOf).toBeLessThan(.30 * fitted);
        await lab.getByRole("slider", { name: "Diagram size" }).press("End");
        await expect.poll(widthOf).toBeGreaterThan(2.8 * fitted);
      }
      await lab.getByRole("button", { name: "Check construction" }).click();
      await expect(lab.getByText("Correct. Your construction matches the data.")).toBeVisible();
      const reset = lab.getByRole("button", { name: "Reset explorer" });
      await reset.focus();
      await reset.press("Enter");
      await expect(lab.getByRole("textbox").first()).toHaveValue("");
      await expect(page.locator(".katex-error")).toHaveCount(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);
    }
    expect(errors).toEqual([]);
  });
}

test("student grading accepts exact and 3 s.f. answers using the existing S1 precision policy", async ({ browser, baseURL }) => {
  const context = await session(browser, baseURL!, "student");
  try {
    const page = await context.newPage();
    const id = "S1RD-C01-SHORT-011";
    await page.goto(topic("cumulative") + `?item=${id}#practice`);
    const practice = page.locator("#practice [data-question-viewer]");
    await expect(practice).toHaveAttribute("data-question-id", id);
    for (const [value, correct] of [["23.2", false], ["93/4", true], ["23.3", true]] as const) {
      await practice.locator("form").getByRole("textbox").fill(value);
      const checked = page.waitForResponse(r => r.url().includes("/check") && r.request().method() === "POST");
      await practice.getByRole("button", { name: "Check answer", exact: true }).click();
      expect((await (await checked).json()).correct).toBe(correct);
    }
  } finally { await context.close(); }
});

test("Classroom Mode and View as student keep the written solution available on request", async ({ browser, baseURL }) => {
  const context = await session(browser, baseURL!, "teacher");
  try {
    const response = await context.request.get("/api/teaching/topics/orig_9709_s1_rep_histograms/classroom");
    expect(response.status()).toBe(200);
    expect((await response.json()).slides).toContainEqual(expect.objectContaining({ kind: "explorer",
      block: expect.objectContaining({ kind: "representationLab" }) }));
    const page = await context.newPage();
    const id = "S1RD-C01-EXAM-006";
    await page.goto(topic("histograms") + `?exam=${id}#challenge`);
    const entered = await context.request.post("/api/view/enter", { headers: { Origin: baseURL! }, data: { mode: "ROLE", role: "STUDENT" } });
    expect(entered.status()).toBe(200);
    await page.reload();
    const exam = page.locator("#challenge [data-question-viewer]");
    await expect(exam).toHaveAttribute("data-question-id", id);
    const solution = exam.locator(".support-solution");
    await expect(solution).toBeHidden();
    await expect(solution).toBeEmpty();
    await exam.getByRole("button", { name: "I’ve finished on paper" }).click();
    await exam.getByRole("button", { name: "Worked solution", exact: true }).click();
    await expect(solution).toContainText("Densities are");
    const image = solution.locator("img").first();
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
  } finally { await context.close(); }
});

test("each Chapter 1 revision page prints on one A4 sheet", async ({ page }) => {
  for (const [lesson] of lessons) {
    expect((await page.goto(topic(lesson) + "?view=revision"))?.status()).toBe(200);
    await expect(page.locator(".katex-error")).toHaveCount(0);
    const pdf = (await page.pdf({ format: "A4", preferCSSPageSize: true })).toString("latin1");
    expect([...pdf.matchAll(/\/Type\s*\/Page\b/g)], lesson).toHaveLength(1);
    const dimensions = pdf.match(/\/MediaBox\s*\[0 0 ([\d.]+) ([\d.]+)\]/);
    expect(Math.abs(Number(dimensions?.[1]) - 595.28)).toBeLessThan(2);
    expect(Math.abs(Number(dimensions?.[2]) - 841.89)).toBeLessThan(2);
  }
});
