import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

const prefix = "/courses/maths4u-0580/topics/igcse-0580-sets-";
const topics = {
  notation: ["roster", "subset"], "two-regions": ["shade"], "two-counts": ["sort", "two"],
  "three-regions": ["shade", "sort", "three"],
};

for (const [key, labs] of Object.entries(topics)) {
  test(`${key} notes and models fit mobile and desktop`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    for (const width of [375, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      expect((await page.goto(prefix + key))?.status()).toBe(200);
      await expect(page.locator("[data-course-reader] h1")).toBeVisible();
      const figure = page.locator(`[id^="igcse-0580-sets-${key}-owner"] figure img`).first();
      await expect(async () => {
        await figure.scrollIntoViewIfNeeded({ timeout: 1500 });
        await expect.poll(() => figure.evaluate((img: HTMLImageElement) => img.naturalWidth), { timeout: 1500 }).toBeGreaterThan(0);
      }).toPass({ timeout: 15000 });
      for (const name of labs) {
        const lab = page.locator(`[data-sets-lab=${name}]`);
        const action = { roster: "Check roster", subset: "True", shade: "Reveal shading", sort: "Reveal placement",
          two: "Reveal counts", three: "Reveal counts" }[name]!;
        await lab.getByRole("button", { name: action, exact: true }).click();
        if (name === "roster" || name === "subset") await expect(lab.getByRole("status")).not.toBeEmpty();
        else await expect(lab.getByRole("img")).toBeVisible();
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);
      await expect(page.locator(".katex-error")).toHaveCount(0);
    }
    expect(errors).toEqual([]);
  });
}

test("both tests offer ten questions and reveal solutions only after completing the paper", async ({ page }) => {
  for (const [id, topic] of [["A", "notation"], ["B", "three-regions"]]) {
    await page.goto(prefix + topic);
    const testPaper = page.locator(`[data-chapter-test="0580-sets-test-${id}"]`);
    await expect(testPaper.locator(":scope > details")).toHaveCount(10);
    expect((await testPaper.locator(":scope > details > summary .muted").allTextContents()).reduce((n, s) => n + parseInt(s), 0)).toBe(30);
    await testPaper.locator(":scope > details > summary").first().click();
    await expect(testPaper.getByText("Worked solution", { exact: true })).toHaveCount(0);
    await testPaper.getByRole("button", { name: "I’ve finished the test" }).click();
    await expect(testPaper.getByText("Worked solution", { exact: true }).first()).toBeVisible();
  }
});

test("Classroom and View as student preserve statement and solution access", async ({ browser, baseURL }) => {
  expect(new URL(baseURL!).hostname).toBe("127.0.0.1");
  const account = JSON.parse(await readFile(process.env.ARENA_UX_ACCOUNTS_FILE!, "utf8")).teacher;
  expect(account.username).toMatch(/^stage2\.qa\.teacher\./);
  const context = await browser.newContext({ baseURL, viewport: { width: 375, height: 900 } });
  try {
    const headers = { Origin: baseURL! };
    expect((await context.request.post("/api/auth/login", { headers, data: account })).status()).toBe(200);
    const deck = await context.request.get("/api/teaching/topics/igcse-0580-sets-two-counts/classroom");
    expect(deck.status()).toBe(200);
    expect((await deck.json()).slides).toContainEqual(expect.objectContaining({
      kind: "explorer", block: expect.objectContaining({ kind: "setsLab" }),
    }));
    expect((await context.request.post("/api/view/enter", { headers, data: { mode: "ROLE", role: "STUDENT" } })).status()).toBe(200);
    const page = await context.newPage();
    const id = "ig0580-new-sets-v1-090";
    await page.goto(prefix + "two-counts" + `?exam=${id}#challenge`);
    const exam = page.locator("#challenge [data-question-viewer]");
    await expect(exam).toHaveAttribute("data-question-id", id);
    const image = exam.locator('img[src*="pkg_0580_"]');
    await expect(async () => {
      await image.scrollIntoViewIfNeeded({ timeout: 1500 });
      await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth), { timeout: 1500 }).toBeGreaterThan(0);
    }).toPass({ timeout: 15000 });
    await expect(exam.locator(".support-solution")).toBeEmpty();
    await exam.getByRole("button", { name: "I’ve finished on paper" }).click();
    await exam.getByRole("button", { name: "Worked solution", exact: true }).click();
    const solution = exam.locator(".support-solution img[src*='support=']");
    await solution.scrollIntoViewIfNeeded();
    await expect.poll(() => solution.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  } finally {
    await context.close();
  }
});

test("each revision sheet prints at A4 without a second page", async ({ page }) => {
  for (const key of Object.keys(topics)) {
    expect((await page.goto(prefix + key + "?view=revision"))?.status()).toBe(200);
    const pdf = (await page.pdf({ format: "A4", preferCSSPageSize: true })).toString("latin1");
    expect([...pdf.matchAll(/\/Type\s*\/Page\b/g)], key).toHaveLength(1);
    expect(pdf).toMatch(/\/MediaBox\s*\[0 0 59[3456]\.\d+ 84[0123]\.\d+\]/);
  }
});
