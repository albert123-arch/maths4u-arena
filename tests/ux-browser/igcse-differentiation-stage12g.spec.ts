import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

const prefix = "igcse-0580-diff-";
const topic = (key: string) => "/courses/maths4u-0580/topics/" + prefix + key;
const labs = ["tangent-estimates", "power-rule", "stationary-coordinates", "classify-turns", "sketching-with-turns"];

for (const key of labs) {
  test(`${key} renders at 360, 375, 390 and 1280px`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.setViewportSize({ width: 375, height: 900 });
    expect((await page.goto(topic(key)))?.status()).toBe(200);
    const lab = page.locator(`[data-differentiation-lab="${key}"]`);
    const plot = lab.locator("[data-diff-plot]");
    await expect(page.locator("[data-course-reader] h1")).toBeVisible();
    await expect(lab.locator("[data-diff-reference]")).toHaveCount(0);
    await lab.getByRole("button", { name: "Reveal model" }).click();
    await expect(lab.locator("[data-diff-reference]")).toBeVisible();
    for (const width of [360, 375, 390, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      await expect(plot).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);
      expect((await plot.boundingBox())!.width).toBeLessThanOrEqual(width);
    }
    await expect(page.locator(".katex-error")).toHaveCount(0);
    expect(errors).toEqual([]);
  });
}

test("keyboard controls show convergence and grade a constant and a rational polynomial", async ({ page }) => {
  await page.goto(topic("tangent-estimates"));
  const lab = page.locator("[data-differentiation-lab]");
  await expect(lab.locator("[data-diff-secant]")).toHaveText("3");
  await lab.getByRole("slider", { name: "Secant step h" }).press("Home");
  await expect(lab.locator("[data-diff-secant]")).toHaveText("2.05");
  await lab.getByLabel("Tangent gradient at P").fill("4/2");
  await lab.getByRole("button", { name: "Check prediction" }).click();
  await expect(lab.getByText("Correct prediction.")).toBeVisible();
  await expect(lab.locator("[data-diff-reference]")).toHaveCount(0);
  await page.goto(topic("power-rule"));
  const expression = lab.getByLabel("Derivative expression");
  await expression.fill("-9x^2/2");
  await lab.getByRole("button", { name: "Check prediction" }).click();
  await expect(lab.getByText("Try again using the current curve.")).toBeVisible();
  await expression.fill("9x^2/2");
  await lab.getByRole("button", { name: "Check prediction" }).click();
  await expect(lab.getByText("Correct prediction.")).toBeVisible();
  await lab.getByRole("slider", { name: "Power", exact: true }).press("Home");
  await expression.fill("0");
  await lab.getByRole("button", { name: "Check prediction" }).click();
  await expect(lab.getByText("Correct prediction.")).toBeVisible();
});

test("a tangent drawn with a mouse stays aligned on reveal and exports a PNG for review", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto(topic("tangent-estimates"));
  const lab = page.locator("[data-differentiation-lab]");
  const plot = lab.locator("[data-diff-plot]");
  await plot.scrollIntoViewIfNeeded();
  const position = (await plot.boundingBox())!;
  await page.mouse.move(position.x + position.width * .3, position.y + position.height * .7);
  await page.mouse.down();
  await page.mouse.move(position.x + position.width * .7, position.y + position.height * .55, { steps: 5 });
  await page.mouse.up();
  const ink = plot.locator("[data-diff-stroke]");
  await expect(ink).toHaveCount(1);
  const before = await ink.getAttribute("points");
  await lab.getByRole("button", { name: "Reveal model" }).click();
  await expect(ink).toHaveAttribute("points", before!);
  const downloadReady = page.waitForEvent("download");
  await lab.getByRole("button", { name: "Download drawing" }).click();
  const download = await downloadReady;
  expect(download.suggestedFilename()).toBe("differentiation-drawing.png");
  expect((await readFile((await download.path())!)).subarray(0, 8)).toEqual(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  await lab.getByRole("button", { name: "Undo stroke" }).click();
  await expect(ink).toHaveCount(0);
});

test("touch sketches stay on the same mathematical axes after resizing", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, isMobile: true, hasTouch: true, viewport: { width: 390, height: 900 } });
  try {
    const page = await context.newPage(), cdp = await context.newCDPSession(page);
    await page.goto(topic("sketching-with-turns"));
    const lab = page.locator("[data-differentiation-lab]"), plot = lab.locator("[data-diff-plot]");
    const strokes = plot.locator("[data-diff-stroke]");
    for (const [i, width] of [390, 360].entries()) {
      await page.setViewportSize({ width, height: 900 });
      await plot.scrollIntoViewIfNeeded();
      const rect = (await plot.boundingBox())!;
      const sample = (x: number, y: number) => ({ x: rect.x + rect.width * x, y: rect.y + rect.height * y });
      await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [sample(.4, .3)] });
      await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [sample(.6, .7)] });
      await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
      await expect(strokes).toHaveCount(i + 1);
    }
    const points = await strokes.evaluateAll(lines => lines.map(line => line.getAttribute("points")));
    await lab.getByRole("button", { name: "Reveal model" }).click();
    await expect(plot.locator("[data-diff-reference]")).toBeVisible();
    expect(await strokes.evaluateAll(lines => lines.map(line => line.getAttribute("points")))).toEqual(points);
  } finally { await context.close(); }
});

test("teacher access, Classroom, and View as student enforce different assessment permissions", async ({ browser, baseURL, request }) => {
  expect(new URL(baseURL!).hostname).toBe("127.0.0.1");
  const accounts = JSON.parse(await readFile(process.env.ARENA_UX_ACCOUNTS_FILE!, "utf8"));
  const endpoint = "/api/learning/differentiation-assessments";
  expect((await request.get(endpoint)).status()).toBe(401);
  expect(accounts.student.username).toMatch(/^stage2\.qa\.student\./);
  expect((await request.post("/api/auth/login", { headers: { Origin: baseURL! }, data: accounts.student })).status()).toBe(200);
  expect((await request.get(endpoint)).status()).toBe(403);
  const context = await browser.newContext({ baseURL, viewport: { width: 375, height: 900 } });
  try {
    const headers = { Origin: baseURL! };
    expect(accounts.teacher.username).toMatch(/^stage2\.qa\.teacher\./);
    expect((await context.request.post("/api/auth/login", { headers, data: accounts.teacher })).status()).toBe(200);
    const deck = await context.request.get("/api/teaching/topics/" + prefix + "tangent-estimates/classroom");
    expect(deck.status()).toBe(200);
    expect((await deck.json()).slides).toContainEqual(expect.objectContaining({
      kind: "explorer", block: expect.objectContaining({ kind: "igcseDifferentiationLab" }),
    }));
    const page = await context.newPage();
    await page.goto(topic("tangent-estimates"));
    await page.getByRole("button", { name: "Load teacher assessments" }).click();
    const papers = page.locator("[data-differentiation-assessment]");
    await expect(papers).toHaveCount(2);
    const paper = papers.first();
    await paper.locator(":scope > summary").click();
    await expect(paper.locator(":scope > details")).toHaveCount(10);
    const first = paper.locator(":scope > details").first();
    await first.locator(":scope > summary").click();
    await expect(first.locator('img[src^="data:image/svg+xml;base64,"]').first()).toBeVisible();
    await first.getByText("Worked solution", { exact: true }).click();
    await expect(first.locator('details[open] img[src^="data:image/svg+xml;base64,"]')).toBeVisible();
    await first.getByText("Marking guidance", { exact: true }).click();
    await expect(first.locator("details[open]").getByText(/^M1 correct signed rise\/run/)).toBeVisible();
    expect((await context.request.post("/api/view/enter", { headers, data: { mode: "ROLE", role: "STUDENT" } })).status()).toBe(200);
    expect((await context.request.get(endpoint)).status()).toBe(409);
    const { lens } = await (await context.request.get("/api/auth/me")).json();
    expect((await context.request.get(endpoint, { headers: { "x-arena-view": lens.nonce } })).status()).toBe(403);
    await page.goto(topic("tangent-estimates") + "?paper=4&exam=M4U-0580-PKG30-01-Q001#challenge");
    await expect(page.getByRole("button", { name: "Load teacher assessments" })).toHaveCount(0);
    expect(await page.content()).not.toMatch(/M4U-0580-PKG30-\d{2}-[AB]\d{3}/);
    const exam = page.locator("#challenge [data-question-viewer]");
    await expect(exam).toHaveAttribute("data-question-id", "M4U-0580-PKG30-01-Q001");
    await expect(exam.locator(".support-solution")).toBeEmpty();
    await exam.getByRole("button", { name: "I’ve finished on paper" }).click();
    await exam.getByRole("button", { name: "Worked solution", exact: true }).click();
    await expect(exam.locator(".support-solution")).toBeVisible();
  } finally { await context.close(); }
});

test("Paper 2 and Paper 4 filters distinguish new graphical estimates, with five printable revision sheets", async ({ page }) => {
  const url = topic("tangent-estimates"), item = "M4U-0580-PKG30-01-Q001";
  await page.goto(url + "?paper=2&exam=" + item);
  const navigation = page.getByRole("navigation", { name: "Differentiation paper practice" });
  await expect(navigation.getByRole("link", { name: "Paper 2" })).toHaveAttribute("aria-current", "page");
  await expect(navigation.getByRole("link", { name: /^Paper [1-4]$/ })).toHaveCount(2);
  await expect(page.locator(`[data-question-id="${item}"]`)).toHaveCount(0);
  await page.goto(url + "?paper=4&exam=" + item);
  await expect(page.locator(`[data-question-id="${item}"]`)).toHaveCount(1);
  for (const key of labs) {
    expect((await page.goto(topic(key) + "?view=revision"))?.status()).toBe(200);
    const pdf = (await page.pdf({ format: "A4", preferCSSPageSize: true })).toString("latin1");
    expect([...pdf.matchAll(/\/Type\s*\/Page\b/g)], key).toHaveLength(1);
    expect(pdf).toMatch(/\/MediaBox\s*\[0 0 59[3456]\.\d+ 84[0123]\.\d+\]/);
  }
});
