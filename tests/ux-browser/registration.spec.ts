import { chromium, devices, expect, test, webkit, type Page } from "@playwright/test";

const lesson = "/courses/maths4u-0862-stage-7/topics/lower-0862-s7-polygons-symmetry";
const question = lesson + "?item=lower-0862-s7-polygons-symmetry-P02-0#practice";
const registration = "/register?next=" + encodeURIComponent(question);

const signup = (page: Page) => page.locator(".signup-panel");
async function fillRegistration(page: Page) {
  await signup(page).locator("[name=displayName]").fill("QA learner");
  await signup(page).locator("[name=username]").fill("qa-learner.1");
  await signup(page).locator("[name=password]").fill("synthetic-test-password");
}

for (const engine of ["WebKit", "Chromium"] as const) {
  test.describe(engine, () => {
    let page: Page;
    const calls: string[] = [];
    let registrationStatus: number | "network";
    let loginStatus: number;
    let courseListUnavailable: boolean;

    test.beforeEach(async ({ baseURL }) => {
      const base = new URL(baseURL!);
      expect(["127.0.0.1", "localhost"]).toContain(base.hostname);
      const browser = engine === "WebKit" ? await webkit.launch({ channel: undefined }) : await chromium.launch({ channel: "msedge" });
      page = await browser.newPage({ baseURL, ...devices[engine === "WebKit" ? "iPhone 13" : "Pixel 7"], serviceWorkers: "block" });
      calls.length = 0;
      registrationStatus = 201;
      loginStatus = 200;
      courseListUnavailable = false;
      await page.route("**/*", async route => {
        const request = route.request();
        const url = new URL(request.url());
        if (url.origin !== base.origin) return route.abort();
        if (request.method() === "GET") {
          if (courseListUnavailable && url.pathname === "/api/learning/course-choices") {
            return route.fulfill({ status: 503, json: { error: "SERVICE_UNAVAILABLE" } });
          }
          return route.continue();
        }
        if (url.pathname === "/api/auth/register") {
          calls.push("register");
          if (registrationStatus === "network") return route.abort("failed");
          return route.fulfill({ status: registrationStatus, json: registrationStatus === 201 ? {} : { error: "ALREADY_EXISTS" } });
        }
        if (url.pathname === "/api/auth/login") {
          calls.push("login");
          return route.fulfill({ status: loginStatus, json: loginStatus === 200 ? {} : { error: "SERVICE_UNAVAILABLE" } });
        }
        return route.fulfill({ json: {} });
      });
    });

    test.afterEach(async () => { await page?.context().browser()?.close(); });

    test("registration returns to the chosen question", async () => {
      await page.goto(question, { waitUntil: "domcontentloaded" });
      const practice = page.locator("#practice");
      await expect(practice.getByRole("link", { name: "Sign in to save" })).toBeVisible({ timeout: 55000 });
      await practice.getByText(/Share this question/).click();
      await practice.getByRole("button", { name: "Show QR code" }).click();
      await expect(practice.getByRole("img", { name: "Direct link QR code" })).toBeVisible();
      const directLink = await practice.getByLabel("Direct link").inputValue();
      expect(new URL(directLink).search + new URL(directLink).hash).toBe(new URL(question, directLink).search + "#practice");
      await page.goto(directLink, { waitUntil: "domcontentloaded" });
      const signIn = practice.getByRole("link", { name: "Sign in to save" });
      await expect(signIn).toHaveAttribute("href", "/login?next=" + encodeURIComponent(question));
      await signIn.click();
      const createAccount = page.getByRole("main").getByRole("link", { name: "Create an account" });
      await expect(createAccount).toHaveAttribute("href", registration);
      await createAccount.click();
      await expect(page).toHaveURL(url => url.pathname + url.search === registration);
      await expect(signup(page).getByRole("checkbox", { name: /Stage 7/ })).toBeChecked();
      await expect(signup(page).locator("[name=username]")).toHaveAttribute("autocomplete", "username");
      await expect(signup(page).locator("[name=username]")).toHaveAttribute("autocapitalize", "none");
      await expect(signup(page).locator("[name=password]")).toHaveAttribute("autocomplete", "new-password");
      await fillRegistration(page);
      await signup(page).locator("[name=password]").press("Enter");
      await expect(page).toHaveURL(url => url.pathname + url.search + url.hash === question);
      expect(calls).toEqual(["register", "login"]);
    });

    test("an interrupted sign-in retries only sign-in", async () => {
      loginStatus = 503;
      await page.goto(registration, { waitUntil: "domcontentloaded" });
      await fillRegistration(page);
      await signup(page).getByRole("button", { name: "Create account", exact: true }).click();
      await expect(signup(page).getByText("Account created. Sign in to continue.")).toBeVisible();
      await expect(signup(page).getByRole("alert").last()).toBeVisible();
      loginStatus = 200;
      await signup(page).getByRole("button", { name: "Sign in", exact: true }).click();
      await expect(page).toHaveURL(url => url.pathname + url.search + url.hash === question);
      expect(calls).toEqual(["register", "login", "login"]);
    });

    test("invalid fields show an explanation and keep the other entries", async () => {
      await page.goto(registration, { waitUntil: "domcontentloaded" });
      await fillRegistration(page);
      const name = signup(page).locator("[name=displayName]");
      const password = signup(page).locator("[name=password]");
      await name.fill(" А ");
      await password.fill("ю".repeat(40));
      await password.press("Enter");
      await expect(name).toBeFocused();
      await expect(name).toHaveAccessibleDescription("Enter a name of 2 to 160 characters.");
      await expect(password).toHaveAttribute("aria-invalid", "true");
      await expect(signup(page).locator("[name=username]")).toHaveValue("qa-learner.1");
      expect(calls).toEqual([]);
    });

    test("when the server response is lost, double submit sends only one registration", async () => {
      registrationStatus = "network";
      await page.goto(registration, { waitUntil: "domcontentloaded" });
      await fillRegistration(page);
      await signup(page).locator("form").evaluate((form: HTMLFormElement) => {
        form.requestSubmit();
        form.requestSubmit();
      });
      await expect(signup(page).getByText(/could not confirm/)).toBeVisible();
      expect(calls).toEqual(["register"]);
      await signup(page).getByRole("button", { name: "Sign in", exact: true }).click();
      await expect(page).toHaveURL(url => url.pathname + url.search + url.hash === question);
      expect(calls).toEqual(["register", "login"]);
    });

    test("choosing courses later works when the course list fails", async () => {
      courseListUnavailable = true;
      await page.goto("/register", { waitUntil: "domcontentloaded" });
      await expect(signup(page).getByRole("alert", { name: "" }).filter({ hasText: "Courses could not load" })).toBeVisible();
      await signup(page).getByRole("button", { name: "Choose courses later" }).click();
      await expect(signup(page).locator("[name=displayName]")).toBeFocused();
      await fillRegistration(page);
      await signup(page).locator("[name=email]").fill("qa@example.invalid");
      await signup(page).getByRole("button", { name: "Create account" }).click();
      await expect(page).toHaveURL(url => url.pathname === "/");
      expect(calls).toEqual(["register", "login"]);
    });
  });
}
