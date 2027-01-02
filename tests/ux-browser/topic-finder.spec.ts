import { expect, test } from "@playwright/test";
import { fits, localOnly } from "./public-lesson-checks";

const indexPath = "/api/learning/search-index";
const symmetry = "/courses/maths4u-0862-stage-7/topics/lower-0862-s7-polygons-symmetry";
const vectors = "/lessons/9231/fp1/vector-fundamentals";

for (const width of [375, 1280]) {
  test.describe("Unified finder at " + width, () => {
    test.use({ viewport: { width, height: 812 }, hasTouch: width === 375 });
    test.beforeEach(async ({ context, baseURL }) => localOnly(context, baseURL));

    test("one lazy public index serves the whole session on Home and the topic opens practice directly", async ({ page }) => {
      const urls: URL[] = [], errors: string[] = [];
      page.on("pageerror", err => errors.push(err.message));
      page.on("request", r => {
        const url = new URL(r.url());
        if (url.pathname === indexPath) urls.push(url);
      });
      await page.goto("/");
      const input = page.locator("#discovery-q");
      await expect(input).toBeInViewport();
      await expect(page.locator(".discovery-hero .discovery-actions a")).toHaveCount(3);
      await fits(page);
      expect(urls).toHaveLength(0);
      const response = page.waitForResponse(r => new URL(r.url()).pathname === indexPath);
      await input.fill("FP1 6.1");
      const result = await response;
      expect(result.status()).toBe(200);
      expect(result.headers()["cache-control"]).toContain("no-store");
      const index = await result.json();
      expect(index.selectedCourses).toBeUndefined();
      expect(JSON.stringify(index)).not.toMatch(/exam-archive|\/presentations|prompt_html|marking_criteria|sessionId/);
      const rows = page.locator(".discovery-results li");
      await expect(rows).toHaveCount(1);
      await expect(rows.first().getByText("Start lesson")).toHaveAttribute("href", vectors + "#show/60");
      await input.clear();
      await expect(rows).toHaveCount(0);
      await input.fill("Year 7 symmetry");
      const first = rows.first();
      await expect(first).toContainText("Identifying the symmetry of 2D shapes");
      await expect(first.locator(".discovery-title")).toHaveAttribute("href", symmetry);
      await expect(first.getByText("Practice", { exact: true })).toHaveAttribute("href", symmetry + "#practice");
      await expect(first.getByText("Practice", { exact: true })).toBeInViewport();
      await fits(page);
      expect(urls).toHaveLength(1);
      expect(urls[0].searchParams.has("q")).toBe(false);
      await first.getByText("Practice", { exact: true }).click();
      await expect(page).toHaveURL(symmetry + "#practice");
      await expect(page.getByText("Question 1 of 24", { exact: true }).first()).toBeInViewport();
      await page.goBack();
      await expect(input).toHaveValue("Year 7 symmetry");
      await expect(rows.first().locator(".discovery-title")).toHaveAttribute("href", symmetry);
      expect(errors).toEqual([]);
    });

    test("a full search keeps its topic on Back and enters the selected 0580 set", async ({ page }) => {
      await page.goto("/search?q=9709");
      await expect(page.locator(".discovery-results li")).toHaveCount(25);
      await page.getByRole("button", { name: "Show more results" }).click();
      await expect(page.locator(".discovery-results li")).toHaveCount(50);
      const input = page.locator("#discovery-q");
      await input.fill("FP1 6.1");
      const first = page.locator(".discovery-results li").first();
      await expect(first).toContainText("Vector fundamentals");
      await first.getByText("Start lesson").click();
      await expect(page).toHaveURL(vectors + "#show/60");
      await expect(page.getByRole("button", { name: "Close lesson" })).toBeVisible();
      await page.goBack();
      await expect(input).toHaveValue("FP1 6.1");
      await input.fill("0580 prime numbers");
      const quick = first.getByText("Practice", { exact: true });
      const target = "/practice?chapter=number-types&topic=prime-products";
      await expect(quick).toHaveAttribute("href", target);
      await fits(page);
      await quick.click();
      await expect(page).toHaveURL(target);
      await expect(page.getByRole("combobox", { name: "Topic", exact: true })).toHaveValue("prime-products");
      await expect(page.locator("main [data-question-id]").first()).toBeVisible();
      await fits(page);
    });
  });
}

test("Unified finder submits a working GET form without JavaScript", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false });
  try {
    await localOnly(context, baseURL);
    const page = await context.newPage();
    await page.goto("/");
    await page.locator("#discovery-q").fill("Year 7 symmetry");
    await page.locator(".discovery-search button").click();
    await expect(page.locator(".discovery-results li").first().locator(".discovery-title")).toHaveAttribute("href", symmetry);
  } finally {
    await context.close();
  }
});

test("Unified finder keeps the query when expanding a student's empty scope", async ({ page, context, baseURL }) => {
  await localOnly(context, baseURL);
  await page.route("**" + indexPath + "*", route => route.fulfill({ json: { items: [], selectedCourses: [] } }));
  await page.goto("/");
  await page.locator("#discovery-q").fill("FP1 6.1");
  await expect(page.locator(".discovery-results li")).toHaveCount(0);
  const widen = page.getByRole("link", { name: "search all courses" });
  await expect(widen).toHaveAttribute("href", "/search?q=FP1+6.1&scope=all");
  await widen.click();
  await expect(page.locator(".discovery-results li")).toHaveCount(1);
  await expect(page.locator(".discovery-results li")).toContainText("Vector fundamentals");
});

test("Unified finder still opens full search if the preview fails", async ({ page, context, baseURL }) => {
  await localOnly(context, baseURL);
  await page.route("**" + indexPath + "*", route => route.abort());
  await page.goto("/");
  await page.locator("#discovery-q").fill("Year 7 symmetry");
  const retry = page.getByRole("link", { name: "Open search results" });
  await expect(retry).toHaveAttribute("href", "/search?q=Year+7+symmetry");
  await retry.click();
  await expect(page.locator(".discovery-results li").first().locator(".discovery-title")).toHaveAttribute("href", symmetry);
});
