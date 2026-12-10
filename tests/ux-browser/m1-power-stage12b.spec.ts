import { readFile } from "node:fs/promises";
import { expect, test, type Browser, type Locator } from "@playwright/test";

const lesson = "orig_9709_m1_energy_power";
const course = "/courses/maths4u-9709-m1";
const route = course + "/topics/" + lesson;
const prefix = "arena9709m1-ch09-";
const reading = (lab: Locator, label: string) => lab.locator("dt").filter({ hasText: new RegExp(`^${label}$`) }).locator("xpath=following-sibling::dd[1]");

async function session(browser: Browser, baseURL: string, role: "student" | "teacher") {
  expect(new URL(baseURL).hostname).toBe("127.0.0.1");
  const account = JSON.parse(await readFile(process.env.ARENA_UX_ACCOUNTS_FILE!, "utf8"))[role];
  expect(account.username).toMatch(new RegExp("^stage2\\.qa\\." + role + "\\."));
  const ctx = await browser.newContext({ baseURL, viewport: { width: 375, height: 900 } });
  expect((await ctx.request.post("/api/auth/login", { headers: { Origin: baseURL }, data: account })).status()).toBe(200);
  return ctx;
}

test("Power keeps the route and existing sections and displays three labs with SVG zoom on mobile and desktop", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  for (const width of [375, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ colorScheme: width === 375 ? "dark" : "light" });
    expect((await page.goto(route))?.status()).toBe(200);
    await expect(page.locator("[data-course-reader] h1")).toHaveText("Average power, driving force and acceleration");
    await expect(page.locator("#average-power-from-work-and-time")).toBeVisible();
    await expect(page.locator("#instantaneous-acceleration")).toBeVisible();
    await expect(page.locator('section[id^="arena9709m1-ch09-module-"]')).toHaveCount(3);
    const labs = page.locator('[data-mechanics-explorer^="m1-power-"]');
    await expect(labs).toHaveCount(3);
    for (const lab of await labs.all()) {
      const figure = lab.getByRole("img");
      await expect(figure).toBeVisible();
      const measure = () => figure.evaluate(svg => svg.getBoundingClientRect().width);
      const fitted = await measure();
      const slider = lab.getByRole("slider", { name: "Diagram size" });
      await slider.press("Home");
      await expect.poll(measure).toBeLessThan(fitted * .3);
      await slider.press("End");
      await expect.poll(measure).toBeGreaterThan(fitted * 2.8);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);
      await lab.getByRole("button", { name: "Fit diagram" }).click();
    }
    await expect(page.locator(".katex-error")).toHaveCount(0);
  }
  expect(errors).toEqual([]);
});

test("learners can test the weighted mean, instantaneous acceleration and downhill balance", async ({ page }) => {
  await page.goto(route + "#" + prefix + "module-01");
  const average = page.locator('[data-mechanics-explorer="m1-power-average"]');
  await expect(reading(average, "Average power")).toHaveText("10 kW");
  await average.getByRole("slider", { name: "First duration (s) slider" }).press("Home");
  await expect(reading(average, "Average power")).toHaveText("7.333 kW");
  await average.getByRole("button", { name: "Reset explorer" }).click();
  await expect(reading(average, "Average power")).toHaveText("10 kW");

  const vehicle = page.locator('[data-mechanics-explorer="m1-power-vehicle"]');
  await expect(reading(vehicle, "Driving force")).toHaveText("600 N");
  await expect(reading(vehicle, "Signed acceleration")).toHaveText("0.25 m/s²");
  await expect(vehicle.getByText("Steady speed: 30 m/s.", { exact: true })).toBeVisible();
  const speed = vehicle.getByRole("spinbutton", { name: "Instantaneous speed (m/s)" });
  await speed.fill("30");
  await expect(reading(vehicle, "Signed acceleration")).toHaveText("0 m/s²");
  await speed.fill("0");
  await expect(vehicle.getByText("At zero speed, the model cannot infer driving force from engine power.")).toBeVisible();
  await expect(reading(vehicle, "Driving force")).toHaveCount(0);
  await speed.fill("20");
  await vehicle.getByRole("spinbutton", { name: "Signed slope angle (°)" }).fill("-5");
  await expect(vehicle.getByText(/cannot sustain a positive steady speed/)).toBeVisible();

  const balance = page.locator('[data-mechanics-explorer="m1-power-balance"]');
  await expect(reading(balance, "Rate of gain of KE")).toHaveText("4 kW");
  await balance.getByRole("spinbutton", { name: "Signed slope angle (°)" }).fill("-5");
  await expect(reading(balance, "Rate of gain of GPE")).toHaveText("-13.94 kW");
  await expect(reading(balance, "Rate of gain of KE")).toHaveText("17.94 kW");
});

test("student practice accepts an exact fractional power or a permitted rounded answer in the requested units", async ({ browser, baseURL }) => {
  const ctx = await session(browser, baseURL!, "student");
  try {
    const page = await ctx.newPage(), id = prefix + "short-001";
    await page.goto(route + "?item=" + id + "#practice");
    const practice = page.locator("#practice [data-question-viewer]");
    await expect(practice).toHaveAttribute("data-question-id", id);
    for (const [answer, correct] of [["2.86 W", false], ["20/7 kW", true], ["2.86", true]] as const) {
      await practice.locator("form").getByRole("textbox").fill(answer);
      const checked = page.waitForResponse(r => r.url().includes("/check") && r.request().method() === "POST");
      await practice.getByRole("button", { name: "Check answer", exact: true }).click();
      expect((await (await checked).json()).correct).toBe(correct);
    }
  } finally { await ctx.close(); }
});

test("Classroom Mode presents a Power lab and View as student reveals written solutions on request", async ({ browser, baseURL }) => {
  const ctx = await session(browser, baseURL!, "teacher");
  try {
    const deck = await ctx.request.get(`/api/teaching/topics/${lesson}/classroom`);
    expect(deck.status()).toBe(200);
    expect((await deck.json()).slides).toContainEqual(expect.objectContaining({
      kind: "explorer", block: expect.objectContaining({ kind: "powerLab" }),
    }));
    const page = await ctx.newPage(), id = prefix + "written-001";
    await page.goto(route + "?exam=" + id + "#challenge");
    expect((await ctx.request.post("/api/view/enter", {
      headers: { Origin: baseURL! }, data: { mode: "ROLE", role: "STUDENT" },
    })).status()).toBe(200);
    await page.reload();
    await expect(page.locator("[data-contextual-tools]")).toHaveCount(0);
    const exam = page.locator("#challenge [data-question-viewer]");
    await expect(exam).toHaveAttribute("data-question-id", id);
    const solution = exam.locator(".support-solution");
    await expect(solution).toBeHidden();
    await expect(solution).toBeEmpty();
    await exam.getByRole("button", { name: "I’ve finished on paper" }).click();
    await exam.getByRole("button", { name: "Worked solution", exact: true }).click();
    await expect(solution).toBeVisible();
    await expect(solution).toContainText("The work is still");
  } finally { await ctx.close(); }
});

test("the Power revision sheet fits A4 and worked steps render without JavaScript", async ({ browser, baseURL }) => {
  const ctx = await browser.newContext({ baseURL, javaScriptEnabled: false, viewport: { width: 375, height: 900 } });
  try {
    const page = await ctx.newPage();
    expect((await page.goto(route))?.status()).toBe(200);
    await expect(page.locator("#notes article[id^='worked-example-']").first().locator("ol li:visible").first()).toBeVisible();
    expect((await page.goto(route + "?view=revision"))?.status()).toBe(200);
    await expect(page.getByRole("rowheader", { name: "Energy rates" })).toBeVisible();
    await expect(page.locator(".katex-error")).toHaveCount(0);
    const result = (await page.pdf({ format: "A4", preferCSSPageSize: true })).toString("latin1");
    expect([...result.matchAll(/\/Type\s*\/Page\b/g)]).toHaveLength(1);
    const box = result.match(/\/MediaBox\s*\[0 0 ([\d.]+) ([\d.]+)\]/);
    expect(Math.abs(Number(box?.[1]) - 595.28)).toBeLessThan(2);
    expect(Math.abs(Number(box?.[2]) - 841.89)).toBeLessThan(2);
    expect((await ctx.request.get("/api/health")).status()).toBe(200);
  } finally { await ctx.close(); }
});
