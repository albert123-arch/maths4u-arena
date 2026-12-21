import { expect, test, type Locator } from "@playwright/test";

const id = "igcse-0580-mensuration-cones";
const path = "/courses/maths4u-0580/topics/" + id;
const api = "/api/learning/study-check";
const button = (area: Locator, name: string) => area.getByRole("button", { name, exact: true });
const field = (area: Locator, key: string) => area.locator('[data-cone-check="' + key + '"]');

async function check(area: Locator, key: string, value: string, expected = /Correct\./) {
  const form = field(area, key);
  await form.locator("input").fill(value);
  await button(form, "Check").click();
  await expect(form.getByRole("status")).toContainText(expected, { timeout: 6000 });
}

for (const width of [375, 1280]) {
  test.describe("Cones at " + width, () => {
    test.use({ viewport: { width, height: 850 }, hasTouch: width === 375 });

    test("one lesson shares both experiments, projections and the worked example", async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", error => errors.push(error.message));
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      const read = page.locator("[data-cone-lesson]");
      const modal = page.getByRole("dialog", { name: "Cone presentation" });
      await expect(read.locator(":scope > section")).toHaveCount(8);
      await button(read, "AO").click();
      const start = button(read, "Presentation");
      if (width === 375) await start.tap();
      else await start.click();
      await expect(modal).toContainText("AO meets the base");
      await expect(button(modal, "Previous")).toBeDisabled();
      await page.keyboard.press("ArrowRight");
      await button(modal, "Use h to fill and ℓ to wrap").click();
      await expect(modal).toContainText("Correct.");
      await button(modal, "Next").click();
      await expect(page).toHaveURL(/#present-cone-volume$/);
      const pour = button(modal, "Pour one cone");
      await expect(pour).toBeDisabled();
      const turn = modal.getByRole("slider", { name: /Turn the axial/ });
      await turn.press("ArrowRight");
      await expect(turn).toHaveValue("35");
      await button(modal, "Front view").click();
      await expect(modal.getByRole("img")).toHaveAccessibleName(/Front view.*35 degrees/);
      for (const height of [8, 16]) {
        await modal.getByLabel("My prediction").selectOption(height === 8 ? "2" : "3");
        for (let i = 1; i <= 3; i++) {
          await pour.click();
          await expect(modal.locator("[data-fill-level]")).toHaveAttribute("data-fill-level", String(i));
        }
        await expect(pour).toBeDisabled();
        await button(modal, "Record result").click();
        if (height === 8) {
          await button(modal, "Try 16 cm").click();
          await expect(pour).toBeDisabled();
        }
      }
      await expect(modal.locator("tbody tr")).toHaveCount(2);
      await expect(modal.locator("tbody")).toContainText(/96.*288.*192.*576/);
      await button(modal, "Read").click();
      await expect(page).toHaveURL(/#cone-volume$/);
      const volume = read.locator("#cone-volume");
      await expect(volume.locator("tbody tr")).toHaveCount(2);
      await expect(button(volume, "Front view")).toHaveAttribute("aria-pressed", "true");
      await button(volume, "Reset model").click();
      await expect(volume.locator("table")).toHaveCount(0);
      await expect(volume.getByRole("img")).toHaveAccessibleName(/Angled view.*8 cm.*30 degrees/);
      await button(read, "Present step 4").click();
      await modal.getByLabel("Predict the sector radius").selectOption("10");
      const unroll = modal.getByRole("slider", { name: /Unroll/ });
      await unroll.press("ArrowRight");
      await expect(unroll).toHaveValue("1");
      await button(modal, "Show net").click();
      await modal.getByRole("checkbox").check();
      await expect(modal.getByRole("img")).toHaveAccessibleName(/216 degree.*circular base/);
      await expect(modal).toContainText("With the base");
      await page.keyboard.press("Escape");
      const net = read.locator("#cone-net");
      await expect(net.getByRole("checkbox")).toBeChecked();
      await button(net, "Reset model").click();
      await expect(net.getByRole("slider")).toHaveValue("0");
      await expect(net.getByRole("checkbox")).toHaveCount(0);
      await button(read, "Next calculation").click();
      await button(read, "Present step 5").click();
      await expect(modal.locator("ol li")).toHaveCount(2);
      await button(modal, "Next calculation").click();
      await button(modal, "Next calculation").click();
      await expect(modal.locator("ol li")).toHaveCount(4);
      await button(modal, "Replay example").click();
      await expect(modal.locator("ol li")).toHaveCount(1);
      await expect(modal.locator(".katex-error")).toHaveCount(0);
      await button(modal, "Read").click();
      await expect(read.locator("#cone-example")).toBeInViewport();
      await expect(read.locator("#cone-example")).toBeFocused();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);
      expect(errors).toEqual([]);
    });

    test("answers, feedback and retries survive switching without submitting a grade", async ({ page }) => {
      const checks: string[] = [];
      page.on("request", request => {
        if (request.method() === "POST" && new URL(request.url()).pathname === api) {
          const body = request.postDataJSON();
          expect(Object.keys(body).sort()).toEqual(["answer", "id", "lessonId"]);
          expect(body.lessonId).toBe(id);
          checks.push(body.id);
        }
      });
      await page.goto(path + "#present-cone-cover");
      const modal = page.locator("dialog[open]");
      const read = page.locator("[data-cone-lesson]");
      await button(modal, "Hint").click();
      await check(modal, "open", "130π/2 cm²");
      const closed = field(modal, "closed").getByRole("textbox");
      await closed.fill("90pi");
      await closed.press("ArrowLeft");
      await expect(page).toHaveURL(/#present-cone-cover$/);
      await button(modal, "Read").click();
      await expect(field(read, "open").getByRole("status")).toContainText("Correct.");
      await expect(field(read, "closed").getByRole("textbox")).toHaveValue("90pi");
      await expect(button(read, "Hide hint")).toBeVisible();
      await page.route("**" + api, route => route.abort(), { times: 1 });
      const form = field(read, "closed");
      await button(form, "Check").click();
      await expect(form.getByRole("alert")).toContainText("Your input is still here");
      await expect(form.getByRole("textbox")).toHaveValue("90pi");
      await button(form, "Retry").click();
      await expect(form.getByRole("status")).toContainText("Correct.");
      await button(read, "Present step 7").click();
      await check(modal, "capacity", "377", /right angle/);
      await check(modal, "capacity", "905", /fraction/);
      await check(modal, "capacity", "302 cm³");
      await check(modal, "coating", "339", /sector/);
      await check(modal, "coating", "135π cm³", /units/);
      await check(modal, "coating", "135π cm²");
      await modal.getByLabel("Contents").selectOption("7");
      await check(modal, "height", "9 cm");
      await button(modal, "No").click();
      await expect(modal).toContainText("Both have slant height 5 cm");
      await button(modal, "Back to Read").click();
      await expect(page).toHaveURL(/#cone-exit$/);
      await expect(read.locator('[data-correct="true"]')).toHaveCount(5);
      expect(checks).toHaveLength(10);
      expect(await read.locator(":scope > section").evaluateAll(cards =>
        cards.every(card => card.scrollWidth <= card.clientWidth + 1))).toBe(true);
      await read.getByRole("link", { name: /Go to practice/ }).click();
      await expect(page).toHaveURL(/#practice$/);
      await expect(page.locator("#practice [data-question-id]").first()).toBeVisible();
    });
  });
}

test("presentation exits to the same step, including full screen and browser back", async ({ page }) => {
  await page.goto(path + "#cone-net");
  const read = page.locator("[data-cone-lesson]");
  const modal = page.locator("dialog[open]");
  await button(read, "Present step 4").click();
  await button(modal, "Full screen").click();
  await expect(button(modal, "Exit full screen")).toBeVisible();
  await button(modal, "Previous").click();
  await button(modal, "Read").click();
  await expect.poll(() => page.evaluate(() => !!document.fullscreenElement)).toBe(false);
  await expect(page).toHaveURL(/#cone-volume$/);
  await button(read, "Present step 6").click();
  await page.goBack();
  await expect(modal).toHaveCount(0);
  await expect(page).toHaveURL(/#cone-volume$/);
  await expect(read.locator("#cone-volume")).toBeInViewport();
});

test("the classroom can keep presenting if the browser refuses full screen", async ({ page }) => {
  await page.addInitScript(() => {
    Element.prototype.requestFullscreen = () => Promise.reject(new Error("Unavailable"));
  });
  await page.goto(path + "#present-cone-section");
  const modal = page.getByRole("dialog", { name: "Cone presentation" });
  await button(modal, "Full screen").click();
  await expect(modal).toContainText("Continue in this window");
  await page.keyboard.press("ArrowRight");
  await expect(modal).toContainText("Fill it or cover it?");
  await page.keyboard.press("Escape");
  await expect(page.locator("#cone-workshop")).toBeInViewport();
});

test("the new checks only grade this lesson and never accept a progress event", async ({ request, baseURL }) => {
  expect(new URL(baseURL!).hostname).toBe("127.0.0.1");
  const headers = { Origin: baseURL! };
  const data = { lessonId: id, id: "cone-pilot-height", answer: "9" };
  const result = await request.post(api, { headers, data });
  expect(result.status()).toBe(200);
  expect(await result.json()).toEqual({ correct: true, feedback: expect.any(String) });
  const event = { key: "dd192225-0790-4d05-abee-c485654d3329", helpUsed: false };
  expect((await request.post(api, { headers, data: { ...data, event } })).status()).toBe(400);
  for (const other of [{ ...data, id: "cone-pilot-missing" }, { ...data, lessonId: id.replace("cones", "prisms") }]) {
    expect((await request.post(api, { headers, data: other })).status()).toBe(404);
  }
});

test("the lesson summary uses one A4 page with three diagrams and no answer fields", async ({ page }) => {
  await page.goto(path);
  const href = await page.getByRole("link", { name: /A4 summary/ }).getAttribute("href");
  expect(href).toBe(path + "?view=cone-summary");
  await page.goto(href!);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Which height matters?");
  await expect(page.locator('article svg[role="img"]')).toHaveCount(3);
  await expect(page.locator("tbody tr")).toHaveCount(2);
  await expect(page.locator("input, .katex-error, [data-question-id]")).toHaveCount(0);
  const pdf = (await page.pdf({ format: "A4", preferCSSPageSize: true })).toString("latin1");
  expect([...pdf.matchAll(/\/Type\s*\/Page\b/g)]).toHaveLength(1);
  expect(pdf).toMatch(/\/MediaBox\s*\[0 0 59[3456]\.\d+ 84[0123]\.\d+\]/);
});
