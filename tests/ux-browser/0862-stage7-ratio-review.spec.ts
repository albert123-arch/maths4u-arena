import { expect, test, type Page } from "@playwright/test";

const root = "/courses/maths4u-0862-stage-7/topics/lower-0862-s7-";
const ratio = root + "ratio-proportion";
const original = ratio + "#study-check-ratio-whole";
const fresh = original + "-fresh";
const reasoning = root + "explain-with-models#study-check-audit-total-from-one-colour";
const chance = root + "probability-experiments#study-check-s1-try-1";
const practice = (task: string) => ratio + "?item=lower-0862-s7-ratio-proportion-" + task + "-0#practice";

async function follow(page: Page, from: string, href: string) {
  const scope = page.locator(from);
  const destination = new URL(href, page.url()).href;
  await scope.locator(`a[href="${href}"]`).click();
  await expect(page).toHaveURL(destination);
  await expect(page.locator("#notes[data-interactive]")).toBeAttached();
  const anchor = page.locator(new URL(destination).hash);
  await expect(anchor.locator("h2, h3").first()).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
}

const trail = (section: string) => "#" + section + ' nav[aria-label="Continue this skill"]';

for (const width of [375, 1280]) {
  test(`Year 7 ratio review reaches all seven destinations at ${width}px`, async ({ page }) => {
    test.setTimeout(180000);
    await page.setViewportSize({ width, height: 812 });
    const fractions = root + "fraction-links#equivalent";
    await page.goto(fractions);
    await follow(page, trail("equivalent"), ratio + "#share");
    await follow(page, trail("share"), fractions);
    await follow(page, trail("equivalent"), ratio + "#share");
    await follow(page, trail("share"), "#review");
    await follow(page, "#review", reasoning);
    await follow(page, trail("count-the-whole"), original);

    const first = page.locator("#study-check-ratio-whole");
    await first.getByRole("button", { name: "Hint" }).click();
    await first.locator("input").fill("3/8");
    await first.getByRole("button", { name: "Check", exact: true }).click();
    await expect(first.locator('[data-status="correct"]')).toBeVisible();
    await expect(page.locator("#review time")).toHaveCount(0);
    await follow(page, "#review", fresh);
    const second = page.locator("#study-check-ratio-whole-fresh");
    await second.locator("input").fill("4/9");
    await second.getByRole("button", { name: "Check", exact: true }).click();
    await expect(second.locator('[data-status="correct"]')).toBeVisible();
    await expect(page.locator("#review time")).toBeVisible();
    await follow(page, "#study-check-ratio-whole-fresh", reasoning);
    await follow(page, trail("count-the-whole"), chance);
    await follow(page, trail("theory"), original);
    await expect(page.locator("#review time")).toBeVisible();
    await follow(page, "#review", chance);
    await follow(page, trail("theory"), practice("camera"));
    const question = page.locator("#practice .square-question");
    await expect(question).toContainText("A wildlife camera saved 28 clips");
    await expect(question).toBeInViewport();
    await expect(question.locator(".support-solution")).toBeHidden();

    await page.locator("#ratio-order-game summary").click();
    await follow(page, "#ratio-order-game", practice("radio-show"));
    await expect(question).toContainText("The school radio team has 27 minutes");
    await expect(question).toBeInViewport();
    await expect(question.locator(".support-solution")).toBeHidden();
  });
}
