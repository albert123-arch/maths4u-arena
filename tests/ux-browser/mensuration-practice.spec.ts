import { expect, test } from "@playwright/test";

const practice = "/practice";
const first = "M4U-0580-PKG34-10-Q001";
const cones = "igcse-0580-mensuration-cones";
const lesson = "/courses/maths4u-0580/topics/" + cones;

for (const width of [375, 1280]) {
  test.describe("Independent practice at " + width, () => {
    test.use({ viewport: { width, height: 900 }, hasTouch: width === 375 });

    test("the homepage starts three distinct checks with a recoverable draft and no lesson visit", async ({ page }) => {
      const requests: string[] = [];
      const errors: string[] = [];
      page.on("pageerror", error => errors.push(error.message));
      page.on("request", request => {
        if (!request.headers()["next-router-prefetch"]) requests.push(new URL(request.url()).pathname);
      });
      await page.goto("/");
      const entry = page.locator('main a[href="/practice"]');
      await expect(entry).toBeInViewport();
      await expect(page.locator('.discovery-hero a[href="/courses"]')).toBeInViewport();
      const nav = page.locator("#site-navigation > a");
      expect(await nav.evaluateAll(links => links.slice(1, 5).map(link => link.getAttribute("href"))))
        .toEqual(["/courses", "/lessons", "/practice", "/library"]);
      if (width === 375) await entry.tap();
      else await entry.click();
      await expect(page).toHaveURL(/\/practice$/);
      await expect(page.locator("#notes, #practice, [data-mensuration-lab]")).toHaveCount(0);
      const card = page.locator("main [data-question-id]");
      const input = card.getByRole("textbox").first();
      await expect(card).toHaveAttribute("data-question-id", first);
      await expect(input).toBeEnabled();
      await input.fill("42");
      await page.reload();
      await expect(input).toHaveValue("42");

      const check = async (answer: string, correct: boolean) => {
        await input.fill(answer);
        const response = page.waitForResponse(r => r.url().endsWith("/check") && r.request().method() === "POST");
        await card.getByRole("button", { name: "Check answer", exact: true }).click();
        expect(await (await response).json()).toMatchObject({ valid: true, correct });
      };
      await check("42", false);
      await check("32π/6 cm³", true);
      await card.getByRole("button", { name: "Worked solution", exact: true }).click();
      await expect(card.locator(".support-solution")).toBeVisible();
      for (const [last, answer] of [["2", "275π/3"], ["3", "512π/3"]]) {
        const next = page.getByRole("button", { name: "Next question" });
        if (width === 375) await next.tap();
        else await next.click();
        await expect(card).toHaveAttribute("data-question-id", first.slice(0, -1) + last);
        await check(answer, true);
      }
      await expect(card.getByText(/All final answers are correct/)).toBeVisible();
      await page.goBack();
      await expect(input).toHaveValue("275π/3");
      await page.reload();
      await expect(input).toHaveValue("275π/3");
      const saved = await page.evaluate(key => JSON.parse(localStorage.getItem(key) ?? "{}").events, "maths4u.package." + cones + ".guest.v1");
      expect(saved).toHaveLength(4);
      expect(new Set(saved.map((e: { eventKey: string }) => e.eventKey)).size).toBe(4);
      expect(requests.filter(path => path.endsWith("/check"))).toHaveLength(4);
      expect(requests.some(path => path.startsWith("/courses/") || path.endsWith("/open") || path.includes("/api/lessons/"))).toBe(false);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      expect(errors).toEqual([]);
    });

    test("changes topic and paper, respects written solutions and the end of the set", async ({ page }) => {
      await page.goto(practice);
      const topic = page.getByRole("combobox", { name: "Topic", exact: true });
      const paper = page.getByRole("combobox", { name: "Paper", exact: true });
      const mode = page.getByRole("combobox", { name: "Answer type", exact: true });
      await expect(topic.locator("option")).toHaveCount(13);
      await expect(topic.locator('[value="sectors"]')).toHaveJSProperty("disabled", true);
      await paper.selectOption("4");
      await expect(topic.locator('[value="sectors"]')).toHaveJSProperty("disabled", false);
      await topic.selectOption("prisms");
      await expect(page).toHaveURL(/topic=prisms/);
      await mode.selectOption("written");
      await expect(page).toHaveURL(/mode=written/);
      const written = page.locator("[data-question-id]");
      await expect(written.getByRole("button", { name: "Check answer" })).toHaveCount(0);
      await written.getByRole("button", { name: /finished on paper/ }).click();
      await written.getByRole("button", { name: "Worked solution", exact: true }).click();
      await expect(written.locator(".support-solution")).toBeVisible();
      await page.goto("/practice?topic=cones&paper=1&mode=short&item=igcse-0580-mensuration-cones-P5-1");
      await expect(written).toHaveAttribute("data-question-id", "igcse-0580-mensuration-cones-P5-1");
      await page.getByRole("button", { name: "Previous", exact: true }).click();
      await page.getByRole("button", { name: "Next question" }).click();
      await expect(written).toHaveAttribute("data-question-id", "igcse-0580-mensuration-cones-P5-1");
      await page.getByRole("button", { name: "Start again", exact: true }).click();
      await expect(written).toHaveAttribute("data-question-id", first);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    });
  });
}

test("invalid links do not replace the requested question or reveal keys", async ({ page }) => {
  for (const query of ["topic=sectors&paper=1", "topic=not-public", "course=9709", "topic=prisms&paper=2&mode=written&item=M4U-0580-PKG34-08-Q021", "topic=spheres&item=" + first]) {
    await page.goto(practice + "?" + query);
    await expect(page.getByText("No questions available for this selection")).toBeVisible();
    await expect(page.locator("[data-question-id]")).toHaveCount(0);
  }
  const response = await page.goto(practice + "?topic=cones&paper=1&item=" + first);
  expect(await response!.text()).not.toMatch(/solution_html|marking_criteria|hint_html|\bexpected\\?":/);
  await expect(page.locator("[data-question-id]")).toHaveAttribute("data-question-id", first);
});

test("the lesson and the catalogue keep their original guest entry points", async ({ page }) => {
  await page.goto(lesson);
  await page.locator('a[href="#practice"]').filter({hasText:/^Practice$/}).first().click();
  await expect(page.locator("#practice [data-question-id]").first()).toHaveAttribute("data-question-id", cones + "-P1-0");
  await page.goto(lesson + "?paper=1&item=" + first + "#practice");
  await expect(page.locator('#practice [data-question-id="' + first + '"] input').first()).toBeEnabled();
  await page.goto("/library?topic=" + cones + "&q=Find+cone+volume&mode=SHORT");
  await expect(page.locator("li.catalog-task")).toHaveCount(4);
  await page.locator("li.catalog-task details.task-content > summary").first().click();
  await expect(page.getByText("Sign in to practise", {exact:true}).first()).toBeVisible();
});

test("the student UI records one check without opening a lesson or writing a guest event", async ({ page }) => {
  // Exercise the account UI with a synthetic profile, never a real login.
  const user = { id: "practice-test", displayName: "Practice test", status: "ACTIVE", roles: [{ role: "STUDENT" }] };
  await page.route("**/api/auth/me", route => route.fulfill({ json: { user, lens: null, presentations: false } }));
  let reads = 0;
  await page.route("**/api/learning/packages/*/progress", route => {
    reads++;
    return route.fulfill({ json: { states: {}, seen: {}, evidence: [] } });
  });
  const posts: string[] = [];
  page.on("request", request => {
    if (request.method() === "POST" && request.url().includes("/api/learning/")) posts.push(new URL(request.url()).pathname);
  });
  await page.goto(practice);
  await expect(page.getByText(/New checks are saved to your account/)).toBeVisible();
  const input = page.locator("main [data-question-id]").getByRole("textbox").first();
  await expect(input).toBeEnabled();
  await input.fill("16π/3");
  await page.getByRole("button", { name: "Check answer", exact: true }).click();
  await expect(page.getByText(/All final answers are correct/)).toBeVisible();
  await expect.poll(() => reads).toBe(2);
  expect(posts).toEqual(["/api/learning/packages/" + cones + "/check"]);
  expect(await page.evaluate(() => Object.keys(localStorage).filter(key => key.includes(".guest.")))).toEqual([]);
});

test("a failed question request can be retried without losing the previous draft", async ({ page }) => {
  let offline = true;
  await page.route("**/api/learning/packages/*/question?*", route => {
    const params = new URL(route.request().url()).searchParams;
    if (offline && params.get("uid") === first.slice(0, -1) + "2") return route.abort();
    return route.continue();
  });
  await page.goto(practice);
  const input = page.locator("main [data-question-id]").getByRole("textbox").first();
  await expect(input).toBeEnabled();
  await input.fill("42");
  await page.getByRole("button", { name: "Next question" }).click();
  const retry = page.getByRole("button", { name: "Retry", exact: true });
  await expect(retry).toBeVisible();
  offline = false;
  await retry.click();
  await expect(input).toBeEnabled();
  await expect(input).toHaveValue("");
  await page.getByRole("button", { name: "Previous", exact: true }).click();
  await expect(input).toHaveValue("42");
});
