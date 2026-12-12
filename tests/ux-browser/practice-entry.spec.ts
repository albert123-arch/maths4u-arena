import { expect, test, webkit } from "@playwright/test";

test("related written problem titles wrap at phone width", async ({baseURL}) => {
  test.setTimeout(120000);
  const browser = await webkit.launch({channel:undefined});
  try {
    const page = await browser.newPage({baseURL, viewport:{width:375,height:844}});
    for (const topic of ["fp1_vectors_fundamentals", "fp1_induction_bounds", "fp2_hyperbolic_equations", "fp2_matrices2_parameters"]) {
      await page.goto("/courses/maths4u-9231-" + topic.slice(0,3) + "/topics/" + topic + "?start=practice#practice");
      const links = page.getByRole("navigation", {name:"Related written problems"}).getByRole("link");
      await expect(links.first()).toBeVisible();
      expect(await links.evaluateAll(nodes => nodes.every(node => node.scrollWidth <= node.clientWidth + 1
        && node.getBoundingClientRect().right <= innerWidth + 1)),topic).toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth),topic).toBeLessThanOrEqual(376);
    }
  } finally { await browser.close(); }
});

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

test("WebKit Back during reload uses the first practice item even before hydration",async({baseURL})=>{
  expect(new URL(baseURL!).hostname).toBe("127.0.0.1");
  const browser=await webkit.launch({channel:undefined});
  try {
    const page=await browser.newPage({baseURL,viewport:{width:375,height:812}});
    const url="/courses/maths4u-9231-fp1/topics/fp1_series_mixed?start=practice#practice";
    const position=page.locator("#practice .square-question-position");
    await page.goto(url);
    await page.locator("#notes[data-interactive]").waitFor({state:"attached",timeout:55000});
    await expect(position).toContainText("Question 1");
    await page.locator("#practice .square-question-nav").getByRole("button",{name:/Next/}).click();
    await expect(page).toHaveURL(/\?item=arena-series-endpoint#practice$/);
    await page.reload({waitUntil:"domcontentloaded"});
    await expect(position).toContainText("Question 2");
    await page.goBack();
    await expect(page).toHaveURL(new URL(url,baseURL).href);
    await expect(position).toContainText("Question 1");
    await expect(page.locator("#practice .square-question").first()).toBeVisible();
  } finally {await browser.close()}
});
