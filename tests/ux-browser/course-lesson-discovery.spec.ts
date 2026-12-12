import { test, expect } from "@playwright/test";

test("each public course can find a numbered lesson and open its first question", async ({ page, request }) => {
  test.setTimeout(360000);
  const catalogue = await request.get("/api/catalog/courses?browse=public", { timeout: 90000 });
  expect(catalogue.ok()).toBe(true);
  const courses = (await catalogue.json() as Array<{
    slug: string; locked: boolean; chapters: Array<{ topics: Array<{ id: string; title: string }> }>;
  }>).filter(course => !course.locked && course.chapters[0]?.topics.length);
  expect(courses.length).toBeGreaterThanOrEqual(14);
  for (const course of courses) {
    await page.setViewportSize({ width: 375, height: 812 });
    const lesson = course.chapters[0].topics[0];
    await page.goto("/courses/" + course.slug);
    const directory = page.locator("[data-course-lessons]");
    const input = directory.getByRole("searchbox");
    await input.fill(lesson.title);
    await expect(directory.getByRole("link", { name: "1.1 " + lesson.title, exact: true }), course.slug).toBeVisible();
    await input.fill("1.1");
    await expect(directory.getByRole("button", { name: "Clear search" })).toBeVisible();
    await expect(directory.getByRole("link", { name: "Practice", exact: true })).toHaveCount(1);
    await directory.getByRole("link", { name: "Practice", exact: true }).click({ timeout: 90000 });
    await expect(page).toHaveURL(new RegExp("/topics/" + lesson.id + "\?.*#practice$"));
    const practice = page.locator("#practice");
    await expect(practice).toBeInViewport();
    const question = practice.locator(".square-question,.catalog-task").first();
    await expect(question).toBeInViewport();
  }
});

test("start Practice at question one and keep a separate route back to saved work", async ({ page }) => {
  const path = "/courses/maths4u-9709-p1/topics/orig_quadratics_factorisation";
  const practice = page.locator("#practice [data-question-viewer]");
  await page.goto(path + "?start=practice#practice", { timeout: 90000 });
  await expect(page.locator("#notes[data-interactive]")).toBeAttached();
  const first = await practice.getAttribute("data-question-id");
  expect(first).toBeTruthy();
  await practice.getByRole("button", { name: "Next question", exact: true }).click();
  await expect(practice).not.toHaveAttribute("data-question-id", first!);
  const saved = await practice.getAttribute("data-question-id");
  await page.goto(path + "?start=practice#practice", { timeout: 90000 });
  await expect(practice).toHaveAttribute("data-question-id", first!);
  await practice.locator("details").filter({ has: page.getByRole("navigation", { name: "Question navigation", includeHidden: true }) }).locator("summary").click();
  await practice.getByRole("button", { name: "Resume question 2", exact: true }).click();
  await expect(practice).toHaveAttribute("data-question-id", saved!);
});
