import { readFile } from "node:fs/promises";
import { expect, test, type Browser, type Page } from "@playwright/test";
import chapter from "../../content/original/9709-m1/kinematics-v1.json";
import edition from "../../content/original/9709-m1/kinematics-stage12b-velocity.json";

const course = "/courses/" + chapter.course.slug;
const lesson = (id: string) => course + "/topics/" + id;
const motion = "orig_9709_m1_kin_motion";
const constant = "orig_9709_m1_kin_constant";
const graphs = "orig_9709_m1_kin_velocity_graphs";
const modelSection = "#start-and-end-velocities";
const topicModel = lesson(constant) + modelSection;
const written = lesson(graphs) + "?exam=arena9709m1-ch01-exam-009#challenge";
const viewer = (page: Page, tab: "practice" | "challenge") => page.locator(`#${tab} [data-question-viewer]`);

async function syntheticSession(browser: Browser, baseURL: string | undefined, role: "student" | "teacher") {
  const file = process.env.ARENA_UX_ACCOUNTS_FILE;
  expect(file).toBeTruthy();
  expect(new URL(baseURL!).hostname).toBe("127.0.0.1");
  const account = JSON.parse(await readFile(file!, "utf8"))[role];
  expect(account.username).toMatch(new RegExp("^stage2\\.qa\\." + role + "\\."));
  const context = await browser.newContext({ baseURL });
  expect((await context.request.post("/api/auth/login", { data: account, headers: { Origin: baseURL! } })).status()).toBe(200);
  return context;
}

test("the Kinematics chapter and all five existing lesson routes render at desktop and mobile widths", async ({ page }) => {
  for (const width of [1280, 375]) {
    await page.setViewportSize({ width, height: 900 });
    expect((await page.goto(course + "/chapters/kinematics"))?.status()).toBe(200);
    await expect(page.locator("[data-course-reader] h1")).toBeVisible();
    for (const target of chapter.lessons) {
      const exam = edition.questions.find(question => question.lesson === target.key && question.collection === "exam");
      const suffix = exam ? "?exam=" + exam.id + "#challenge" : "";
      expect((await page.goto(lesson(target.id) + suffix))?.status()).toBe(200);
      await expect(page.getByRole("heading", { name: target.title, exact: true })).toBeVisible();
      await expect(page.locator(".square-nav a")).toHaveCount(5);
      await expect(page.locator("#examples li a").first()).toBeVisible();
      await expect(viewer(page, "challenge").locator(".square-question")).toHaveCount(1);
      if (exam) await expect(viewer(page, "challenge")).toHaveAttribute("data-question-id", exam.id);
      await expect(page.locator(".katex-error")).toHaveCount(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);
    }
  }
  const search = await page.goto("/search?q=" + encodeURIComponent("Constant acceleration"));
  expect(search?.status()).toBe(200);
  await expect(page.locator(`a[href="${lesson(constant)}"]`).first()).toBeVisible();
});

test("the uniform acceleration explorer handles a turnaround, limits and keyboard controls", async ({ page }) => {
  for (const width of [1280, 375]) {
    await page.goto("about:blank");
    await page.setViewportSize({ width, height: 900 });
    expect((await page.goto(topicModel))?.status()).toBe(200);
    const reader = page.locator("[data-course-reader]");
    const display = reader.getByRole("group", { name: "Reading display" });
    if (width === 375) {
      await reader.getByRole("button", { name: "Show contents", exact: true }).filter({ visible: true }).click();
      await expect(page.getByRole("dialog", { name: "Course contents" }).locator('a[aria-current="page"]')).toBeVisible();
      await page.keyboard.press("Escape");
    }
    await display.getByRole("button", { name: "Focus mode", exact: true }).click();
    await expect(reader).toHaveAttribute("data-reader-focus", "true");
    await page.keyboard.press("Escape");
    await expect(reader).not.toHaveAttribute("data-reader-focus", "true");
    if (width === 1280) {
      await display.getByRole("button", { name: "Fullscreen", exact: true }).click();
      await expect.poll(() => page.evaluate(() => !!document.fullscreenElement)).toBe(true);
      await display.getByRole("button", { name: "Exit fullscreen", exact: true }).click();
    }
    const model = page.locator('[data-mechanics-explorer="uniform-acceleration"]');
    const status = model.getByRole("status");
    const time = model.getByRole("spinbutton", { name: "Elapsed time (s)" });
    const slider = model.getByRole("slider", { name: "Elapsed time (s) slider" });
    await expect(status).toContainText("Velocity: 2 m/s");
    await expect(status).toContainText("Displacement: 15 m");
    await slider.press("Home");
    await expect(status).toContainText("Distance: 0 m");
    await time.fill("4");
    await expect(status).toContainText("Velocity: 0 m/s");
    await expect(status).toContainText("Distance: 16 m");
    await slider.press("End");
    await expect(time).toHaveValue("8");
    await expect(status).toContainText("Velocity: -8 m/s");
    await expect(status).toContainText("Displacement: 0 m");
    await expect(status).toContainText("Distance: 32 m");
    await model.getByRole("combobox", { name: "Graph" }).selectOption("position");
    await expect(model.getByRole("img", { name: "Displacement (m) against time" })).toBeVisible();
    await model.getByRole("combobox", { name: "Graph" }).selectOption("acceleration");
    await expect(model.getByRole("img", { name: "Acceleration (m/s²) against time" })).toBeVisible();
    await model.getByRole("spinbutton", { name: "Acceleration (m/s²)" }).fill("0");
    await expect(status).toContainText("Distance: 64 m");
    await time.fill("8.1");
    await expect(model.getByRole("alert")).toBeVisible();
    await model.getByRole("button", { name: "Reset explorer" }).click();
    await expect(time).toHaveValue("3");
    await expect(model.getByRole("img", { name: "Velocity (m/s) against time" })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);
  }
});

test("prior progress, exact and rounded grading, bookmarks and both question views work", async ({ browser, baseURL }) => {
  const context = await syntheticSession(browser, baseURL, "student");
  try {
    const page = await context.newPage();
    await page.goto(lesson(motion) + "?item=M4U-9709-M1-KIN-MOT-01-0#practice");
    await expect(viewer(page, "practice").locator('[aria-current="step"]')).toHaveAttribute("aria-label", /Correct \(automatic check\)/);
    await page.goto(lesson(motion) + "?item=arena9709m1-ch01-short-005#practice");
    const practice = viewer(page, "practice");
    for (const [value, correct] of [["2.5", false], ["32/13", true], ["2.46", true]] as const) {
      await practice.locator("form").getByRole("textbox").fill(value);
      const pending = page.waitForResponse(response => response.url().includes("/check") && response.request().method() === "POST");
      await practice.getByRole("button", { name: "Check answer", exact: true }).click();
      expect((await (await pending).json()).correct).toBe(correct);
    }
    await practice.getByRole("button", { name: "Save question" }).click();
    await expect(practice.getByRole("button", { name: "Remove bookmark" })).toBeVisible();
    await page.reload();
    await practice.getByRole("button", { name: "Remove bookmark" }).click();
    await expect(practice.getByRole("button", { name: "Save question" })).toBeVisible();
    await page.goto(written);
    const exam = viewer(page, "challenge");
    await expect(exam.getByRole("list", { name: "Marks by part" })).toBeVisible();
    await expect(exam.getByRole("button", { name: "Worked solution", exact: true })).toBeDisabled();
    await exam.getByRole("button", { name: "I’ve finished on paper" }).click();
    await exam.getByRole("button", { name: "Worked solution", exact: true }).click();
    await expect(exam.locator(".support-solution")).toBeVisible();
    await exam.getByRole("button", { name: "All questions" }).click();
    await expect(exam.getByRole("list", { name: "Textbook exercise" }).getByRole("button", { name: /Work on question/ }).first()).toBeVisible();
  } finally {
    await context.close();
  }
});

test("the teacher deck includes the model and student preview can reveal worked solutions", async ({ browser, baseURL }) => {
  const context = await syntheticSession(browser, baseURL, "teacher");
  try {
    const response = await context.request.get("/api/teaching/topics/" + constant + "/classroom");
    expect(response.status()).toBe(200);
    const deck = await response.json();
    expect(deck.slides).toEqual(expect.arrayContaining([expect.objectContaining({
      kind: "explorer", block: expect.objectContaining({ kind: "uniformAcceleration" }),
    })]));
    const page = await context.newPage();
    await page.goto(topicModel);
    await expect(page.locator("[data-contextual-tools]")).toHaveCount(1);
    expect((await context.request.post("/api/view/enter", {
      headers: { Origin: baseURL! }, data: { mode: "ROLE", role: "STUDENT" },
    })).status()).toBe(200);
    await page.goto(written);
    const exam = viewer(page, "challenge");
    await expect(page.locator("[data-contextual-tools]")).toHaveCount(0);
    await exam.getByRole("button", { name: "I’ve finished on paper" }).click();
    await exam.getByRole("button", { name: "Worked solution", exact: true }).click();
    await expect(exam.locator(".support-solution")).toBeVisible();
  } finally {
    await context.close();
  }
});
