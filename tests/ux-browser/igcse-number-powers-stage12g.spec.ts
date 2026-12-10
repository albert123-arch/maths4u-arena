import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

const prefix = "/courses/maths4u-0580/topics/igcse-0580-powers-";
const models = {
  squares: ["square-builder", "root-bounds", "recall"],
  cubes: ["cube-layers", "root-bounds", "recall"],
  higher: ["power-root", "recall"],
  mixed: ["sign-brackets", "method-challenge"],
};

for (const [key, labs] of Object.entries(models)) {
  test(`${key} model and notes fit mobile and desktop`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    for (const width of [375, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      expect((await page.goto(prefix + key))?.status()).toBe(200);
      await expect(page.locator("[data-course-reader] h1")).toBeVisible();
      const section = page.locator(`#igcse-0580-powers-${key}-owner`);
      const figure = section.locator("figure img").first();
      await expect(async () => {
        await figure.scrollIntoViewIfNeeded({ timeout: 1500 });
        await expect.poll(() => figure.evaluate((img: HTMLImageElement) => img.naturalWidth), { timeout: 1500 }).toBeGreaterThan(0);
      }).toPass({ timeout: 15000 });
      for (const lab of labs) {
        const model = section.locator(`[data-powers-roots-lab="${lab}"]`);
        if (lab === "method-challenge") {
          await model.getByLabel("First operation").selectOption("Square root");
          await model.getByRole("button", { name: "Check choice" }).click();
          await expect(model.getByRole("status")).toContainText("Correct");
        } else {
          await model.getByRole("button", { name: "Check prediction" }).click();
          await expect(model.locator('p[role="status"]')).not.toBeEmpty();
        }
      }
      if (key === "squares") await expect(section.locator("table")).toHaveCount(2);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);
      await expect(page.locator(".katex-error")).toHaveCount(0);
    }
    expect(errors).toEqual([]);
  });
}

test("both tests preserve the intended calculator conditions and gate the worked solutions", async ({ page }) => {
  await page.goto(prefix + "mixed");
  for (const [name, mode] of [["A", "Non-calculator"], ["B", "Calculator allowed"]]) {
    const paper = page.locator(`[data-chapter-test="0580-powers-test-${name}"]`);
    await expect(paper.locator(":scope > details")).toHaveCount(10);
    await expect(page.locator(`section[id="0580-powers-test-${name}"]`)).toContainText(mode);
    await paper.locator(":scope > details > summary").first().click();
    await expect(paper.getByText("Worked solution", { exact: true })).toHaveCount(0);
    await paper.getByRole("button", { name: "I’ve finished the test" }).click();
    await expect(paper.getByText("Worked solution", { exact: true }).first()).toBeVisible();
  }
});

test("Classroom and View as student show the new models and gated task solutions", async ({ browser, baseURL }) => {
  expect(new URL(baseURL!).hostname).toBe("127.0.0.1");
  const account = JSON.parse(await readFile(process.env.ARENA_UX_ACCOUNTS_FILE!, "utf8")).teacher;
  expect(account.username).toMatch(/^stage2\.qa\.teacher\./);
  const context = await browser.newContext({ baseURL, viewport: { width: 375, height: 900 } });
  try {
    const headers = { Origin: baseURL! };
    expect((await context.request.post("/api/auth/login", { headers, data: account })).status()).toBe(200);
    const deck = await context.request.get("/api/teaching/topics/igcse-0580-powers-squares/classroom");
    expect(deck.status()).toBe(200);
    expect((await deck.json()).slides).toContainEqual(expect.objectContaining({
      kind: "explorer", block: expect.objectContaining({ kind: "powersRootsLab" }),
    }));
    expect((await context.request.post("/api/view/enter", { headers, data: { mode: "ROLE", role: "STUDENT" } })).status()).toBe(200);
    const page = await context.newPage();
    const id = "ig0580-new-powers-v1-077";
    await page.goto(prefix + "squares" + `?exam=${id}#challenge`);
    const exam = page.locator("#challenge [data-question-viewer]");
    await expect(exam).toHaveAttribute("data-question-id", id);
    await expect(exam.locator(".support-solution")).toBeEmpty();
    await exam.getByRole("button", { name: "I’ve finished on paper" }).click();
    await exam.getByRole("button", { name: "Worked solution", exact: true }).click();
    await expect(exam.locator(".support-solution")).toBeVisible();
  } finally {
    await context.close();
  }
});

test("four revision sheets each fit on one A4 page", async ({ page }) => {
  for (const key of Object.keys(models)) {
    expect((await page.goto(prefix + key + "?view=revision"))?.status()).toBe(200);
    const pdf = (await page.pdf({ format: "A4", preferCSSPageSize: true })).toString("latin1");
    expect([...pdf.matchAll(/\/Type\s*\/Page\b/g)], key).toHaveLength(1);
    expect(pdf).toMatch(/\/MediaBox\s*\[0 0 59[3456]\.\d+ 84[0123]\.\d+\]/);
  }
});
