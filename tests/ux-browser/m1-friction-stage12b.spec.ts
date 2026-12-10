import { readFile } from "node:fs/promises";
import { expect, test, type Browser } from "@playwright/test";

const course = "/courses/maths4u-9709-m1";
const topic = (name: string) => "orig_9709_m1_" + name;
const lesson = (name: string) => `${course}/topics/${topic(name)}`;
const rough = lesson("forces_rough_equilibrium");
const range = lesson("forces_equilibrium_ranges");
const incline = lesson("dyn_incline");

async function session(browser: Browser, baseURL: string, role: "student" | "teacher") {
  expect(new URL(baseURL).hostname).toBe("127.0.0.1");
  const account = JSON.parse(await readFile(process.env.ARENA_UX_ACCOUNTS_FILE!, "utf8"))[role];
  expect(account.username).toMatch(new RegExp("^stage2\\.qa\\." + role + "\\."));
  const ctx = await browser.newContext({ baseURL });
  expect((await ctx.request.post("/api/auth/login", { headers: { Origin: baseURL }, data: account })).status()).toBe(200);
  return ctx;
}

test("all ten Friction modules and eight labs open at four viewport widths", async ({ page }) => {
  const modes = ["static", "ramp", "contact", "pushpull", "range", "return", "wire", "multi"];
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  for (const width of [375, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    const seen = new Set<string>();
    let modules = 0;
    for (const route of [rough, range, incline]) {
      expect((await page.goto(route))?.status()).toBe(200);
      await expect(page.locator("[data-course-reader] h1")).toBeVisible();
      await expect(page.locator(".square-nav a")).toHaveCount(5);
      const models = page.locator('[data-mechanics-explorer^="friction-"]');
      await expect(models.first()).toBeVisible();
      for (const model of await models.all()) {
        seen.add((await model.getAttribute("data-mechanics-explorer"))!.replace("friction-", ""));
        await expect(model.getByRole("img").first()).toBeVisible();
        await expect(model.getByRole("status").first()).not.toContainText(/NaN|Infinity/);
      }
      modules += await page.locator('section[id^="arena9709m1-ch04-module-"]').count();
      const figure = page.locator('img[src*="stage12b-friction"]').first();
      await figure.scrollIntoViewIfNeeded();
      await expect.poll(() => figure.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
      if (width === 375 && route === rough) {
        const zoom = page.locator("[data-diagram-zoom]").filter({ has: page.locator('img[src*="stage12b-friction"]') }).first();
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
    expect([...seen].sort()).toEqual([...modes].sort());
    expect(modules).toBe(10);
  }
  await page.goto("/search?q=" + encodeURIComponent("Rough equilibrium"));
  await expect(page.locator(`a[href="${rough}"]`).first()).toBeVisible();
  await page.goto(lesson("forces_force_models") + "?exam=arena9709m1-ch02-exam-003#challenge");
  await expect(page.locator("#challenge [data-question-viewer]")).toHaveAttribute("data-question-id", "arena9709m1-ch02-exam-003");
  expect(errors).toEqual([]);
});

test("keyboard controls, friction boundaries, diagrams and motion graphs", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(rough + "#arena9709m1-ch04-module-01");
  const display = page.locator("[data-course-reader]").getByRole("group", { name: "Reading display" });
  await display.getByRole("button", { name: "Focus mode", exact: true }).click();
  await expect(page.locator("[data-course-reader]")).toHaveAttribute("data-reader-focus", "true");
  await page.keyboard.press("Escape");
  await display.getByRole("button", { name: "Fullscreen", exact: true }).click();
  await expect.poll(() => page.evaluate(() => !!document.fullscreenElement)).toBe(true);
  await display.getByRole("button", { name: "Exit fullscreen", exact: true }).click();
  const staticLab = page.locator('[data-mechanics-explorer="friction-static"]');
  await staticLab.getByRole("spinbutton", { name: "Applied force (N)" }).fill("40");
  await expect(staticLab.getByRole("status")).toContainText("Limiting equilibrium");
  await staticLab.getByRole("slider", { name: "Signed velocity (m/s) slider" }).press("Home");
  await expect(staticLab.getByRole("status")).toContainText("Signed friction 40 N");
  const wire = page.locator('[data-mechanics-explorer="friction-wire"]');
  await wire.getByRole("spinbutton", { name: "Tension (N)" }).fill("300");
  await expect(wire.getByRole("status")).toContainText("Downwards");
  await expect(wire.getByRole("img", { name: "Equilibrium range on a number line" })).toBeVisible();
  const contact = page.locator('[data-mechanics-explorer="friction-contact"]').first();
  await contact.getByText("Build a free-body diagram", { exact: true }).click();
  await contact.getByRole("button", { name: "Check diagram" }).click();
  await expect(contact.getByRole("status").last()).toContainText("Include weight");
  for (const [label, value] of [["Weight", "270"], ["Normal reaction", "90"], ["Friction", "180"], ["Applied pull", "30"]]) {
    await contact.getByLabel(label, { exact: true }).selectOption(value);
  }
  await contact.getByRole("button", { name: "Check diagram" }).click();
  await expect(contact.getByRole("status").last()).toContainText("All forces and directions are correct");
  await contact.getByLabel("Resultant", { exact: true }).selectOption("0");
  await contact.getByLabel("Friction", { exact: true }).selectOption("0");
  await contact.getByRole("button", { name: "Check diagram" }).click();
  await expect(contact.getByRole("status").last()).toContainText("Remove resultant");
  await expect(contact.getByRole("status").last()).toContainText("Check the direction of friction");

  await page.goto(incline + "#arena9709m1-ch04-module-08");
  const returnLab = page.locator('[data-mechanics-explorer="friction-return"]');
  await returnLab.getByRole("spinbutton", { name: "Coefficient of friction" }).fill("1");
  await returnLab.getByRole("button", { name: "Show phase boundary" }).click();
  await expect(returnLab.getByRole("status").last()).toContainText("At rest");
  await returnLab.getByRole("combobox", { name: "Graph" }).selectOption("acceleration");
  await expect(returnLab.getByRole("img", { name: "Acceleration (m/s²) against time" })).toBeVisible();
  await returnLab.getByRole("spinbutton", { name: "Coefficient of friction" }).fill("0.01");
  await returnLab.getByRole("spinbutton", { name: "Slope angle (°)" }).fill("1");
  await returnLab.getByRole("button", { name: "Show phase boundary" }).click();
  await expect(returnLab.getByRole("status").last()).toContainText("Turning point");
  const multi = page.locator('[data-mechanics-explorer="friction-multi"]');
  await multi.getByRole("spinbutton", { name: "Coefficient of friction" }).fill("0");
  await expect(multi.getByRole("status").first()).toContainText("No finite stop");
  await multi.getByRole("button", { name: "Play", exact: true }).click();
  await expect.poll(async () => Number(await multi.getByRole("slider", { name: "Fraction of motion", exact: true }).inputValue())).toBeGreaterThan(0);
  await multi.getByRole("button", { name: "Pause", exact: true }).click();
  await multi.getByRole("combobox", { name: "Scenario" }).selectOption("surface");
  await multi.getByRole("spinbutton", { name: "Initial speed (m/s)" }).fill("2");
  await expect(multi.getByRole("status").first()).toContainText("stops on the first surface");
});

test("interval grading, bookmark persistence and written solution in student view", async ({ browser, baseURL }) => {
  const ctx = await session(browser, baseURL!, "student");
  try {
    const page = await ctx.newPage();
    await page.goto(rough + "?item=arena9709m1-ch04-short-033#practice");
    const practice = page.locator("#practice [data-question-viewer]");
    for (const [answer, correct] of [["[0,50]", false], ["0<=P<50 or P>=250", false], ["0<=P<=50 or P>=250", true]] as const) {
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
    await page.goto(rough + "?exam=arena9709m1-ch04-exam-003#challenge");
    const exam = page.locator("#challenge [data-question-viewer]");
    await expect(exam.getByRole("list", { name: "Marks by part" })).toBeVisible();
    await exam.getByRole("button", { name: "I’ve finished on paper" }).click();
    await exam.getByRole("button", { name: "Worked solution", exact: true }).click();
    const figure = exam.getByRole("img", { name: "Free-body diagram for the worked solution" });
    await figure.scrollIntoViewIfNeeded();
    await expect.poll(() => figure.evaluate((element: HTMLImageElement) => element.naturalWidth)).toBeGreaterThan(0);
    await exam.getByRole("button", { name: "All questions" }).click();
    await expect(exam.getByRole("list", { name: "Textbook exercise" })).toBeVisible();
  } finally { await ctx.close(); }
});

test("teacher decks use Friction labs and View as student reveals the authored solution", async ({ browser, baseURL }) => {
  const ctx = await session(browser, baseURL!, "teacher");
  try {
    for (const id of ["forces_rough_equilibrium", "forces_equilibrium_ranges", "dyn_incline"]) {
      const deck = await ctx.request.get(`/api/teaching/topics/${topic(id)}/classroom`);
      expect(deck.status()).toBe(200);
      expect((await deck.json()).slides).toContainEqual(expect.objectContaining({
        kind: "explorer", block: expect.objectContaining({ kind: "frictionLab" }),
      }));
    }
    const page = await ctx.newPage();
    await page.goto(range + "?exam=arena9709m1-ch04-exam-004#challenge");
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
