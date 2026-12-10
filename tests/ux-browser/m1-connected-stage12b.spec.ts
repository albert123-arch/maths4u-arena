import { readFile } from "node:fs/promises";
import { expect, test, type Browser } from "@playwright/test";

const course = "/courses/maths4u-9709-m1";
const topic = (name: string) => "orig_9709_m1_" + name;
const lesson = (name: string) => `${course}/topics/${topic(name)}`;
const connections = lesson("dyn_connections");
const pulleys = lesson("dyn_pulleys");
const vertical = lesson("dyn_vertical");
const forceModels = lesson("forces_force_models");

async function session(browser: Browser, baseURL: string, role: "student" | "teacher") {
  expect(new URL(baseURL).hostname).toBe("127.0.0.1");
  const account = JSON.parse(await readFile(process.env.ARENA_UX_ACCOUNTS_FILE!, "utf8"))[role];
  expect(account.username).toMatch(new RegExp("^stage2\\.qa\\." + role + "\\."));
  const ctx = await browser.newContext({ baseURL });
  expect((await ctx.request.post("/api/auth/login", { headers: { Origin: baseURL }, data: account })).status()).toBe(200);
  return ctx;
}

test("the twelve modules and nine connected-particle explorers render at four viewport widths", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  for (const width of [375, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    let modules = 0;
    const seen = new Set<string>();
    for (const route of [forceModels, connections, pulleys, vertical]) {
      expect((await page.goto(route))?.status()).toBe(200);
      await expect(page.locator("[data-course-reader] h1")).toBeVisible();
      await expect(page.locator(".square-nav a")).toHaveCount(5);
      modules += await page.locator('section[id^="arena9709m1-ch05-module-"]').count();
      const labs = page.locator('[data-mechanics-explorer^="connected-"]');
      await expect(labs.first()).toBeVisible();
      for (const lab of await labs.all()) {
        seen.add((await lab.getAttribute("data-mechanics-explorer"))!);
        await expect(lab.getByRole("img").first()).toBeVisible();
        await expect(lab.getByRole("status").first()).not.toContainText(/NaN|Infinity/);
      }
      const figure = page.locator('img[src*="stage12b-connected"]').first();
      await figure.scrollIntoViewIfNeeded();
      await expect.poll(() => figure.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
      if (width === 375 && route === pulleys) {
        const zoom = page.locator("[data-diagram-zoom]").filter({ has: page.locator('img[src*="stage12b-connected"]') }).first();
        const slider = zoom.getByRole("slider", { name: "Diagram size" });
        const measure = () => figure.evaluate(img => img.getBoundingClientRect().width);
        const fitted = await measure();
        await slider.press("Home");
        await expect.poll(measure).toBeLessThan(fitted * 0.3);
        await slider.press("End");
        await expect.poll(measure).toBeGreaterThan(fitted * 2.8);
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);
        await zoom.getByRole("button", { name: "Fit diagram" }).click();
      }
      await expect(page.locator(".katex-error")).toHaveCount(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);
    }
    expect(seen.size).toBe(9);
    expect(modules).toBe(12);
  }
  await page.goto("/search?q=" + encodeURIComponent("Connected particles"));
  await expect(page.locator(`a[href="${connections}"]`).first()).toBeVisible();
  expect(errors).toEqual([]);
});

test("connected-particle controls expose slack, equilibrium, independent tensions and exact phase boundaries", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(connections + "#arena9709m1-ch05-module-04");
  const display = page.locator("[data-course-reader]").getByRole("group", { name: "Reading display" });
  await display.getByRole("button", { name: "Focus mode", exact: true }).click();
  await expect(page.locator("[data-course-reader]")).toHaveAttribute("data-reader-focus", "true");
  await page.keyboard.press("Escape");
  await display.getByRole("button", { name: "Fullscreen", exact: true }).click();
  await expect.poll(() => page.evaluate(() => !!document.fullscreenElement)).toBe(true);
  await display.getByRole("button", { name: "Exit fullscreen", exact: true }).click();
  const tow = page.locator('[data-mechanics-explorer="connected-car-trailer"]').last();
  await tow.getByRole("slider", { name: "Signed drive or braking force (N) slider" }).press("Home");
  await expect(tow.getByRole("status")).toContainText("Thrust");
  await tow.getByRole("combobox", { name: "Connector" }).selectOption("rope");
  await tow.getByRole("spinbutton", { name: "Signed drive or braking force (N)" }).fill("-100");
  await expect(tow.getByRole("status")).toContainText("Slack");
  await expect(tow.getByRole("status")).toContainText("Acceleration of B");
  const train = page.locator('[data-mechanics-explorer="connected-train-couplings"]');
  await train.getByRole("combobox", { name: "Coupling under study" }).selectOption("bc");
  await expect(train.getByRole("status")).toContainText("B–C coupling");
  await expect(train.getByText("The trailing subsystem comprises C.")).toBeVisible();

  await page.goto(pulleys + "#arena9709m1-ch05-module-10");
  const fixed = page.locator('[data-mechanics-explorer="connected-inclined-pulley"]').first();
  await fixed.getByRole("spinbutton", { name: "Mass A (kg)" }).fill("10");
  await fixed.getByRole("spinbutton", { name: "Mass B (kg)" }).fill("4");
  await fixed.getByRole("spinbutton", { name: "Coefficient of friction", exact: true }).fill("0.4");
  await expect(fixed.getByRole("status")).toContainText("Limiting equilibrium");
  const three = page.locator('[data-mechanics-explorer="connected-three-particles"]');
  await expect(three.getByRole("status")).toContainText("Tension in the second string");
  const changes = page.locator('[data-mechanics-explorer="connected-constraint-changes"]');
  await expect(changes.getByRole("status").first()).toContainText("Floor impact");
  await changes.getByRole("combobox", { name: "Particle shown" }).selectOption("b");
  await changes.getByRole("button", { name: "Show phase boundary" }).click();
  await expect(changes.getByRole("status").last()).toContainText(/Independent motion.* · 2 m · 0 m\/s · 0 m\/s²/);
  await changes.getByRole("combobox", { name: "First planned event" }).selectOption("cut");
  await changes.getByRole("button", { name: "Show phase boundary" }).click();
  await expect(changes.getByRole("status").last()).toContainText("string cut");
  await changes.getByRole("combobox", { name: "Graph" }).selectOption("acceleration");
  await expect(changes.getByRole("img", { name: "Acceleration (m/s²) against time" })).toBeVisible();
  const motionSlider = changes.getByRole("slider", { name: "Fraction of motion" });
  const startingFraction = Number(await motionSlider.inputValue());
  await changes.getByRole("button", { name: "Play", exact: true }).click();
  await expect.poll(async () => Number(await motionSlider.inputValue())).toBeGreaterThan(startingFraction);
  await changes.getByRole("button", { name: "Pause", exact: true }).click();
  await changes.getByRole("spinbutton", { name: "Mass A (kg)" }).fill("15");
  await changes.getByRole("spinbutton", { name: "Mass B (kg)" }).fill("40");
  await changes.getByRole("spinbutton", { name: "Coefficient of friction" }).fill("2");
  await changes.getByRole("combobox", { name: "Particle shown" }).selectOption("b");
  await changes.getByRole("slider", { name: "Fraction of motion" }).press("End");
  await expect(changes.getByRole("status").last()).toContainText(/At rest.* · 2 m · 0 m\/s · 0 m\/s²/);
});

test("students can grade exact and rounded answers and open statement and solution diagrams", async ({ browser, baseURL }) => {
  const ctx = await session(browser, baseURL!, "student");
  try {
    const page = await ctx.newPage();
    await page.goto(pulleys + "?item=arena9709m1-ch05-short-026#practice");
    const practice = page.locator("#practice [data-question-viewer]");
    for (const [answer, correct] of [["124", false], ["616/5", true], ["123", true]] as const) {
      await practice.locator("form").getByRole("textbox").fill(answer);
      const checked = page.waitForResponse(response => response.url().includes("/check") && response.request().method() === "POST");
      await practice.getByRole("button", { name: "Check answer", exact: true }).click();
      expect((await (await checked).json()).correct).toBe(correct);
    }
    await practice.getByRole("button", { name: "Save question" }).click();
    await expect(practice.getByRole("button", { name: "Remove bookmark" })).toBeVisible();
    await page.reload();
    await expect(practice.locator('[aria-current="step"]')).toHaveAttribute("aria-label", /Correct \(automatic check\)/);
    await practice.getByRole("button", { name: "Remove bookmark" }).click();
    await expect(practice.getByRole("button", { name: "Save question" })).toBeVisible();
    const exam = page.locator("#challenge [data-question-viewer]");
    await page.goto(pulleys + "?exam=arena9709m1-ch05-exam-017#challenge");
    await expect(exam).toHaveAttribute("data-question-id", "arena9709m1-ch05-exam-017");
    const statement = exam.getByRole("img", { name: "Diagram for the question" });
    await expect(statement).toBeVisible();
    await expect.poll(() => statement.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
    await page.goto(pulleys + "?exam=arena9709m1-ch05-exam-034#challenge");
    await expect(exam.getByRole("list", { name: "Marks by part" })).toBeVisible();
    await exam.getByRole("button", { name: "I’ve finished on paper" }).click();
    await exam.getByRole("button", { name: "Worked solution", exact: true }).click();
    const figure = exam.getByRole("img", { name: "Free-body diagram for the worked solution" });
    await figure.scrollIntoViewIfNeeded();
    await expect.poll(() => figure.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
    const granted = new URL((await figure.getAttribute("src"))!, baseURL);
    expect(granted.searchParams.has("support")).toBe(true);
    expect((await ctx.request.get(granted.pathname)).status()).not.toBe(200);
    await exam.getByRole("button", { name: "All questions" }).click();
    await expect(exam.getByRole("list", { name: "Textbook exercise" })).toBeVisible();
  } finally { await ctx.close(); }
});

test("Classroom Mode adds connected-particle explorers and View as student shows working", async ({ browser, baseURL }) => {
  const ctx = await session(browser, baseURL!, "teacher");
  try {
    for (const id of ["forces_force_models", "dyn_connections", "dyn_pulleys", "dyn_vertical"]) {
      const response = await ctx.request.get(`/api/teaching/topics/${topic(id)}/classroom`);
      expect(response.status()).toBe(200);
      expect((await response.json()).slides).toContainEqual(expect.objectContaining({
        kind: "explorer", block: expect.objectContaining({ kind: "connectedLab" }),
      }));
    }
    const page = await ctx.newPage();
    await page.goto(pulleys + "?exam=arena9709m1-ch05-exam-017#challenge");
    await expect(page.locator("[data-contextual-tools]")).toHaveCount(1);
    expect((await ctx.request.post("/api/view/enter", { headers: { Origin: baseURL! }, data: { mode: "ROLE", role: "STUDENT" } })).status()).toBe(200);
    await page.reload();
    await expect(page.locator("[data-contextual-tools]")).toHaveCount(0);
    const exam = page.locator("#challenge [data-question-viewer]");
    await exam.getByRole("button", { name: "I’ve finished on paper" }).click();
    await exam.getByRole("button", { name: "Worked solution", exact: true }).click();
    await expect(exam.locator(".support-solution")).toBeVisible();
  } finally { await ctx.close(); }
});
