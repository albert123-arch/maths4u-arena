import { expect, test } from "@playwright/test";

test("a slow course transition acknowledges four taps once", async ({ page }) => {
  await page.setViewportSize({ width:390, height:812 });
  const path = "/courses/maths4u-0862-stage-7";
  let taps = 0, requests = 0;
  await page.route("**/courses/maths4u-0862-stage-7*", async route => {
    if (taps && new URL(route.request().url()).pathname === path) {
      requests++;
      await new Promise(resolve => setTimeout(resolve, 1300));
    }
    await route.continue();
  });
  await page.goto("/courses");
  const link = page.locator('a[href="' + path + '"]').first();
  await link.scrollIntoViewIfNeeded();
  await page.waitForLoadState("networkidle");
  taps++;
  await link.click({noWaitAfter:true});
  await expect(link).toHaveAttribute("aria-busy","true");
  await expect(link.getByRole("status")).toContainText("Opening");
  for (; taps < 4; taps++) await link.evaluate(el => (el as HTMLElement).click());
  await expect(page).toHaveURL(new RegExp(path + "$"));
  expect(requests).toBe(1);
});

for (const width of [375,1280]) test("FP1 3.7 opens a question and keeps its place at " + width, async ({page}) => {
  await page.setViewportSize({width,height:812});
  const topic = "/courses/maths4u-9231-fp1/topics/fp1_series_mixed";
  await page.goto(topic + "?start=practice#practice");
  const card = page.locator("#practice");
  const question = card.locator(".square-question").first();
  await expect(question).toBeVisible();
  await expect(page.locator('a[href="/library"]').first()).toHaveText("Question bank");
  await expect(page.locator('a[href="/library"]').filter({hasText:/^Practice$/})).toHaveCount(0);
  const nav = card.locator(".square-question-nav");
  await expect.poll(async () => (await question.boundingBox())!.y).toBeLessThan(300);
  expect((await question.boundingBox())!.y).toBeLessThan((await nav.boundingBox())!.y);
  const position = card.locator(".square-question-position");
  await expect(position).toContainText("Question 1");
  await nav.getByRole("button",{name:/Next/}).click();
  await expect(position).toContainText("Question 2");
  await expect(page).toHaveURL(/\?item=.*#practice$/);
  await page.goBack();
  await expect(position).toContainText("Question 1");
  if (width === 1280) {
    const search = page.getByRole("searchbox",{name:"Search contents"});
    await search.fill("3.7");
    await expect(page.getByRole("link",{name:"Practice 3.7",exact:true})).toHaveAttribute("href",topic+"?start=practice#practice");
  }
});
