import { readFile } from "node:fs/promises";
import { expect, test, type Locator } from "@playwright/test";

const path = "/courses/maths4u-0862-stage-7/topics/lower-0862-s7-calculating-fractions";
const check = (id: string) => '[data-study-check="s7-fraction-' + id + '"]';
async function answer(form: Locator, values: string[]) {
  for (const [n,value] of values.entries()) await form.getByRole("textbox").nth(n).fill(value);
  await form.getByRole("button", { name: "Check", exact: true }).click();
}

for (const [width,height] of [[360,740],[375,812],[768,1024],[1280,800],[1366,768]]) {
  test(`Ratio of juice to cups at ${width}`, async ({ page }, info) => {
    await page.setViewportSize({width,height});
    await page.goto(path + "#study-check-s7-fraction-jug");
    const lab = page.locator(check("jug"));
    const model = lab.getByRole("img").first();
    await expect(page.locator("#notes[data-interactive]")).toBeVisible();
    await expect(model).toBeInViewport();
    if (width === 1366) {
      await page.locator(".square-nav").getByRole("button", { name: "Board", exact: true }).click();
      await expect(page.locator(".topbar")).toBeHidden();
      await page.locator("[data-board-tools]").getByRole("button", { name: /Lesson menu/ }).click();
      const menu = page.getByRole("dialog", { name: "Lesson menu" });
      await menu.getByText("Share lesson", { exact: true }).click();
      const choice = menu.getByRole("combobox", { name: "Lesson section" });
      for (const id of ["mixed","multiply","divide","shortcuts","fraction-week","study-check-s7-fraction-jug"]) {
        await choice.selectOption(id);
        await expect(menu.getByRole("textbox", { name: "Direct link" })).toHaveValue(new RegExp("#" + id + "$"));
      }
      await page.keyboard.press("Escape");
    }
    await expect(model).toHaveAccessibleName(/3 of 4 parts shaded.*1 of 5 parts shaded/);
    await expect(lab).not.toContainText("twentieths");
    await expect(lab.getByRole("combobox")).toHaveCount(0);
    await answer(lab,["3","3/4","3/20"]);
    await expect(lab.locator('[data-status="retry"]')).toContainText("Juice left");
    await expect(model).toHaveAccessibleName(/15 of 20 parts shaded.*4 of 20 parts shaded/);
    await expect(model).toBeInViewport({ratio:0.99});
    await answer(lab,["3","0.15","3/4"]);
    await expect(lab.locator('[data-status="correct"]')).toBeVisible();
    if (width === 375 || width === 1366) await page.screenshot({path:info.outputPath("jug.png")});
    const toggle = lab.getByText("Try another cup size");
    if (info.project.use.hasTouch) await toggle.tap();
    else await toggle.press("Enter");
    for (const [size, expected] of [["4","3 · Litres left: 0 · Share of next cup: 0"],
      ["3","2 · Litres left: 1/12 · Share of next cup: 1/4"],
      ["6","4 · Litres left: 1/12 · Share of next cup: 1/2"],
      ["8","6 · Litres left: 0 · Share of next cup: 0"]]) {
      await lab.getByRole("combobox").selectOption(size);
      await expect(lab.getByRole("status")).toBeEmpty();
      await lab.getByRole("button", { name: "Pour juice" }).click();
      await expect(lab.getByRole("status")).toContainText(expected);
    }
    await lab.getByRole("button", { name: "Reset challenge" }).click();
    await expect(lab.getByRole("combobox")).toHaveCount(0);
    await expect(lab.getByRole("textbox").first()).toHaveValue("");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}

test("Three short routes, eight worked models, one independent task and both week checks", async ({ page }, info) => {
  await page.setViewportSize({width:375,height:812});
  await page.goto(path + "#notes");
  await expect(page.locator("#notes[data-interactive]")).toBeVisible();
  const nav = page.getByRole("navigation", { name:"Fraction routes" });
  for (const [id, start] of [["mixed","rope"],["multiply","part"],["divide","measure"],["shortcuts","repair"]]) {
    await nav.locator('a[href="#' + id + '"]').click();
    await expect(page).toHaveURL(url=>url.hash==="#"+id);
    await expect(page.locator(check(start)).getByRole("heading")).toBeInViewport();
  }
  for (let i=1;i<=8;i++) {
    const article = page.locator("#worked-example-" + i);
    const svg = article.getByRole("img").first();
    await expect(svg).toBeVisible();
    await expect(article.getByText("Try it on paper first.")).toBeVisible();
    const before = await svg.getAttribute("aria-label");
    await article.getByRole("button",{name:"Show all steps"}).click();
    await expect(svg).not.toHaveAccessibleName(before!);
    if (i === 3) await svg.screenshot({path:info.outputPath("part.png")});
    await article.getByRole("button",{name:"Hide steps"}).click();
    await expect(svg).toHaveAccessibleName(before!);
  }
  const task = page.locator(check("story"));
  await expect(task.getByRole("img")).toHaveCount(0);
  await expect(task.getByRole("radio")).toHaveCount(0);
  await answer(task,["3"]);
  await expect(task.locator('[data-status="correct"]')).toBeVisible();
  await page.goto(path+"#fraction-week");
  const reverse = page.locator(check("reverse"));
  await expect(reverse.getByRole("img")).toBeInViewport();
  await answer(reverse,["1.5"]);
  await expect(reverse.locator('[data-status="correct"]')).toBeVisible();
  const length = page.locator(check("length"));
  await expect(length.getByRole("img")).toHaveCount(0);
  await answer(length,["6"]);
  await expect(length.locator('[data-status="correct"]')).toBeVisible();
  await expect(page.locator(".katex-error")).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
});

test("Teacher, role preview and student can check the paint measure", async ({ browser, baseURL }) => {
  const file = process.env.ARENA_STAGE7_TEST_ACTORS;
  test.skip(!file,"Requires isolated test users");
  expect(new URL(baseURL!).hostname).toBe("127.0.0.1");
  const fixture = JSON.parse(await readFile(file!, "utf8"));
  for (const role of ["teacher","student"]) {
    const context = await browser.newContext({baseURL});
    try {
      const headers = {Origin:baseURL!};
      expect((await context.request.post("/api/auth/login",{headers,data:{
        username:fixture.users[role].username,password:fixture.password,
      }})).status()).toBe(200);
      for (const preview of role === "teacher" ? [false,true] : [false]) {
        if (preview) expect((await context.request.post("/api/view/enter",{headers,data:{mode:"ROLE",role:"STUDENT"}})).status()).toBe(200);
        const page = await context.newPage();
        await page.goto(path+"#divide");
        const task = page.locator(check("measure"));
        await task.getByLabel("Just under one").check();
        const response = page.waitForResponse(r=>r.request().method()==="POST" && r.url().endsWith("learning/study-check"));
        await answer(task,["13/14"]);
        const checked = await response;
        const result = await checked.json();
        expect(result.status).toBe("correct");
        if (preview) expect(result.checkpoint).toBeUndefined();
        if (role==="student") {
          expect(result.checkpoint.correct).toBe(true);
          const repeat = await context.request.post("/api/learning/study-check",{headers,data:checked.request().postDataJSON()});
          expect((await repeat.json()).checkpoint).toEqual(result.checkpoint);
        }
        await expect(task.getByRole("img")).toHaveAccessibleName(/13 of 26 parts shaded/);
        await page.close();
      }
    } finally { await context.close(); }
  }
});
