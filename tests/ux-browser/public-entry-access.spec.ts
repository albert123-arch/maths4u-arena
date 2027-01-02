import { expect, test } from "@playwright/test";

test("a guest cannot discover or open the protected archive", async ({ page, request }) => {
  for (const path of ["/", "/practice", "/library?pageSize=1", "/lessons"]) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    expect(await response.text()).not.toMatch(/href=["']\/exam-archive/);
  }
  const archive = await page.goto("/exam-archive");
  expect(archive?.status()).toBe(404);
  await expect(page.locator('a[href*="/exam-archive"]')).toHaveCount(0);
  await expect(page.locator("body")).not.toContainText(/Exam archive|Exam Archive|Topicwise/);
  for (const path of ["", "/topics/unavailable?activity=exam&cards=1", "/papers/unavailable?cards=1"]) {
    const response = await request.get("/api/exam-archive" + path);
    expect(response.status()).toBe(404);
    expect(response.headers()["cache-control"]).toContain("no-store");
  }
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("/lessons</loc>");
  expect(sitemap).toContain("/practice</loc>");
  expect(sitemap).not.toContain("/exam-archive");
});

test("the header follows the server grant and removes expired and revoked links", async ({ page }) => {
  const user = { id: "navigation-test", displayName: "Student", status: "ACTIVE", roles: [{role:"STUDENT"}] };
  let permitted = false, until: number | null = null;
  await page.route("**/api/auth/me", route => route.fulfill({ json: {
    user, lens: null, examArchive: permitted, examArchiveUntil: until, presentations: false,
  } }));
  await page.goto("/");
  await expect(page.locator(".header-account-name")).toContainText("Student");
  const archive = page.locator('#site-navigation a[href="/exam-archive"]');
  await expect(archive).toHaveCount(0);
  const focus = () => page.evaluate(() => { window.dispatchEvent(new Event("focus")); });
  permitted = true;
  until = Date.now() + 2200;
  await focus();
  await expect(archive).toBeVisible();
  await expect(archive).toHaveCount(0);
  until = Date.now() + 86400000;
  await focus();
  await expect(archive).toBeVisible();
  permitted = false;
  await focus();
  await expect(archive).toHaveCount(0);
});

for (const width of [375, 1280]) {
  test("from the lesson book to the course question bank at " + width, async ({ page }) => {
    await page.setViewportSize({width, height: 840});
    const errors: string[] = [];
    page.on("pageerror", e => errors.push(e.message));
    await page.goto("/lessons");
    const nav = page.getByRole("navigation", {name: "Learning shortcuts"});
    await nav.getByRole("link", {name: /Practice/}).click();
    const course = page.getByLabel("Practice course", {exact: true});
    await expect(course).toBeVisible();
    await expect(page.locator("main .question-context .question-label").first()).toHaveText("Skill");
    const id = await course.locator("optgroup option").filter({hasText: "0580"}).first().getAttribute("value");
    expect(id).toBeTruthy();
    await course.selectOption(id!);
    await expect(page).toHaveURL(url => url.pathname === "/library" &&
      url.searchParams.get("course") === id && url.searchParams.get("pageSize") === "10");
    await expect(page.getByLabel("Course", {exact:true})).toHaveValue(id!);
    const results = page.locator("main .catalog-task");
    await expect(results.first()).toBeVisible();
    expect(await results.count()).toBeLessThanOrEqual(10);
    await results.first().locator("summary").first().click();
    await expect(results.first().locator(".task-body .question-label")).toHaveText("Question");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(errors).toEqual([]);
  });
}
