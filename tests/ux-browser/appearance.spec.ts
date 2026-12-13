import { expect, test, type Page } from "@playwright/test";

const key = "maths4u_theme";
const palettes = [
  ["Academic", "light", "rgb(246, 248, 252)"],
  ["Night", "dark", "rgb(15, 22, 38)"],
  ["Paper", "paper", "rgb(250, 247, 239)"],
  ["Graphite", "graphite", "rgb(22, 27, 32)"],
] as const;

async function visit(page: Page, path = "/") {
  const ready = page.waitForResponse(r => new URL(r.url()).pathname === "/api/auth/me");
  await page.goto(path);
  await ready;
  await page.evaluate(() => document.fonts.ready.then(() => true));
}
async function menu(page: Page) {
  const account = page.locator(".discovery-account");
  await account.locator("summary").first().click();
  await expect(account.getByRole("group", { name: "Appearance" })).toBeVisible();
  return account;
}

test("Appearance follows the device only in System and keeps light print", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ colorScheme: "dark" });
  await visit(page);
  const account = await menu(page);
  const body = page.locator("body");
  const system = account.getByRole("radio", { name: "System" });
  const colours = () => page.evaluate(() => {
    const style = getComputedStyle(document.documentElement);
    return Object.fromEntries(Array.from(style).filter(k => k.startsWith("--c-")).map(k => [k, style.getPropertyValue(k)]));
  });
  await expect(system).toBeChecked();
  await expect(body).toHaveCSS("background-color", palettes[1][2]);
  const systemDark = await colours();
  await page.emulateMedia({ colorScheme: "light" });
  await expect(body).toHaveCSS("background-color", palettes[0][2]);
  const systemLight = await colours();
  await system.focus();
  for (const [label, value, background] of palettes) {
    await page.keyboard.press("ArrowDown");
    const option = account.getByRole("radio", { name: label });
    await expect(option).toBeFocused();
    await expect(option).toBeChecked();
    await expect(account.locator("label:has(input:checked) .theme-tick")).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("data-theme", value);
    await expect(page.locator(".theme-preview[data-palette=" + value + "]")).toHaveCSS("background-color", background);
    await expect(body).toHaveCSS("background-color", background);
    if (value === "dark") expect(await colours()).toEqual(systemDark);
    if (value === "light") expect(await colours()).toEqual(systemLight);
    await page.emulateMedia({ colorScheme: "dark" });
    await expect(body).toHaveCSS("background-color", background);
    await page.emulateMedia({ colorScheme: "light" });
    await expect(body).toHaveCSS("background-color", background);
    expect(await account.evaluate(e => e.querySelector(".discovery-account-links")!.scrollWidth <= e.querySelector(".discovery-account-links")!.clientWidth)).toBeTruthy();
  }
  await page.keyboard.press("Escape");
  await expect(account).not.toHaveAttribute("open");
  await page.emulateMedia({ media: "print", colorScheme: "dark" });
  await expect(body).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(body).toHaveCSS("color", "rgb(23, 32, 51)");
  await page.emulateMedia({ media: "screen" });
  await expect(body).toHaveCSS("background-color", palettes[3][2]);
});

test("the stored theme is already applied when the body arrives, before hydration", async ({ page, context, baseURL }) => {
  await visit(page);
  const account = await menu(page);
  await account.getByRole("radio", { name: "Paper" }).check();
  const cookie = (await context.cookies()).find(c => c.name === key)!;
  expect(cookie.value).toBe("paper");
  expect(cookie.path).toBe("/");
  expect(cookie.expires - Date.now() / 1000).toBeGreaterThan(364 * 86400);
  const returning = await page.context().browser()!.newContext({ baseURL, storageState: await context.storageState(), colorScheme: "dark" });
  try {
    const fresh = await returning.newPage();
    await fresh.route("**/*", request => request.request().resourceType() === "script" ? request.abort() : request.continue());
    await fresh.addInitScript(() => {
      const observer = new MutationObserver(() => {
        if (!document.body) return;
        document.body.dataset.initialPalette = document.documentElement.dataset.theme ?? "system";
        observer.disconnect();
      });
      observer.observe(document, { childList: true, subtree: true });
    });
    await fresh.goto("/courses");
    await expect(fresh.locator("body")).toHaveAttribute("data-initial-palette", "paper");
    await expect(fresh.locator("body")).toHaveCSS("background-color", palettes[2][2]);
    await returning.clearCookies();
    await fresh.reload();
    await expect(fresh.locator("body")).toHaveAttribute("data-initial-palette", "paper");
    await returning.addCookies([{ name: key, value: "dark", url: baseURL! }]);
    await fresh.reload();
    await expect(fresh.locator("body")).toHaveAttribute("data-initial-palette", "dark");
    await returning.addCookies([{ name: key, value: "system", url: baseURL! }]);
    await fresh.reload();
    await expect(fresh.locator("body")).toHaveAttribute("data-initial-palette", "system");
  } finally { await returning.close(); }
});

test("a tab still loading its scripts picks up a later choice", async ({ page, context }) => {
  await visit(page);
  const account = await menu(page);
  await account.getByRole("radio", { name: "Paper" }).check();
  const loading = await context.newPage();
  let resume!: () => void;
  const pending = new Promise<void>(resolve => { resume = resolve; });
  await loading.route("**/_next/static/chunks/**", async route => {
    if (route.request().resourceType() === "script") await pending;
    await route.continue();
  });
  try {
    await loading.goto("/", { waitUntil: "commit" });
    await expect(loading.locator("body")).toHaveCSS("background-color", palettes[2][2], { timeout: 10000 });
    await account.getByRole("radio", { name: "Graphite" }).check();
  } finally { resume(); }
  await loading.waitForLoadState();
  await expect((await menu(loading)).getByRole("radio", { name: "Graphite" })).toBeChecked();
  await expect(loading.locator("html")).toHaveAttribute("data-theme", "graphite", { timeout: 5000 });
});

for (const blocked of ["cookie", "localStorage", "both"]) {
  test("Appearance still works when storage is blocked · " + blocked, async ({ page }) => {
    await page.addInitScript(blocked => {
      const deny = () => { throw new DOMException("Not allowed", "SecurityError"); };
      if (blocked !== "localStorage") Object.defineProperty(document, "cookie", { get: deny, set: deny });
      if (blocked !== "cookie") Object.defineProperty(window, "localStorage", { get: deny });
    }, blocked);
    await page.emulateMedia({ colorScheme: "light" });
    await visit(page);
    const account = await menu(page);
    await account.getByRole("radio", { name: "Graphite" }).check();
    await expect(page.locator("body")).toHaveCSS("background-color", palettes[3][2]);
    await page.keyboard.press("Escape");
    await menu(page);
    await expect(account.getByRole("radio", { name: "Graphite" })).toBeChecked();
    await page.reload();
    await expect(page.locator("body")).toHaveCSS("background-color", palettes[blocked === "both" ? 0 : 3][2]);
  });
}

test("colours remain legible on each shared surface", async ({ page }) => {
  await visit(page);
  const account = await menu(page);
  for (const [name] of palettes) {
    await account.getByRole("radio", { name }).check();
    const failures = await page.evaluate(() => {
      const style = getComputedStyle(document.documentElement);
      function luminance(token: string) {
        const hex = style.getPropertyValue("--c-" + token).trim();
        if (!/^#[0-9a-f]{6}$/i.test(hex)) throw Error(token + " has no opaque colour");
        const [r, g, b] = hex.slice(1).match(/../g)!.map(c => {
          const v = parseInt(c, 16) / 255;
          return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
        });
        return .2126 * r + .7152 * g + .0722 * b;
      }
      const failures: string[] = [];
      function check(a: string, b: string, minimum = 4.5) {
        const x = luminance(a), y = luminance(b);
        const ratio = (Math.max(x, y) + .05) / (Math.min(x, y) + .05);
        if (ratio < minimum) failures.push(a + " on " + b + " = " + ratio.toFixed(2));
      }
      for (const surface of ["page", "surface", "surface-muted"]) {
        for (const ink of ["text", "text-muted", "primary", "primary-hover"]) check(ink, surface);
        for (const stroke of ["focus", "border-strong"]) check(stroke, surface, 3);
      }
      for (const header of ["header", "header-selected"]) {
        check("on-header", header);
        check("header-link", header);
      }
      for (const token of ["primary", "primary-hover", "success"]) check("on-primary", token);
      for (const token of ["success", "warning", "hint", "danger"]) {
        check(token + "-text", token + "-bg");
        check(token, token + "-bg", 3);
      }
      for (const token of ["board", "board-toolbar"]) {
        check("board-text", token);
        check("board-muted", token);
      }
      return failures;
    });
    expect(failures, name).toEqual([]);
  }
});
