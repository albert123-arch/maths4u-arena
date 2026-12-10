import { readFile } from "node:fs/promises";
import { expect, test, type Browser, type Locator } from "@playwright/test";

const course = "/courses/maths4u-9709-m1";
const topic = (name: string) => "orig_9709_m1_energy_" + name;
const route = (name: string) => `${course}/topics/${topic(name)}`;
const names = ["work_done", "kinetic_potential_energy", "energy_principle"];
const anchor = (index: number) => `#arena9709m1-ch08-module-0${index}`;
const reading = (lab: Locator, label: string) => lab.locator("dt").filter({ hasText: new RegExp(`^${label}$`) }).locator("xpath=following-sibling::dd[1]");

async function session(browser: Browser, baseURL: string, role: "student" | "teacher") {
  expect(new URL(baseURL).hostname).toBe("127.0.0.1");
  const account = JSON.parse(await readFile(process.env.ARENA_UX_ACCOUNTS_FILE!, "utf8"))[role];
  expect(account.username).toMatch(new RegExp("^stage2\\.qa\\." + role + "\\."));
  const ctx = await browser.newContext({ baseURL, viewport: { width: 375, height: 900 } });
  expect((await ctx.request.post("/api/auth/login", { headers: { Origin: baseURL }, data: account })).status()).toBe(200);
  return ctx;
}

test("all seven modules render at 375 and 1280 px with scoped reader rollout and real diagram zoom", async ({ page }) => {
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
      const sections = page.locator('section[id^="arena9709m1-ch08-module-"]');
      modules += await sections.count();
      for (const lab of await sections.locator("[data-mechanics-explorer]").all()) {
        labs.add((await lab.getAttribute("data-mechanics-explorer"))!);
        await expect(lab.getByRole("img").first()).toBeVisible();
        await expect(lab).not.toContainText(/NaN|Infinity/);
      }
      const section = sections.first();
      const example = section.locator("article[id^='worked-example-']").first();
      const all = example.getByRole("button", { name: "Show all steps", exact: true });
      const next = example.getByRole("button", { name: "Show next step", exact: true });
      if (await all.isVisible()) await all.click();
      else if (await next.isVisible()) await next.click();
      const zoom = section.locator("[data-diagram-zoom]").filter({ has: page.locator('img[src*="stage12b-work-energy/"]') }).first();
      const figure = zoom.locator("img");
      await figure.scrollIntoViewIfNeeded();
      await expect.poll(() => figure.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
      const measure = () => figure.evaluate(img => img.getBoundingClientRect().width);
      const fit = await measure();
      const slider = zoom.getByRole("slider", { name: "Diagram size" });
      await slider.press("Home");
      await expect.poll(measure).toBeLessThan(fit * .3);
      await slider.press("End");
      await expect.poll(measure).toBeGreaterThan(fit * 2.8);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);
      await zoom.getByRole("button", { name: "Fit diagram" }).click();
      await expect(page.locator(".katex-error")).toHaveCount(0);
    }
    expect(modules).toBe(7);
    expect(labs.size).toBe(5);
  }
  for (const retained of ["energy_in_stages", "power"]) {
    expect((await page.goto(route(retained)))?.status()).toBe(200);
    await expect(page.locator("main h1")).toBeVisible();
    await expect(page.locator("[data-course-reader]")).toHaveCount(0);
    await expect(page.locator('[id^="arena9709m1-ch08-module-"]')).toHaveCount(0);
  }
  expect(errors).toEqual([]);
});

test("learners can reverse the force, move the datum, compare slopes and stop at the reachable endpoint", async ({ page }) => {
  await page.goto(route("work_done") + anchor(2));
  const projection = page.locator('[data-mechanics-explorer="m1-work-energy-projection"]').last();
  const direction = projection.getByRole("spinbutton", { name: "Force direction (degrees)" });
  await direction.fill("90");
  await expect(reading(projection, "Signed work")).toHaveText("0 J");
  await direction.fill("180");
  await expect(reading(projection, "Signed work")).toHaveText("-200 J");
  await projection.getByRole("slider", { name: "Displacement magnitude (m) slider" }).press("Home");
  await expect(reading(projection, "Signed work")).toHaveText("0 J");

  await page.goto(route("kinetic_potential_energy") + anchor(4));
  const descent = page.locator('[data-mechanics-explorer="m1-work-energy-energy"]');
  await descent.getByRole("button", { name: /Bottom of slope/ }).click();
  await expect(reading(descent, "Height above base")).toHaveText("0 m");
  const bottomSpeed = await reading(descent, "Speed").innerText();
  await expect(reading(descent, "Total mechanical energy")).toHaveText("312.5 J");
  await descent.getByRole("spinbutton", { name: "Datum height above the base (m)" }).fill("2");
  await descent.getByRole("button", { name: /Bottom of slope/ }).click();
  await expect(reading(descent, "Speed")).toHaveText(bottomSpeed);
  await expect(reading(descent, "Potential energy")).toHaveText("-100 J");
  await expect(reading(descent, "Total mechanical energy")).toHaveText("212.5 J");
  await descent.getByRole("button", { name: "Reset explorer" }).click();
  await descent.getByRole("button", { name: "Play", exact: true }).click();
  await expect.poll(async () => Number(await descent.getByRole("slider", { name: "Time (s)" }).inputValue())).toBeGreaterThan(0);
  await descent.getByRole("button", { name: "Pause", exact: true }).click();

  const paths = page.locator('[data-mechanics-explorer="m1-work-energy-height"]');
  await paths.getByRole("spinbutton", { name: "Resistance (N)" }).fill("0");
  const speeds = reading(paths, "Speed at actual endpoint");
  await expect(speeds).toHaveText(["9.22 m/s", "9.22 m/s"]);
  await paths.getByRole("spinbutton", { name: "Resistance (N)" }).fill("10");
  await expect(speeds.first()).toHaveText("8.062 m/s");
  await expect(speeds.last()).toHaveText("7 m/s");

  await page.goto(route("energy_principle") + anchor(6));
  const balance = page.locator('[data-mechanics-explorer="m1-work-energy-balance"]');
  await expect(balance.getByText("The endpoint is reached.", { exact: true })).toBeVisible();
  await balance.getByRole("spinbutton", { name: "Driving force (N)" }).fill("0");
  await expect(balance.getByText("The particle stops before the endpoint.", { exact: true })).toBeVisible();
  await expect(reading(balance, "Actual distance")).toHaveText("3.125 m");
  await expect(reading(balance, "Final kinetic energy")).toHaveText("0 J");
  await balance.getByRole("spinbutton", { name: "Mass (kg)" }).fill("10");
  await balance.getByRole("spinbutton", { name: "Requested distance (m)" }).fill("15");
  await balance.getByRole("spinbutton", { name: "Signed height change (m)" }).fill("-4");
  await balance.getByRole("spinbutton", { name: "Resistance (N)" }).fill("35");
  await expect(balance.getByText("The endpoint is reached.", { exact: true })).toBeVisible();
  await expect(reading(balance, "Actual distance")).toHaveText("15 m");
  await expect(reading(balance, "Speed at actual endpoint")).toHaveText("0 m/s");
});

test("short answers grade one-decimal inverse angles and exact radical speeds", async ({ browser, baseURL }) => {
  const ctx = await session(browser, baseURL!, "student");
  try {
    const page = await ctx.newPage();
    for (const [name, uid, answers] of [
      ["work_done", "005", [["16.4", false], ["16.3°", true]]],
      ["energy_principle", "024", [["12.6", false], ["sqrt(161) m/s", true]]],
    ] as const) {
      const id = "arena9709m1-ch08-short-" + uid;
      await page.goto(route(name) + "?item=" + id + "#practice");
      const practice = page.locator("#practice [data-question-viewer]");
      await expect(practice).toHaveAttribute("data-question-id", id);
      for (const [answer, correct] of answers) {
        await practice.locator("form").getByRole("textbox").fill(answer);
        const checked = page.waitForResponse(r => r.url().includes("/check") && r.request().method() === "POST");
        await practice.getByRole("button", { name: "Check answer", exact: true }).click();
        expect((await (await checked).json()).correct).toBe(correct);
      }
    }
  } finally { await ctx.close(); }
});

test("Classroom Mode uses the new labs and View as student reveals a protected solution only on request", async ({ browser, baseURL }) => {
  const ctx = await session(browser, baseURL!, "teacher");
  try {
    for (const name of names) {
      const result = await ctx.request.get(`/api/teaching/topics/${topic(name)}/classroom`);
      expect(result.status()).toBe(200);
      expect((await result.json()).slides).toContainEqual(expect.objectContaining({
        kind: "explorer", block: expect.objectContaining({ kind: "workEnergyLab" }),
      }));
    }
    const page = await ctx.newPage();
    const id = "arena9709m1-ch08-exam-001";
    await page.goto(route("work_done") + "?exam=" + id + "#challenge");
    expect((await ctx.request.post("/api/view/enter", {
      headers: { Origin: baseURL! }, data: { mode: "ROLE", role: "STUDENT" },
    })).status()).toBe(200);
    await page.reload();
    await expect(page.locator("[data-contextual-tools]")).toHaveCount(0);
    const exam = page.locator("#challenge [data-question-viewer]");
    await expect(exam).toHaveAttribute("data-question-id", id);
    const figure = exam.getByRole("img", { name: "Work and energy diagram for the worked solution" });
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

test("each updated revision sheet prints to one A4 page without JavaScript", async ({ browser, baseURL }) => {
  const ctx = await browser.newContext({ baseURL, javaScriptEnabled: false, viewport: { width: 375, height: 900 } });
  try {
    const page = await ctx.newPage();
    for (const name of names) {
      expect((await page.goto(route(name)))?.status()).toBe(200);
      await expect(page.locator("#notes article[id^='worked-example-']").first().locator("ol li:visible").first()).toBeVisible();
      expect((await page.goto(route(name) + "?view=revision"))?.status()).toBe(200);
      await expect(page.getByText(/Sketch forces and actual displacement/).first()).toBeVisible();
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
