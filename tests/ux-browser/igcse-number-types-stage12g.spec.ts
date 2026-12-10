import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

const prefix = "/courses/maths4u-0580/topics/igcse-0580-number-";
const lessons = {
  classify: ["classifier", "place"],
  factors: ["pairs", "sieve"],
  "prime-products": ["tree"],
  "hcf-lcm": ["shared"],
  "powers-and-reciprocals": ["powers", "reciprocal"],
} as const;

for (const [key, labs] of Object.entries(lessons)) {
  test(`${key} lesson and models fit mobile and desktop`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    for (const width of [375, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      expect((await page.goto(prefix + key))?.status()).toBe(200);
      await expect(page.locator("[data-course-reader] h1")).toBeVisible();
      const section = page.locator(`#igcse-0580-number-${key}-owner`);
      const figures = section.locator("figure img");
      for (const figure of await figures.all()) {
        await expect(async () => {
          await figure.scrollIntoViewIfNeeded({ timeout: 1500 });
          await expect.poll(() => figure.evaluate((img: HTMLImageElement) => img.naturalWidth), { timeout: 1500 }).toBeGreaterThan(0);
        }).toPass({ timeout: 15000 });
      }
      for (const name of labs) {
        const model = section.locator(`[data-number-types-lab=${name}]`);
        if (name === "sieve") {
          await model.getByRole("button", { name: "Remove 1", exact: true }).click();
          for (const prime of [2, 3, 5, 7]) await model.getByRole("button", { name: "Remove multiples of " + prime }).click();
          await expect(model.getByRole("status")).toContainText("Every composite");
        } else {
          await model.getByRole("button", { name: "Reveal and check" }).click();
          await expect(model.getByRole("status")).not.toBeEmpty();
        }
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);
      await expect(page.locator(".katex-error")).toHaveCount(0);
    }
    expect(errors).toEqual([]);
  });
}

test("chapter assessments retain their paper questions and distinct entry points", async ({ page }) => {
  await page.goto(prefix + "classify");
  await expect(page.locator("[data-chapter-test='0580-types-diagnostic'] > details")).toHaveCount(10);
  await page.goto(prefix + "powers-and-reciprocals");
  for (const name of ["A", "B"]) {
    const test = page.locator(`[data-chapter-test='0580-types-test-${name}']`);
    await expect(test.locator(":scope > details")).toHaveCount(10);
    expect((await test.locator(":scope > details > summary .muted").allTextContents()).reduce((n, s) => n + parseInt(s), 0)).toBe(30);
  }
  await expect(page.locator("[data-chapter-test='0580-types-mixed'] > details")).toHaveCount(33);
});

test("Classroom and View as student use the new material and gate task answers", async ({ browser, baseURL }) => {
  expect(new URL(baseURL!).hostname).toBe("127.0.0.1");
  const account = JSON.parse(await readFile(process.env.ARENA_UX_ACCOUNTS_FILE!, "utf8")).teacher;
  expect(account.username).toMatch(/^stage2\.qa\.teacher\./);
  const context = await browser.newContext({ baseURL, viewport: { width: 375, height: 900 } });
  try {
    const headers = { Origin: baseURL! };
    expect((await context.request.post("/api/auth/login", { headers, data: account })).status()).toBe(200);
    const deck = await context.request.get("/api/teaching/topics/igcse-0580-number-classify/classroom");
    expect(deck.status()).toBe(200);
    expect((await deck.json()).slides).toContainEqual(expect.objectContaining({
      kind: "explorer", block: expect.objectContaining({ kind: "numberTypesLab" }),
    }));
    expect((await context.request.post("/api/view/enter", { headers, data: { mode: "ROLE", role: "STUDENT" } })).status()).toBe(200);
    const page = await context.newPage();
    const id = "ig0580-new-types-v1-076";
    await page.goto(prefix + "classify" + `?exam=${id}#challenge`);
    const exam = page.locator("#challenge [data-question-viewer]");
    await expect(exam).toHaveAttribute("data-question-id", id);
    await expect(exam.locator(".support-solution")).toBeEmpty();
    await exam.getByRole("button", { name: "I’ve finished on paper" }).click();
    await exam.getByRole("button", { name: "Worked solution", exact: true }).click();
    await expect(exam.locator(".support-solution")).toContainText(/perfect square|irrational/);
  } finally {
    await context.close();
  }
});

test("each Types of number revision prints on one A4 sheet", async ({ page }) => {
  for (const key of Object.keys(lessons)) {
    expect((await page.goto(prefix + key + "?view=revision"))?.status()).toBe(200);
    const pdf = (await page.pdf({ format: "A4", preferCSSPageSize: true })).toString("latin1");
    expect([...pdf.matchAll(/\/Type\s*\/Page\b/g)], key).toHaveLength(1);
    expect(pdf).toMatch(/\/MediaBox\s*\[0 0 59[3456]\.\d+ 84[0123]\.\d+\]/);
  }
});
