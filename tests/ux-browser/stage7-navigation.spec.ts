import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

const course = "/courses/maths4u-0862-stage-7";
const symmetry = course + "/topics/lower-0862-s7-polygons-symmetry";

for (const [width, height] of [[375, 812], [1280, 800]]) {
  test(`chapter 3 opens a visible first answer at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto(course);
    const directory = page.locator("[data-stage-seven-lessons]");
    const chapter = directory.getByText("Chapter 3 · Shape and measure", { exact: true });
    await expect(chapter).toBeInViewport();
    await chapter.click();
    await directory.getByRole("link", { name: "Practice", exact: true }).first().click();
    await expect(page).toHaveURL(url => url.pathname === symmetry && url.hash === "#practice");
    const practice = page.locator("#practice");
    const heading = practice.getByRole("heading", { name: "Question 1 of 24" });
    await expect(heading).toBeInViewport();
    await expect(practice.getByLabel("Your answer").first()).toBeInViewport();
    await expect(practice.getByRole("navigation", { name: "Question navigation", exact: true })).toBeHidden();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await page.goBack();
    await expect(directory.getByRole("link", { name: "3.1 Regular polygons and symmetry" })).toBeVisible();
  });
}

test("search, topic anchors, question history, shared URLs and resume work in Stage 7", async ({ page }) => {
  await page.goto(course);
  const search = page.getByRole("searchbox");
  const directory = page.locator("[data-stage-seven-lessons]");
  for (const term of ["sym", "симметрия", "3.1"]) {
    await search.fill(term);
    await expect(directory.getByRole("link", { name: "3.1 Regular polygons and symmetry" })).toBeVisible();
    await expect(directory.getByRole("link", { name: "Rotational symmetry" })).toBeVisible();
  }
  await search.fill("Chapter 3");
  await expect(directory.locator("summary")).toHaveCount(1);
  await search.fill("symmetry");
  await directory.getByRole("link", { name: "Lines of symmetry", exact: true }).click();
  await expect(page).toHaveURL(url => url.hash === "#mirror");
  const lessonNav = page.getByRole("navigation", { name: "Lesson sections" });
  await lessonNav.getByRole("link", { name: "Practice", exact: true }).click();

  const practice = page.locator("#practice");
  const menu = practice.locator("details").filter({ has: page.getByRole("navigation", { name: "Question navigation", includeHidden: true }) });
  await menu.locator("summary").click();
  await page.keyboard.press("Escape");
  await expect(menu.locator("summary")).toBeFocused();
  await menu.locator("summary").click();
  await menu.getByRole("button", { name: /^Question 5 ·/ }).click();
  await expect(menu).not.toHaveAttribute("open", "");
  await expect(practice.getByRole("heading", { name: "Question 5 of 24" })).toBeInViewport();
  await practice.getByText("Share this question 5", { exact: true }).click();
  const link = practice.getByRole("textbox", { name: "Direct link" });
  await expect(link).toHaveValue(/^http.*\?item=.*#practice$/);
  const sharedUrl = await link.inputValue();
  await practice.getByRole("button", { name: "Show QR code" }).click();
  await expect(practice.getByRole("img", { name: "Direct link QR code" })).toBeVisible();
  await practice.getByRole("button", { name: "Next question", exact: true }).click();
  await expect(practice.getByRole("heading", { name: "Question 6 of 24" })).toBeInViewport();
  await page.goBack();
  await expect(practice.getByRole("heading", { name: "Question 5 of 24" })).toBeVisible();
  await page.goto(sharedUrl);
  await page.reload();
  await expect(practice.getByRole("heading", { name: "Question 5 of 24" })).toBeInViewport();
  await page.goto(symmetry + "#practice");
  await expect(practice.getByRole("heading", { name: "Question 1 of 24" })).toBeInViewport();
  await menu.locator("summary").click();
  await menu.getByRole("button", { name: "Resume question 5" }).click();
  await expect(practice.getByRole("heading", { name: "Question 5 of 24" })).toBeInViewport();
  await menu.locator("summary").click();
  await menu.getByRole("button", { name: "All questions", exact: true }).click();
  await expect(practice.getByRole("list", { name: "Textbook exercise" })).toBeVisible();
});

test("student and View as student use the same first-question flow", async ({ browser, baseURL }) => {
  const file = process.env.ARENA_STAGE7_TEST_ACTORS;
  test.skip(!file, "Requires isolated QA student and teacher accounts.");
  expect(new URL(baseURL!).hostname).toBe("127.0.0.1");
  const fixture = JSON.parse(await readFile(file!, "utf8"));
  for (const role of ["student", "teacher"]) {
    const context = await browser.newContext({ baseURL, viewport: { width: 375, height: 812 } });
    try {
      const headers = { Origin: baseURL! };
      expect((await context.request.post("/api/auth/login", { headers,
        data: { username: fixture.users[role].username, password: fixture.password } })).status()).toBe(200);
      if (role === "teacher") {
        expect((await context.request.post("/api/view/enter", { headers, data: { mode: "ROLE", role: "STUDENT" } })).status()).toBe(200);
      }
      const page = await context.newPage();
      await page.goto(symmetry + "#practice");
      const practice = page.locator("#practice");
      const answer = practice.getByLabel("Your answer").first();
      await expect(answer).toBeInViewport();
      await expect(answer).toBeEnabled();
      await practice.getByRole("button", { name: "I’m stuck", exact: true }).click();
      await practice.getByRole("button", { name: "Worked solution", exact: true }).click();
      await expect(practice.locator(".support-solution")).toBeVisible();
    } finally {
      await context.close();
    }
  }
});
