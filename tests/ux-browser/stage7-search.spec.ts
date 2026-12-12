import { expect, test } from "@playwright/test";

const course = "/courses/maths4u-0862-stage-7";
const root = course + "/topics/lower-0862-s7-";
const averages = root + "averages-range";
const median = averages + "?item=lower-0862-s7-averages-range-P02-0#practice";

test("Year 7 directory distinguishes chapter, lesson, concept and note-only results", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(course);
  const directory = page.locator("[data-stage-seven-lessons]");
  await expect(page.locator('a[hreflang="ru"], input[name="account-language"]')).toHaveCount(0);
  const search = directory.getByRole("searchbox");
  const rows = directory.getByRole("listitem");
  for (const term of ["3", "Chapter 3"]) {
    await search.fill(term);
    await expect(rows).toHaveCount(6);
  }
  for (const term of ["3.1", "3,1", "lesson 3.1", "Symmetry"]) {
    await search.fill(term);
    await expect(rows).toHaveCount(1);
    await expect(rows.first()).toContainText("3.1");
  }
  for (const [term, number, section, uid] of [
    ["HCF", "1.4", "factors", "P01-0"], ["LCM", "1.4", "multiples", "P02-0"],
    ["percentages", "4.1", "percentages", "P03-0"], ["median", "8.5", "median", "P02-0"],
  ]) {
    await search.fill(term);
    await expect(rows.first()).toContainText(number);
    await expect(rows.first().locator(`a[href$="#${section}"]`)).toBeVisible();
    await expect(rows.first().getByRole("link", { name: /Try a question/ })).toHaveAttribute("href", new RegExp(uid + "#practice$"));
  }
  await search.fill("lines");
  await expect(rows.nth(0)).toContainText("Angles on parallel lines");
  await expect(rows.nth(1)).toContainText("Straight line graphs");
  await search.fill("mode");
  await expect(rows.first().locator('a[href$="#mode-range"]')).toBeVisible();
  await expect(rows.first().getByRole("link", { name: /Try a question/ })).toHaveCount(0);
  await search.press("Escape");
  await expect(search).toHaveValue("");
});

test("median opens question 2, Practice starts at 1 and Resume returns to 2", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto(course);
  const search = page.getByRole("searchbox");
  await search.fill("median");
  await page.getByRole("link", { name: "Median", exact: true }).click();
  await expect(page.locator("#median-title")).toBeInViewport();
  await page.goBack();
  await expect(search).toHaveValue("median");
  await page.getByRole("link", { name: "Try a question on Median" }).click();
  await expect(page).toHaveURL(url => url.pathname + url.search + url.hash === median);
  const practice = page.locator("#practice");
  const question = practice.locator("[data-question-id]");
  await expect(question).toContainText("Find the median");
  await expect(page.locator('a[hreflang="ru"], input[name="account-language"]')).toHaveCount(0);
  await expect(practice.getByRole("button", { name: "Check answer", exact: true })).toBeInViewport();
  await expect(question.locator(".support-solution")).toBeHidden();
  const answer = practice.locator('input[name="answer"]');
  await answer.fill("19");
  await page.goBack();
  await expect(search).toHaveValue("median");
  await page.getByRole("link", { name: "Practice", exact: true }).click();
  await expect(question).toContainText("Find the mean");
  await expect(answer).toBeEnabled();
  await expect(answer).toHaveValue("");
  await expect(question.locator("h3").first()).toHaveText("Question 1 of 24");
  await question.locator(":scope > details > summary").click();
  await question.getByRole("button", { name: "Resume question 2" }).click();
  await expect(question).toContainText("Find the median");
  await expect(answer).toHaveValue("19");
  await expect(practice.getByRole("navigation", { name: "Question navigation" })).toBeHidden();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});

test("Year 7 forward links open transformations and scale, separate from previous lessons", async ({ page }) => {
  for (const [source, target, previous] of [
    ["polygons-symmetry", "transformations#reflection", "equations-inequalities"],
    ["ratio-proportion", "scales-coordinates#scale", "calculating-fractions"],
  ]) {
    await page.goto(root + source);
    const notes = page.locator("#notes");
    await expect(notes.getByRole("link", { name: /Previous lesson/ })).toHaveAttribute("href", root + previous);
    await notes.getByRole("navigation", { name: "Related topics" }).getByRole("link").click();
    await expect(page).toHaveURL(url => url.pathname + url.hash === root + target);
    await expect(page.locator("#" + target.split("#")[1] + "-title")).toBeInViewport();
  }
});
