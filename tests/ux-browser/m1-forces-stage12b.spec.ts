import { readFile } from "node:fs/promises";
import { expect, test, type Browser } from "@playwright/test";
import forces from "../../content/original/9709-m1/forces-and-equilibrium-v1.json";
import dynamics from "../../content/original/9709-m1/newtons-laws-v1.json";

const course = "/courses/" + forces.course.slug;
const topic = (name: string) => "orig_9709_m1_" + name;
const lesson = (name: string) => `${course}/topics/${topic(name)}`;
const modes = ["fbd", "newton", "lift", "resolve", "incline", "strings", "compass", "equilibrium", "drag", "stages", "triangle"];
const written = lesson("forces_force_models") + "?exam=arena9709m1-ch02-exam-003#challenge";

async function session(browser: Browser, baseURL: string, role: "student" | "teacher") {
  expect(new URL(baseURL).hostname).toBe("127.0.0.1");
  const account = JSON.parse(await readFile(process.env.ARENA_UX_ACCOUNTS_FILE!, "utf8"))[role];
  expect(account.username).toMatch(new RegExp("^stage2\\.qa\\." + role + "\\."));
  const ctx = await browser.newContext({ baseURL });
  expect((await ctx.request.post("/api/auth/login", { headers: { Origin: baseURL }, data: account })).status()).toBe(200);
  return ctx;
}

test("slow sign-in cannot discard the first scenario a student chooses", async ({ browser, baseURL }) => {
  const ctx = await session(browser, baseURL!, "student");
  const page = await ctx.newPage();
  let release!: () => void;
  const pending = new Promise<void>(resolve => { release = resolve; });
  try {
    await page.route("**/api/auth/me", async route => { await pending; await route.continue(); });
    await page.goto(lesson("forces_force_models") + "#arena9709m1-ch02-module-02", { waitUntil: "domcontentloaded" });
    const lab = page.locator('[data-mechanics-explorer="force-fbd"]').last();
    await expect(lab).toBeVisible();
    const controls = lab.locator("fieldset > select");
    await controls.scrollIntoViewIfNeeded();
    expect(await controls.evaluate(el => {
      const rect = el.getBoundingClientRect();
      return !!el.closest("[inert]") && document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2) !== el;
    })).toBe(true);
    release();
    // selectOption can dispatch a synthetic change even inside an inert subtree.
    await expect.poll(() => lab.evaluate(el => !!el.closest("[inert]"))).toBe(false);
    const scenario = lab.getByRole("combobox", { name: "Scenario" });
    await scenario.focus();
    await expect(scenario).toBeFocused();
    await scenario.selectOption("slope");
    await expect(scenario).toHaveAccessibleDescription(/parallel to a smooth 30° plane/);
    await expect(scenario).toHaveValue("slope");
  } finally {
    release();
    await ctx.close();
  }
});

test("six Forces lessons, all explorers and lesson tabs render at four widths", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  const featured = [...forces.lessons.slice(0, 3), ...dynamics.lessons.slice(0, 3)];
  for (const width of [375, 390, 768, 1280]) {
    const explorers = new Set<string>();
    await page.setViewportSize({ width, height: 900 });
    for (const target of featured) {
      expect((await page.goto(`${course}/topics/${target.id}`))?.status()).toBe(200);
      await expect(page.locator("[data-course-reader]").getByRole("heading", { name: target.title, exact: true })).toBeVisible();
      await expect(page.locator(".square-nav a")).toHaveCount(5);
      await expect(page.locator("#examples li a").first()).toBeVisible();
      const models = page.locator('[data-mechanics-explorer^="force-"]');
      await expect(models.first()).toBeVisible();
      for (const model of await models.all()) {
        const name = (await model.getAttribute("data-mechanics-explorer"))!;
        explorers.add(name.replace("force-", ""));
        await expect(model.getByRole("img")).toBeVisible();
        await expect(model.getByRole("status")).not.toContainText(/NaN|Infinity/);
      }
      const artwork = page.locator('img[src*="stage12b-forces"]').first();
      await artwork.scrollIntoViewIfNeeded();
      await expect.poll(() => artwork.evaluate((element: HTMLImageElement) => element.naturalWidth)).toBeGreaterThan(0);
      await expect(page.locator(".katex-error")).toHaveCount(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);
    }
    expect([...explorers].sort()).toEqual([...modes].sort());
  }
  for (const pack of [forces, dynamics]) {
    expect((await page.goto(`${course}/chapters/${pack.chapter.slug}`))?.status()).toBe(200);
    await expect(page.locator("[data-course-reader] h1")).toBeVisible();
    await expect(page.locator(`a[href="${course}/topics/${pack.lessons[0].id}"]`).first()).toBeVisible();
  }
  expect((await page.goto("/search?q=" + encodeURIComponent("Resolving forces")))?.status()).toBe(200);
  await expect(page.locator(`a[href="${lesson("forces_resolving_forces")}"]`).first()).toBeVisible();
  expect(errors).toEqual([]);
});

test("explorers respond to keyboard and boundary changes, and the reader supports Board and fullscreen", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(lesson("dyn_vertical") + "#arena9709m1-ch02-module-07");
  const reader = page.locator("[data-course-reader]");
  await page.locator("#notes[data-interactive]").waitFor({ state: "attached" });
  const openMenu = reader.getByRole("button", { name: /Lesson menu$/ });
  const display = page.getByRole("dialog", { name: "Lesson menu" });
  await reader.getByRole("button", { name: "Board", exact: true }).click();
  await expect(reader).toHaveAttribute("data-reader-focus", "true");
  await page.keyboard.press("Escape");
  await expect(reader).not.toHaveAttribute("data-reader-focus", "true");
  await openMenu.click();
  await display.getByRole("button", { name: "Fullscreen", exact: true }).click();
  await expect.poll(() => page.evaluate(() => !!document.fullscreenElement)).toBe(true);
  await openMenu.click();
  await display.getByRole("button", { name: "Exit fullscreen", exact: true }).click();
  await expect.poll(() => page.evaluate(() => !document.fullscreenElement)).toBe(true);
  const lift = page.locator('[data-mechanics-explorer="force-lift"]');
  await lift.getByRole("slider", { name: "Signed lift acceleration (m/s²) slider" }).press("Home");
  await expect(lift.getByRole("status")).toContainText("Contact is lost");
  await lift.getByRole("spinbutton", { name: "Signed lift acceleration (m/s²)" }).fill("-10");
  await expect(lift.getByRole("status")).toContainText("Zero-reaction boundary");
  const drag = page.locator('[data-mechanics-explorer="force-drag"]');
  await drag.getByRole("button", { name: "Show turnaround" }).click();
  await expect(drag.getByRole("status")).toContainText("Turning point");
  await drag.getByRole("slider", { name: "Fraction of motion slider" }).press("End");
  await expect(drag.getByRole("status")).toContainText("Ground reached");
  await page.goto(lesson("forces_force_models") + "#arena9709m1-ch02-module-02");
  const diagram = page.locator('[data-mechanics-explorer="force-fbd"]').last();
  const scenario = diagram.getByRole("combobox", { name: "Scenario" });
  for (const value of ["cart", "lift", "suspended", "table", "drag", "slope"]) {
    await scenario.selectOption(value);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
  }
  await expect(scenario).toHaveAccessibleDescription(/parallel to a smooth 30° plane/);
  await diagram.getByLabel("Weight", { exact: true }).selectOption("270");
  await diagram.getByLabel("Normal reaction", { exact: true }).selectOption("120");
  await diagram.getByLabel("Tension", { exact: true }).selectOption("30");
  await diagram.getByRole("button", { name: "Check diagram" }).click();
  await expect(diagram.getByRole("status")).toContainText("All forces and directions are correct");
  await diagram.getByLabel("Resultant", { exact: true }).selectOption("0");
  await diagram.getByRole("button", { name: "Check diagram" }).click();
  await expect(diagram.getByRole("status")).toContainText("Remove resultant");
});

test("student answer persistence, bookmarks, private solution figure and both question modes", async ({ browser, baseURL }) => {
  const ctx = await session(browser, baseURL!, "student");
  try {
    const page = await ctx.newPage();
    await page.goto(lesson("forces_resolving_forces") + "?item=arena9709m1-ch03-short-034#practice");
    const practice = page.locator("#practice [data-question-viewer]");
    for (const [value, correct] of [["19.2", false], ["7+7*sqrt(3)", true], ["19.1", true]] as const) {
      await practice.locator("form").getByRole("textbox").fill(value);
      const pending = page.waitForResponse(response => response.url().includes("/check") && response.request().method() === "POST");
      await practice.getByRole("button", { name: "Check answer", exact: true }).click();
      expect((await (await pending).json()).correct).toBe(correct);
    }
    await practice.getByRole("button", { name: "Save question" }).click();
    await expect(practice.getByRole("button", { name: "Remove bookmark" })).toBeVisible();
    await page.reload();
    await expect(practice.locator('[aria-current="step"]')).toHaveAttribute("aria-label", /Correct \(automatic check\)/);
    await practice.getByRole("button", { name: "Remove bookmark" }).click();
    await expect(practice.getByRole("button", { name: "Save question" })).toBeVisible();
    await page.goto(written);
    const exam = page.locator("#challenge [data-question-viewer]");
    await expect(exam.getByRole("list", { name: "Marks by part" })).toBeVisible();
    await expect(exam.getByRole("button", { name: "Worked solution", exact: true })).toBeDisabled();
    await exam.getByRole("button", { name: "I’ve finished on paper" }).click();
    await exam.getByRole("button", { name: "Worked solution", exact: true }).click();
    const figure = exam.getByRole("img", { name: "Free-body diagram for the worked solution" });
    await figure.scrollIntoViewIfNeeded();
    await expect.poll(() => figure.evaluate((element: HTMLImageElement) => element.naturalWidth)).toBeGreaterThan(0);
    const granted = new URL(await figure.getAttribute("src") ?? "", baseURL);
    expect(granted.searchParams.has("support")).toBe(true);
    expect((await ctx.request.get(granted.href)).status()).toBe(200);
    await expect.poll(async () => (await ctx.request.get(granted.pathname)).status()).not.toBe(200);
    await exam.locator("summary").filter({ hasText: /^Questions/ }).click();
    await exam.getByRole("button", { name: "All questions" }).click();
    await expect(exam.getByRole("list", { name: "Textbook exercise" }).getByRole("button", { name: /Work on question/ }).first()).toBeVisible();
  } finally {
    await ctx.close();
  }
});

test("Classroom Mode uses a Forces explorer and teacher View as student reveals worked solutions", async ({ browser, baseURL }) => {
  const ctx = await session(browser, baseURL!, "teacher");
  try {
    const response = await ctx.request.get(`/api/teaching/topics/${topic("forces_force_models")}/classroom`);
    expect(response.status()).toBe(200);
    expect((await response.json()).slides).toContainEqual(expect.objectContaining({
      kind: "explorer", block: expect.objectContaining({ kind: "forceLab", lab: "fbd" }),
    }));
    const page = await ctx.newPage();
    await page.goto(written);
    await expect(page.locator("[data-contextual-tools]")).toHaveCount(1);
    expect((await ctx.request.post("/api/view/enter", { headers: { Origin: baseURL! }, data: { mode: "ROLE", role: "STUDENT" } })).status()).toBe(200);
    await page.goto(lesson("forces_force_models") + "?exam=arena9709m1-ch02-exam-004#challenge");
    await expect(page.locator("[data-contextual-tools]")).toHaveCount(0);
    const exam = page.locator("#challenge [data-question-viewer]");
    await exam.getByRole("button", { name: "I’ve finished on paper" }).click();
    await exam.getByRole("button", { name: "Worked solution", exact: true }).click();
    await expect(exam.locator(".support-solution")).toBeVisible();
  } finally {
    await ctx.close();
  }
});
