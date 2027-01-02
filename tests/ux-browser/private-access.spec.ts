import { createHash } from "node:crypto";
import { expect, test, type BrowserContext, type Page } from "@playwright/test";

// Opt in only against scripts/qa/access-fixture.mts. Never use a user's browser or session.
const url = "http://127.0.0.1:3163";
const paper = "/exam-archive?mode=past-papers&syllabus=9231&paperId=p9231&question=q9231";
const marker = "RestrictedFixture9231";
test.skip(!process.env.QA_ACCESS_KEY, "Requires the isolated local permissions fixture");
test.beforeEach(async ({ baseURL, context }) => {
  expect(baseURL).toBe(url);
  expect(process.env.MATHS4U_ENV).toBe("test");
  await context.route("**/*", route => new URL(route.request().url()).origin === url ? route.continue() : route.abort());
});

async function login(context: BrowserContext, name: string) {
  const value = createHash("sha256").update(process.env.QA_ACCESS_KEY + name).digest("hex");
  await context.addCookies([{ name: "maths4u_session", value, url }]);
}
async function menu(page: Page, archive: boolean, slides: boolean) {
  // Hydration replaces the guest header after the server confirms the new account.
  await expect(page.locator(".header-account-name").first()).toHaveText("Fixture");
  const toggle = page.locator(".mobile-nav-toggle");
  if (await toggle.isVisible() && await toggle.getAttribute("aria-expanded") !== "true") await toggle.click();
  const nav = page.locator("#site-navigation");
  for (const [path, show] of [["/exam-archive", archive], ["/presentations", slides]] as const) {
    const link = nav.locator('a[href="' + path + '"]');
    if (show) await expect(link).toBeVisible();
    else await expect(link).toHaveCount(0);
  }
  if (await toggle.isVisible()) await toggle.click();
}
async function hide(page: Page) {
  await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent("pagehide", { persisted: true })));
}
async function restore(page: Page) {
  await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent("pageshow", { persisted: true })));
}

test("public search and navigation follow the active account and preview", async ({ context, page }) => {
  for (const name of ["guest", "blocked", "student", "teacher", "expired", "revoked", "future", "former",
    "asStudent", "asRoom", "limited", "slides", "further", "admin", "owner", "room"]) {
    if (name !== "guest") await login(context, name);
    const ready = page.waitForResponse(r => r.url() === url + "/api/auth/me" && r.status() === 200);
    await page.goto("/search?q=RestrictedFixture");
    await ready;
    await expect(page.locator("main")).not.toContainText(/RestrictedFixture\d{4}|StaffOnly/);
    if (name === "guest" || name === "blocked") {
      await expect(page.locator('a[href="/exam-archive"], a[href="/presentations"]')).toHaveCount(0);
    } else {
      await menu(page, ["limited", "further", "admin", "owner", "room"].includes(name),
        ["slides", "further", "owner", "room"].includes(name));
    }
  }
});

test("a background tab drops its question even if the new check fails", async ({ context, page }) => {
  await login(context, "room");
  await page.goto(paper);
  const main = page.locator("main");
  await expect(main).toContainText(marker);
  await page.evaluate(() => {
    Object.defineProperty(document, "hidden", { configurable: true, value: true });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  expect(await main.textContent()).not.toContain(marker);
  await page.route("**/api/exam-archive", route => route.fulfill({ status: 503, json: {} }));
  await page.evaluate(() => {
    Reflect.deleteProperty(document, "hidden");
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await expect(main.getByRole("alert")).toContainText("Could not load");
  await expect(main).not.toContainText(marker);
  await page.unroute("**/api/exam-archive");
  await main.getByRole("button", { name: "Try again" }).click();
  await expect(main).toContainText(marker);
});

for (const width of [375, 1280, 1920]) {
  test("old questions and schemes stay hidden across session changes at " + width, async ({ context, page }) => {
    await page.setViewportSize({ width, height: width === 1920 ? 1080 : 840 });
    await login(context, "room");
    await page.goto(paper);
    const main = page.locator("main");
    const choices = main.getByRole("navigation", { name: "Examination programmes" }).getByRole("link");
    await expect(main).toContainText(marker);
    await menu(page, true, true);
    await expect(choices).toHaveCount(4);
    await expect(main.getByText("Manage access")).toHaveCount(0);
    await main.getByRole("button", { name: "MS", exact: true }).first().click();
    await expect(main).toContainText(marker + "scheme");
    await hide(page);
    expect(await main.textContent()).not.toContain(marker);
    await restore(page);
    await expect(main).toContainText(marker);
    await hide(page);
    await login(context, "limited");
    let release!: () => void;
    const delay = new Promise<void>(resolve => { release = resolve; });
    await page.route(/\/api\/(auth\/me|exam-archive)$/, async route => { await delay; await route.continue(); });
    const pending = page.waitForRequest(req => req.url() === url + "/api/exam-archive");
    const reloaded = page.waitForEvent("load");
    try {
      await restore(page);
      await pending;
      expect(await main.textContent()).not.toContain(marker);
    } finally { release(); }
    await reloaded;
    await expect(choices).toHaveCount(1);
    await expect(choices.first()).toContainText("9709");
    await expect(main).not.toContainText(marker);
    await menu(page, true, false);
  });

  test("logout closes the classroom library and archive on return at " + width, async ({ context, page }) => {
    await page.setViewportSize({ width, height: width === 1920 ? 1080 : 840 });
    await login(context, "room" + width);
    await page.goto(paper);
    await expect(page.locator("main")).toContainText(marker);
    await hide(page);
    const library = await context.newPage();
    await library.setViewportSize(page.viewportSize()!);
    await library.goto("/presentations");
    const title = library.getByRole("heading", { name: "Presentations", level: 1 });
    await expect(title).toBeVisible();
    await expect(library.getByRole("button", { name: "Start show" })).toBeVisible();
    await hide(library);
    await expect(title).toBeHidden();
    const result = await context.request.post("/api/auth/logout", { headers: { Origin: url }, data: {} });
    expect(result.status()).toBe(200);
    const reloads = [page, library].map(tab => tab.waitForResponse(res =>
      res.request().isNavigationRequest() && res.status() === 404));
    await Promise.all([restore(library), restore(page), ...reloads]);
    for (const tab of [page, library]) {
      await expect(tab.locator("body")).toContainText("404");
      await expect(tab.locator('a[href="/exam-archive"], a[href="/presentations"]')).toHaveCount(0);
      await expect(tab.locator("body")).not.toContainText(/RestrictedFixture|Private library/);
    }
    // Replaying the revoked fixture session must also fail at the server.
    await login(context, "room" + width);
    for (const path of [paper, "/presentations", "/api/exam-archive/questions/q9231/mark-scheme", "/api/presentations/library"]) {
      expect((await context.request.get(path)).status()).toBe(404);
    }
  });
}
