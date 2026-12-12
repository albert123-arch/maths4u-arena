import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

const course = "/courses/maths4u-0862-stage-7";
const symmetry = course + "/topics/lower-0862-s7-polygons-symmetry";
const probability = course + "/topics/lower-0862-s7-probability-language";

for (const [width, height] of [[375, 812], [1280, 800]]) {
  test(`chapter 3 opens a visible first answer at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto(course);
    const directory = page.locator("[data-stage-seven-lessons]");
    const chapter = directory.getByText("Chapter 3 · Shape and measure", { exact: true });
    await expect(chapter).toBeInViewport();
    await chapter.click();
    await directory.getByRole("link", { name: "Practice", exact: true }).first().click({ timeout: 90000 });
    await expect(page).toHaveURL(url => url.pathname === symmetry && url.hash === "#practice");
    const practice = page.locator("#practice");
    const heading = practice.getByRole("heading", { name: "Question 1 of 24" });
    await expect(heading).toBeInViewport();
    await expect(practice.getByLabel("Your answer").first()).toBeInViewport();
    await expect(practice.getByLabel("Your answer").first()).not.toHaveAttribute("placeholder", "12");
    await expect(practice.getByRole("button", { name: "Check answer", exact: true })).toBeInViewport();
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
  for (const term of ["sym", "Symmetry", "3.1", "3,1", "lesson 3.1"]) {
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

test("chapters can be hidden from the current section and stay hidden across lessons", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(probability + "#scale");
  const sidebar = page.locator("[data-course-reader] > aside");
  const scale = page.locator("#scale-title");
  const bar = page.locator(".square-nav");
  await expect(page.locator("#notes[data-interactive]")).toBeVisible();
  await expect(scale).toBeInViewport();
  await expect(sidebar).toBeInViewport();
  const initialWidth = await scale.evaluate(node => node.clientWidth);
  const openMenu = bar.getByRole("button", { name: /Lesson menu/ });
  await expect(openMenu).toBeInViewport();
  await openMenu.click();
  await page.getByRole("dialog").getByRole("button", { name: "Hide chapters" }).click();
  await expect(sidebar).toBeHidden();
  await expect(scale).toBeInViewport();
  expect(await scale.evaluate(node => node.clientWidth)).toBeGreaterThan(initialWidth);
  await page.reload();
  await expect(bar.getByRole("button", { name: "Show chapters" })).toBeVisible();
  await expect(scale).toBeInViewport();
  await page.goto(symmetry + "#notes");
  await expect(sidebar).toBeHidden();
  await bar.getByRole("button", { name: "Show chapters" }).click();
  await expect(sidebar).toBeInViewport();
  await expect(page.getByRole("link", { name: "Lines of symmetry", exact: true })).toBeVisible();
  await page.goto(course + "/chapters/shape-measure");
  await page.getByRole("button", { name: "Hide chapters" }).click();
  await expect(sidebar).toBeHidden();
  await page.getByRole("button", { name: "Show chapters" }).click();
  await expect(sidebar).toBeVisible();
});

test("Board keeps the lesson clear, supports section jumps and restores the practice question", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(probability + "#notes");
  const nav = page.locator(".square-nav");
  const board = nav.getByRole("button", { name: "Board", exact: true });
  const heading = page.locator("#chance-title");
  const menu = page.getByRole("dialog", { name: "Lesson menu" });
  await expect(page.locator("#notes[data-interactive]")).toBeVisible();
  await expect(heading).toBeInViewport();
  await expect(page.getByText(/^Section 1 of 4 · Core/)).toBeHidden();
  await expect(page.getByText("Lesson glossary", { exact: true }).filter({ visible: true })).toHaveCount(0);
  await board.click();
  await expect(page.locator(".topbar")).toBeHidden();
  await expect(page.locator("[data-course-reader] > aside")).toBeHidden();
  await expect(nav.getByRole("link")).toHaveCount(0);
  await expect(heading).toBeInViewport();
  expect(await heading.evaluate(node => node.getBoundingClientRect().top)).toBeLessThan(48);
  const tools = nav.locator("[data-board-tools]");
  expect(await tools.evaluate(node => node.getBoundingClientRect().left)).toBeGreaterThan(
    await page.locator("#notes").evaluate(node => node.getBoundingClientRect().right));
  await tools.getByRole("button", { name: "Next section" }).click();
  await expect(page.locator("#scale-title")).toBeInViewport();
  await tools.getByRole("button", { name: "Previous section" }).click();
  await expect(heading).toBeInViewport();
  await tools.getByRole("button", { name: /Lesson menu/ }).click();
  await expect(menu).toBeVisible();
  await menu.getByText("Lesson glossary", { exact: true }).click();
  await expect(menu.locator("dt").first()).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(tools).toBeVisible();
  await tools.getByRole("button", { name: /Lesson menu/ }).click();
  await menu.getByRole("link", { name: "Practice", exact: true }).click();
  const question = page.locator("#practice .square-question h3").first();
  await expect(question).toBeInViewport();
  const answer = page.locator("#practice input[type=radio]").first();
  await answer.check();
  await tools.getByRole("button", { name: "Exit board" }).click();
  await expect(nav.getByRole("link", { name: "Notes" })).not.toBeInViewport();
  await expect(question).toBeInViewport();
  await expect(answer).toBeChecked();
  await nav.getByRole("button", { name: /Lesson menu/ }).click();
  await menu.getByRole("button", { name: "Board", exact: true }).click();
  await page.keyboard.press("Escape");
  await expect(nav.getByRole("button", { name: /Lesson menu/ })).toBeInViewport();
  await expect(question).toBeInViewport();
});

test("the 0606 Cubic sketch studio stays clear of the section strip when drawing", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 768 });
  await page.goto("/courses/maths4u-0606/topics/addmaths-0606-equations-inequalities-graphs-cubic-sketches#cubic-feature-lab");
  await expect(page.locator("#notes[data-interactive]")).toBeVisible();
  const surface = page.locator("#cubic-feature-lab [data-sketch-surface]").first();
  await surface.evaluate(el => el.scrollIntoView({ block: "center" }));
  const nav = page.locator(".square-nav");
  const menu = page.getByRole("dialog", { name: "Lesson menu" });
  await expect(nav.getByRole("link", { name: "Examples" })).not.toBeInViewport();
  await expect(nav.getByRole("button", { name: "Lesson menu" })).toBeInViewport();
  await page.getByRole("button", { name: "Close sidebar" }).click();
  await expect(page.locator("#notes > aside")).toBeHidden();
  await expect(surface).toBeInViewport();
  await nav.getByRole("button", { name: "Lesson menu" }).click();
  await menu.getByRole("button", { name: "Board", exact: true }).click();
  await expect(surface).toBeInViewport();
  await expect(page.locator(".topbar")).toBeHidden();
  const canvas = (await surface.boundingBox())!;
  expect(canvas.x + canvas.width).toBeLessThan((await nav.locator("[data-board-tools]").boundingBox())!.x);
  await page.mouse.move(canvas.x + canvas.width * 0.4, canvas.y + canvas.height * 0.5);
  await page.mouse.down();
  await page.mouse.move(canvas.x + canvas.width * 0.55, canvas.y + canvas.height * 0.6, { steps: 8 });
  await page.mouse.up();
  await expect(surface.locator("[data-sketch-stroke]")).toHaveCount(1);
  await nav.getByRole("button", { name: "Exit board" }).click();
  await expect(surface.locator("[data-sketch-stroke]")).toHaveCount(1);
  await expect(nav.getByRole("link", { name: "Practice" })).not.toBeInViewport();
});

test("small screens keep the lesson tabs and the menu within reach", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(probability + "#notes");
  const nav = page.locator(".square-nav");
  for (const width of [375, 320, 768, 1024, 1280, 1536]) {
    await page.setViewportSize({ width, height: 812 });
    await expect.poll(() => nav.evaluate(node => node.scrollWidth - node.clientWidth)).toBeLessThanOrEqual(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
  await page.setViewportSize({ width: 375, height: 812 });
  await nav.getByRole("button", { name: /Lesson menu/ }).click();
  const menu = page.getByRole("dialog", { name: "Lesson menu" });
  await menu.getByRole("link", { name: /chance scale/ }).click();
  await expect(menu).toBeHidden();
  await expect(page.locator("#scale-title")).toBeInViewport();
  await nav.getByRole("link", { name: "Practice", exact: true }).click();
  await expect(page.locator("#practice .square-question h3").first()).toBeInViewport();
  await nav.getByRole("button", { name: /Lesson menu/ }).click();
  await menu.getByRole("button", { name: "Board", exact: true }).click();
  await expect(page.locator("#practice .square-question h3").first()).toBeInViewport();
  await nav.getByRole("button", { name: "Exit board" }).click();
  await expect(nav.getByRole("link", { name: "Practice", exact: true })).toBeInViewport();
});

const otherCourses = [
  "/courses/maths4u-0862-stage-8/topics/lower-0862-s8-equations-intervals",
  "/courses/maths4u-0862-stage-9/topics/lower-0862-s9-linear-systems",
  "/courses/maths4u-0580/topics/igcse-0580-graphs-functions-straight-lines",
  "/courses/maths4u-9709-p1/topics/orig_quadratics_completing_square",
  "/courses/maths4u-9709-m1/topics/orig_9709_m1_forces_force_models",
  "/courses/maths4u-9231-fp2/topics/fp2_differentiation_maclaurin",
  "/courses/maths4u-9231-statistics/topics/stats_pgf_sums",
];

test("Board is available on shared, standalone and legacy course routes", async ({ page }) => {
  test.setTimeout(180_000);
  await page.setViewportSize({ width: 1280, height: 800 });
  for (const lesson of otherCourses) {
    await page.goto(lesson + "#notes");
    await expect(page.locator("#notes[data-interactive]"), lesson).toBeVisible();
    const reader = page.locator("[data-lesson-toolbar]");
    const board = reader.getByRole("button", { name: "Board", exact: true });
    await board.click();
    await expect(page.locator(".topbar")).toBeHidden();
    await expect(reader.getByRole("button", { name: "Exit board" })).toBeInViewport();
    await reader.getByRole("button", { name: "Exit board" }).click();
    await expect(page.locator(".topbar")).toBeVisible();
  }
  await page.goto(otherCourses[3] + "?view=legacy&mode=SHORT");
  await expect(page.getByRole("navigation", { name: "Topic activities" })).toBeVisible();
  await page.getByRole("button", { name: "Board", exact: true }).click();
  await expect(page.getByRole("button", { name: "Exit board" })).toBeInViewport();
  await expect(page.locator(".topbar")).toBeHidden();
});
