import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

const lesson = "lower-0862-s7-polygons-symmetry";
const path = "/courses/maths4u-0862-stage-7/topics/" + lesson;
const check = (id: string) => '[data-study-check="s7-symmetry-' + id + '"]';

for (const [width, height] of [[360,740],[375,812],[768,1024],[1280,800],[1366,768]]) {
  test(`Symmetry challenge at ${width}`, async ({ page }, info) => {
    await page.setViewportSize({ width, height });
    await page.goto(path + "#symmetry-trail");
    await expect(page.locator("#notes[data-interactive]")).toBeVisible();
    const fold = page.locator(check("fold"));
    const drawing = fold.getByRole("img");
    await expect(drawing).toBeVisible();
    await expect(page.locator("#symmetry-trail-title")).toBeInViewport();
    if (width === 1366) {
      await page.locator(".square-nav").getByRole("button", { name: "Board", exact: true }).click();
      await expect(page.locator(".topbar")).toBeHidden();
      await page.locator("[data-board-tools]").getByRole("button", { name: /Lesson menu/ }).click();
      const menu = page.getByRole("dialog", { name: "Lesson menu" });
      await menu.getByText("Share lesson", { exact: true }).click();
      await menu.getByRole("combobox", { name: "Lesson section" }).selectOption("symmetry-week");
      await expect(menu.getByRole("textbox", { name: "Direct link" })).toHaveValue(/#symmetry-week$/);
      await menu.getByRole("button", { name: "Show QR code" }).click();
      await expect(menu.getByRole("img", { name: "Direct link QR code" })).toBeVisible();
      await page.keyboard.press("Escape");
      await fold.evaluate(node => node.scrollIntoView());
      await expect(drawing).toBeInViewport({ ratio: 0.99 });
    }
    await expect(drawing).not.toHaveAccessibleName(/misses D/);
    await expect(fold).not.toContainText("B′");
    await fold.getByLabel("Yes", { exact: true }).check();
    await fold.getByLabel("D", { exact: true }).check();
    await fold.getByRole("button", { name: "Check", exact: true }).click();
    await expect(drawing).toHaveAccessibleName(/misses D/);
    await expect(fold.locator('[data-status="retry"]')).toContainText("6 cm from A");
    await expect(drawing).toBeInViewport({ ratio: 0.99 });
    if (width === 375 || width === 1366) await page.screenshot({ path: info.outputPath("fold.png") });
    await fold.getByLabel("No", { exact: true }).check();
    await expect(fold).not.toContainText("B′");
    await fold.getByRole("button", { name: "Check", exact: true }).click();
    await expect(fold.locator('[data-status="correct"]')).toBeVisible();
    await fold.getByRole("button", { name: "Reset challenge" }).click();
    await expect(fold.locator("input:checked")).toHaveCount(0);
    await expect(fold).not.toContainText("B′");

    const grid = page.locator(check("tiles"));
    const cells = grid.getByRole("group").getByRole("button");
    await expect(cells).toHaveCount(9);
    await expect(grid.locator('[aria-pressed="true"]')).toHaveCount(0);
    if (info.project.use.hasTouch) await cells.first().tap();
    else await cells.first().press("Space");
    await grid.getByRole("button", { name: "Undo edit" }).click();
    await expect(grid.locator('[aria-pressed="true"]')).toHaveCount(0);
    for (const n of [9,4,2,5]) await cells.nth(n-1).click();
    await grid.getByRole("button", { name: "Check", exact: true }).click();
    await expect(grid.locator('[data-status="correct"]')).toBeVisible();
    await grid.getByRole("button", { name: "Clear workspace" }).click();
    await expect(grid.locator('[aria-pressed="true"]')).toHaveCount(0);
    const badges = page.locator(check("badges"));
    await badges.getByLabel(/Turn halfway/).check();
    await badges.getByLabel("No", { exact: true }).check();
    await badges.getByRole("button", { name: "Check", exact: true }).click();
    await expect(badges.locator('[data-status="correct"]')).toContainText("rhombus");
    for (const figure of await page.locator('#symmetry-trail svg, #symmetry-week svg').all()) {
      expect((await figure.boundingBox())!.width).toBeLessThanOrEqual(width);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}

test("Original practice items link back to the fold and week two opens the off-origin turn", async ({ page }) => {
  await page.goto(path + "#notes");
  await page.getByRole("navigation", { name: "Symmetry topics" }).getByText("Six challenges").click();
  await page.getByText("1 · Find mirror lines", { exact: true }).click();
  const practice = page.locator("#practice");
  await expect(practice).toContainText("3 sides");
  await practice.getByText(/Next challenge · 2/).click();
  await expect(practice).toContainText("9 equal sectors");
  await practice.getByText(/Next challenge · 3/).click();
  await expect(page.locator(check("fold")).getByRole("img")).toBeInViewport();
  await page.goto(path + "#symmetry-week");
  const kite = page.locator(check("kite"));
  await expect(kite.getByRole("img")).toBeInViewport();
  await kite.getByLabel("Number of mirror lines").fill("1");
  await kite.getByLabel("Order of rotational symmetry").fill("1");
  await kite.getByRole("button", { name: "Check", exact: true }).click();
  await expect(kite.locator('[data-status="correct"]')).toBeVisible();
  await page.getByText("2 · Turn a point about O in 7.2").click();
  await expect(practice).toContainText("Rotate A 90° anticlockwise");
});

test("Teacher, role preview and student check the flag without writing a preview attempt", async ({ browser, baseURL }) => {
  const file = process.env.ARENA_STAGE7_TEST_ACTORS;
  test.skip(!file, "Isolated QA actors only");
  expect(new URL(baseURL!).hostname).toBe("127.0.0.1");
  const fixture = JSON.parse(await readFile(file!, "utf8"));
  for (const role of ["teacher", "student"]) {
    const context = await browser.newContext({ baseURL });
    try {
      const headers = { Origin: baseURL! };
      expect((await context.request.post("/api/auth/login", { headers,
        data: { username: fixture.users[role].username, password: fixture.password } })).status()).toBe(200);
      for (const preview of role === "teacher" ? [false,true] : [false]) {
        if (preview) expect((await context.request.post("/api/view/enter", { headers, data: { mode: "ROLE", role: "STUDENT" } })).status()).toBe(200);
        const page = await context.newPage();
        await page.goto(path + "#study-check-s7-symmetry-flag");
        const flag = page.locator(check("flag"));
        await flag.getByLabel(/On the top edge/).check();
        const response = page.waitForResponse(r => r.url().endsWith("learning/study-check") && r.request().method() === "POST");
        await flag.getByRole("button", { name: "Check", exact: true }).click();
        const checked = await response;
        expect(checked.status(), role + (preview ? " in preview" : "")).toBe(200);
        const result = await checked.json();
        expect(result.status).toBe("correct");
        if (preview) expect(result.checkpoint).toBeUndefined();
        if (role === "student") {
          expect(result.checkpoint.correct).toBe(true);
          const repeat = await context.request.post("/api/learning/study-check", {
            headers, data: checked.request().postDataJSON(),
          });
          expect((await repeat.json()).checkpoint).toEqual(result.checkpoint);
        }
        await expect(flag).toContainText("One missed corner");
        await page.close();
      }
    } finally { await context.close(); }
  }
});
