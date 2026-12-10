import { readFile } from "node:fs/promises";
import { expect, test, type Browser } from "@playwright/test";

const course = "/courses/maths4u-9709-m1";
const topic = (name: string) => "orig_9709_m1_mom_" + name;
const route = (name: string) => `${course}/topics/${topic(name)}`;
const names = ["signed", "direct", "coalescence", "compatibility", "successive"];
const anchor = (index: number) => `#arena9709m1-ch07-module-${String(index).padStart(2, "0")}`;

async function session(browser: Browser, baseURL: string, role: "student" | "teacher") {
  expect(new URL(baseURL).hostname).toBe("127.0.0.1");
  const account = JSON.parse(await readFile(process.env.ARENA_UX_ACCOUNTS_FILE!, "utf8"))[role];
  expect(account.username).toMatch(new RegExp("^stage2\\.qa\\." + role + "\\."));
  const ctx = await browser.newContext({ baseURL, viewport: { width: 375, height: 900 } });
  expect((await ctx.request.post("/api/auth/login", { headers: { Origin: baseURL }, data: account })).status()).toBe(200);
  return ctx;
}

test("Momentum opens all five lesson routes with nine modules and six explorer types on mobile and desktop", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  for (const width of [375, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ colorScheme: width === 375 ? "dark" : "light" });
    let modules = 0;
    const labs = new Set<string>();
    for (const name of names) {
      expect((await page.goto(route(name)))?.status()).toBe(200);
      await expect(page.locator("[data-course-reader] h1")).toBeVisible();
      await expect(page.locator(".square-nav a")).toHaveCount(5);
      modules += await page.locator('section[id^="arena9709m1-ch07-module-"]').count();
      for (const lab of await page.locator('[data-mechanics-explorer^="m1-momentum-"]').all()) {
        labs.add((await lab.getAttribute("data-mechanics-explorer"))!);
        await expect(lab.getByRole("img").first()).toBeVisible();
        await expect(lab).not.toContainText(/NaN|Infinity/);
      }
      const section = page.locator('section[id^="arena9709m1-ch07-module-"]').first();
      const zoom = section.locator("[data-diagram-zoom]").filter({ has: page.locator('img[src*="stage12b-momentum/"]') }).first();
      const figure = zoom.locator("img");
      const example = section.locator("article[id^='worked-example-']").first();
      const revealAll = example.getByRole("button", { name: "Show all steps", exact: true });
      const next = example.getByRole("button", { name: "Show next step", exact: true });
      if (await revealAll.isVisible()) await revealAll.click();
      else if (await next.isVisible()) await next.click();
      await figure.scrollIntoViewIfNeeded();
      await expect.poll(() => figure.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
      const measure = () => figure.evaluate(img => img.getBoundingClientRect().width);
      const fitted = await measure();
      const slider = zoom.getByRole("slider", { name: "Diagram size" });
      await slider.press("Home");
      await expect.poll(measure).toBeLessThan(fitted * .3);
      await slider.press("End");
      await expect.poll(measure).toBeGreaterThan(fitted * 2.8);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);
      await zoom.getByRole("button", { name: "Fit diagram" }).click();
      await expect(page.locator(".katex-error")).toHaveCount(0);
    }
    expect(labs.size).toBe(6);
    expect(modules).toBe(9);
  }
  expect(errors).toEqual([]);
});

test("collision controls keep signed quantities, show the rebound and stop at an unspecified contact", async ({ page }) => {
  await page.goto(route("signed") + anchor(1));
  const signed = page.locator('[data-mechanics-explorer="m1-momentum-signed"]');
  await signed.getByRole("combobox", { name: "Positive direction" }).selectOption("left");
  await expect(signed).toContainText("-12 N s");
  await expect(signed).toContainText("36 J");
  const rebound = page.locator('[data-mechanics-explorer="m1-momentum-rebound"]');
  await rebound.getByRole("button", { name: "Floor contact · 1 s" }).click();
  await expect(rebound.locator("[data-momentum-readout]")).toHaveText("1 s · height 0 m · velocity 6 m/s");
  await rebound.getByRole("button", { name: "Step forward" }).click();
  await expect(rebound.locator("[data-momentum-readout]")).toContainText("1.032 s");
  await page.goto(route("direct") + anchor(3));
  const collision = page.locator('[data-mechanics-explorer="m1-momentum-collision"]').first();
  await expect(collision.getByText("Outgoing velocity B", { exact: true })).toHaveCount(0);
  await collision.getByRole("button", { name: "Reveal outcome" }).click();
  await expect(collision.getByText("Outgoing velocity B", { exact: true })).toBeVisible();
  await collision.getByRole("button", { name: "Contact · 0.5 s" }).click();
  await expect(collision.getByRole("slider", { name: "Time (s)" })).toHaveValue("0.5");
  await collision.getByRole("combobox", { name: "Additional condition" }).selectOption("stick");
  await collision.getByRole("button", { name: "Reveal outcome" }).click();
  await expect(collision.getByText("Particles coalesce.")).toBeVisible();
  await page.goto(route("successive") + anchor(7));
  const sequence = page.locator('[data-mechanics-explorer="m1-momentum-sequence"]').first();
  await expect(sequence.getByText("Further contact A–BC. Its outcome is unspecified.", { exact: true })).toBeVisible();
  await sequence.getByRole("button", { name: /Impact B–C/ }).click();
  await expect(sequence.getByRole("rowheader", { name: "BC", exact: true })).toBeVisible();
  await expect(sequence.getByRole("img", { name: "Particle position against time" })).toBeVisible();
  await sequence.getByRole("combobox", { name: "Further contacts" }).selectOption("stick");
  await sequence.getByRole("slider", { name: "Time (s)" }).press("End");
  await expect(sequence.getByRole("rowheader", { name: "ABC", exact: true })).toBeVisible();
  await sequence.getByRole("button", { name: "Reset explorer" }).click();
  await expect(sequence.getByRole("slider", { name: "Time (s)" })).toHaveValue("0");
  await sequence.getByRole("button", { name: "Play", exact: true }).click();
  await expect.poll(async () => Number(await sequence.getByRole("slider", { name: "Time (s)" }).inputValue())).toBeGreaterThan(0);
  await sequence.getByRole("button", { name: "Pause", exact: true }).click();
});

test("two outgoing speeds are independently labelled and graded in order", async ({ browser, baseURL }) => {
  const ctx = await session(browser, baseURL!, "student");
  try {
    const page = await ctx.newPage();
    await page.goto(route("direct") + "?item=arena9709m1-ch07-short-047#practice");
    const practice = page.locator("#practice [data-question-viewer]");
    await expect(practice).toHaveAttribute("data-question-id", "arena9709m1-ch07-short-047");
    const form = practice.locator("form");
    for (const [a, b, correct] of [["4.1", "1.85", false], ["37/20", "4.1 m/s", true]] as const) {
      await form.getByRole("textbox", { name: /Particle A/ }).fill(a);
      await form.getByRole("textbox", { name: /Particle B/ }).fill(b);
      const checked = page.waitForResponse(r => r.url().includes("/check") && r.request().method() === "POST");
      await practice.getByRole("button", { name: "Check answer", exact: true }).click();
      expect((await (await checked).json()).correct).toBe(correct);
    }
  } finally { await ctx.close(); }
});

test("Classroom Mode and View as student preserve protected written solution diagrams", async ({ browser, baseURL }) => {
  const ctx = await session(browser, baseURL!, "teacher");
  try {
    for (const name of names) {
      const result = await ctx.request.get(`/api/teaching/topics/${topic(name)}/classroom`);
      expect(result.status()).toBe(200);
      expect((await result.json()).slides).toContainEqual(expect.objectContaining({
        kind: "explorer", block: expect.objectContaining({ kind: "momentumLab" }),
      }));
    }
    const page = await ctx.newPage();
    await page.goto(route("signed") + "?exam=arena9709m1-ch07-exam-001#challenge");
    expect((await ctx.request.post("/api/view/enter", {
      headers: { Origin: baseURL! }, data: { mode: "ROLE", role: "STUDENT" },
    })).status()).toBe(200);
    await page.reload();
    await expect(page.locator("[data-contextual-tools]")).toHaveCount(0);
    const exam = page.locator("#challenge [data-question-viewer]");
    await expect(exam).toHaveAttribute("data-question-id", "arena9709m1-ch07-exam-001");
    const figure = exam.getByRole("img", { name: "Momentum diagram for the worked solution" });
    await expect(figure).toHaveCount(0);
    await exam.getByRole("button", { name: "I’ve finished on paper" }).click();
    await exam.getByRole("button", { name: "Worked solution", exact: true }).click();
    await figure.scrollIntoViewIfNeeded();
    await expect.poll(() => figure.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    const access = new URL((await figure.getAttribute("src"))!, baseURL);
    expect(access.searchParams.has("support")).toBe(true);
    expect((await ctx.request.get(access.pathname)).status()).not.toBe(200);
  } finally { await ctx.close(); }
});

test("Momentum A4 sheets and worked steps are readable with JavaScript disabled", async ({ browser, baseURL }) => {
  const ctx = await browser.newContext({ baseURL, javaScriptEnabled: false, viewport: { width: 375, height: 900 } });
  try {
    const page = await ctx.newPage();
    for (const name of names) {
      expect((await page.goto(route(name)))?.status()).toBe(200);
      await expect(page.locator("#notes article[id^='worked-example-']").first().locator("ol li:visible").first()).toBeVisible();
      expect((await page.goto(route(name) + "?view=revision"))?.status()).toBe(200);
      await expect(page.getByText("Choose a positive direction and draw a before/after diagram.", { exact: true }).first()).toBeVisible();
      await expect(page.locator(".katex-error")).toHaveCount(0);
      const result = (await page.pdf({ format: "A4", preferCSSPageSize: true })).toString("latin1");
      expect([...result.matchAll(/\/Type\s*\/Page\b/g)]).toHaveLength(1);
      const box = result.match(/\/MediaBox\s*\[0 0 ([\d.]+) ([\d.]+)\]/);
      expect(Math.abs(Number(box?.[1]) - 595.28)).toBeLessThan(2);
      expect(Math.abs(Number(box?.[2]) - 841.89)).toBeLessThan(2);
    }
    expect((await ctx.request.get("/api/health")).status()).toBe(200);
  } finally { await ctx.close(); }
});
