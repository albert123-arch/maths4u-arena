import { readFile } from "node:fs/promises";
import { expect, test, type Browser } from "@playwright/test";

const course = "/courses/maths4u-9709-m1";
const topic = (name: string) => "orig_9709_m1_kin_" + name;
const route = (name: string) => `${course}/topics/${topic(name)}`;
const anchor = (index: number) => `#arena9709m1-ch06-module-${String(index).padStart(2, "0")}`;

async function session(browser: Browser, baseURL: string, role: "student" | "teacher") {
  expect(new URL(baseURL).hostname).toBe("127.0.0.1");
  const account = JSON.parse(await readFile(process.env.ARENA_UX_ACCOUNTS_FILE!, "utf8"))[role];
  expect(account.username).toMatch(new RegExp("^stage2\\.qa\\." + role + "\\."));
  const ctx = await browser.newContext({ baseURL, viewport: { width: 375, height: 900 } });
  expect((await ctx.request.post("/api/auth/login", { headers: { Origin: baseURL }, data: account })).status()).toBe(200);
  return ctx;
}

test("General Motion preserves the reader layout and renders twelve modules, nine labs and SVG zoom", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  for (const width of [375, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ colorScheme: width === 375 ? "dark" : "light" });
    const labs = new Set<string>();
    let modules = 0;
    for (const name of ["variable", "piecewise"]) {
      expect((await page.goto(route(name)))?.status()).toBe(200);
      await expect(page.locator("[data-course-reader] h1")).toBeVisible();
      modules += await page.locator('section[id^="arena9709m1-ch06-module-"]').count();
      for (const lab of await page.locator('[data-mechanics-explorer^="general-motion-"]').all()) {
        labs.add((await lab.getAttribute("data-mechanics-explorer"))!);
        await expect(lab.getByRole("img").first()).toBeVisible();
        await expect(lab.locator("[data-motion-readout]")).not.toContainText(/NaN|Infinity/);
      }
      const figure = page.locator('img[src*="stage12b-general-motion/module"]').first();
      await figure.scrollIntoViewIfNeeded();
      await expect.poll(() => figure.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
      const zoom = page.locator("[data-diagram-zoom]").filter({ has: page.locator('img[src*="stage12b-general-motion/module"]') }).first();
      const slider = zoom.getByRole("slider", { name: "Diagram size" });
      const measure = () => figure.evaluate(img => img.getBoundingClientRect().width);
      const fitted = await measure();
      await slider.press("Home");
      await expect.poll(measure).toBeLessThan(fitted * .3);
      await slider.press("End");
      await expect.poll(measure).toBeGreaterThan(fitted * 2.8);
      await zoom.getByRole("button", { name: "Fit diagram" }).click();
      await expect(page.locator(".katex-error")).toHaveCount(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);
    }
    expect(labs.size).toBe(9);
    expect(modules).toBe(12);
  }
  expect(errors).toEqual([]);
});

test("motion controls show exact joins, discontinuities, endpoints and linked particle positions", async ({ page }) => {
  await page.goto(route("piecewise") + anchor(9));
  const lab = page.locator('[data-mechanics-explorer="general-motion-piecewise"]');
  await lab.getByRole("spinbutton", { name: "Predict k for a continuous first join (m/s)" }).fill("9");
  await lab.getByRole("button", { name: "Check join" }).click();
  await expect(lab.getByText("Correct. Both phases have this velocity at the first join.", { exact: true })).toBeVisible();
  await lab.getByRole("combobox", { name: "Second join" }).selectOption("impact");
  await lab.getByRole("button", { name: "Join 2 · 6 s" }).click();
  await expect(lab.locator("[data-motion-readout]")).toContainText("9 m/s before, -9 m/s after");
  await expect(lab.locator("[data-motion-readout]")).toContainText("Acceleration undefined at the join");
  await lab.getByRole("combobox", { name: "Graph" }).selectOption("acceleration");
  await expect(lab.getByRole("img", { name: "Acceleration (m/s²) against time" }).locator("polyline")).toHaveCount(3);
  const clock = lab.getByRole("slider", { name: "Time (s)" });
  await clock.press("End");
  await expect(lab.locator("[data-motion-readout]")).toContainText(/^9 s/);
  await lab.getByRole("button", { name: "Play", exact: true }).click();
  await expect.poll(async () => Number(await clock.inputValue())).toBeGreaterThan(0);
  await lab.getByRole("button", { name: "Pause", exact: true }).click();
  await lab.getByRole("button", { name: "Reset explorer" }).click();
  await expect(clock).toHaveValue("0");
  const pair = page.locator('[data-mechanics-explorer="general-motion-two-particle"]');
  await pair.getByRole("spinbutton", { name: "Gap at vertex (m)" }).fill("-4");
  await pair.getByRole("button", { name: "Meeting · 5 s" }).click();
  await expect(pair.locator("[data-motion-readout]")).toContainText("Particle B 33.75 m");
  await pair.getByRole("combobox", { name: "Graph" }).selectOption("gap");
  await expect(pair.getByRole("img", { name: "Signed gap (m) against time" })).toBeVisible();
  await page.goto(route("variable") + anchor(6));
  const reversal = page.locator('[data-mechanics-explorer="general-motion-reversal"]');
  await expect(reversal.getByRole("button", { name: "Rest · 1 s", exact: true })).toBeVisible();
  await reversal.getByRole("combobox", { name: "First root multiplicity" }).selectOption("simple");
  await expect(reversal.getByRole("button", { name: "Rest and reversal · 1 s", exact: true })).toBeVisible();
  await expect(page.locator('[data-mechanics-explorer="general-motion-maximum"]')).toContainText("Maximum speed: 10 m/s");
});

test("student checks accept equivalent formulas and strict interval unions", async ({ browser, baseURL }) => {
  const ctx = await session(browser, baseURL!, "student");
  try {
    const page = await ctx.newPage();
    const practice = page.locator("#practice [data-question-viewer]");
    for (const [uid, answers] of [
      ["short-014", [["20sqrt(8t+1)/(8t+1)", true], ["(20/sqrt(8t+1))*(t-2)/(t-2)", false]]],
      ["short-033", [["(2,3) or 1<t<3/2", true], ["[1,1.5) ∪ (2,3)", false]]],
    ] as const) {
      await page.goto(route("variable") + "?item=arena9709m1-ch06-" + uid + "#practice");
      await expect(practice).toHaveAttribute("data-question-id", "arena9709m1-ch06-" + uid);
      if (uid === "short-014") await expect(practice).toContainText("Enter an exact expression in t");
      for (const [value, correct] of answers) {
        await practice.locator("form").getByRole("textbox").fill(value);
        const checked = page.waitForResponse(response => response.url().includes("/check") && response.request().method() === "POST");
        await practice.getByRole("button", { name: "Check answer", exact: true }).click();
        expect((await (await checked).json()).correct).toBe(correct);
      }
    }
  } finally { await ctx.close(); }
});

test("Classroom Mode and View as student respect solution access for written graphs", async ({ browser, baseURL }) => {
  const ctx = await session(browser, baseURL!, "teacher");
  try {
    for (const name of ["variable", "piecewise"]) {
      const response = await ctx.request.get(`/api/teaching/topics/${topic(name)}/classroom`);
      expect(response.status()).toBe(200);
      expect((await response.json()).slides).toContainEqual(expect.objectContaining({
        kind: "explorer", block: expect.objectContaining({ kind: "generalMotionLab" }),
      }));
    }
    const page = await ctx.newPage();
    const exam = page.locator("#challenge [data-question-viewer]");
    await page.goto(route("piecewise") + "?exam=arena9709m1-ch06-exam-041#challenge");
    await expect(page.locator("[data-contextual-tools]")).toHaveCount(1);
    expect((await ctx.request.post("/api/view/enter", {
      headers: { Origin: baseURL! }, data: { mode: "ROLE", role: "STUDENT" },
    })).status()).toBe(200);
    await page.reload();
    await expect(page.locator("[data-contextual-tools]")).toHaveCount(0);
    await expect(exam).toHaveAttribute("data-question-id", "arena9709m1-ch06-exam-041");
    const plot = exam.getByRole("img", { name: "Motion graph for the worked solution" });
    await expect(plot).toHaveCount(0);
    await exam.getByRole("button", { name: "I’ve finished on paper" }).click();
    await exam.getByRole("button", { name: "Worked solution", exact: true }).click();
    await plot.scrollIntoViewIfNeeded();
    await expect.poll(() => plot.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    const granted = new URL((await plot.getAttribute("src"))!, baseURL);
    expect(granted.searchParams.has("support")).toBe(true);
    expect((await ctx.request.get(granted.pathname)).status()).not.toBe(200);
  } finally { await ctx.close(); }
});

test("revision sheets print as a single A4 page for both routes without client JavaScript", async ({ browser, baseURL }) => {
  const ctx = await browser.newContext({ baseURL, viewport: { width: 375, height: 900 }, javaScriptEnabled: false });
  try {
    const page = await ctx.newPage();
    for (const name of ["variable", "piecewise"]) {
      expect((await page.goto(route(name)))?.status()).toBe(200);
      await expect(page.locator("#notes article[id^='worked-example-']").first().locator("ol li:visible").first()).toBeVisible();
      expect((await page.goto(route(name) + "?view=revision"))?.status()).toBe(200);
      await expect(page.getByRole("cell", { name: "Equal positions in common coordinates and time" }).first()).toBeVisible();
      await expect(page.locator(".katex-error")).toHaveCount(0);
      const pdf = await page.pdf({ preferCSSPageSize: true, format: "A4" });
      const raw = pdf.toString("latin1");
      expect([...raw.matchAll(/\/Type\s*\/Page\b/g)]).toHaveLength(1);
      const box = raw.match(/\/MediaBox\s*\[0 0 ([\d.]+) ([\d.]+)/);
      expect(Math.abs(Number(box?.[1]) - 595.28)).toBeLessThan(2);
      expect(Math.abs(Number(box?.[2]) - 841.89)).toBeLessThan(2);
    }
    expect((await ctx.request.get("/api/health")).status()).toBe(200);
  } finally { await ctx.close(); }
});
