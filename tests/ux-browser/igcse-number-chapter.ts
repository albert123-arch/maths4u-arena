import { readFile } from "node:fs/promises";
import { expect, test, type Locator } from "@playwright/test";

type NumberChapter = {
  prefix: string;
  topics: Record<string, string[]>;
  tableTopics?: string[];
  labAttribute: string;
  explorerKind: string;
  classroomTopic: string;
  examTopic: string;
  examQuestion: string;
  exercise: (lab: Locator, name: string) => Promise<void>;
};

export function checkNumberChapter(settings: NumberChapter) {
  const topic = (suffix: string) => "/courses/maths4u-0580/topics/" + settings.prefix + suffix;
  for (const [suffix, labs] of Object.entries(settings.topics)) {
    test(`${suffix} notes, visuals and models at 375 and 1280 pixels`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", error => errors.push(error.message));
      for (const width of [375, 1280]) {
        await page.setViewportSize({ width, height: 900 });
        expect((await page.goto(topic(suffix)))?.status()).toBe(200);
        await expect(page.locator("[data-course-reader] h1")).toBeVisible();
        const notes = page.locator("#notes");
        if (settings.tableTopics?.includes(suffix)) await expect(notes.locator("table").last()).toBeVisible();
        else {
          const diagram = notes.locator('figure img[src*="/assets/study/0580/"]').last();
          await expect(async () => {
            await diagram.scrollIntoViewIfNeeded({ timeout: 1500 });
            await expect.poll(() => diagram.evaluate((img: HTMLImageElement) => img.naturalWidth), { timeout: 1500 }).toBeGreaterThan(0);
          }).toPass({ timeout: 15000 });
        }
        for (const name of labs) {
          const lab = notes.locator(`[${settings.labAttribute}="${name}"]`);
          await expect(lab).toHaveCount(1);
          await settings.exercise(lab, name);
        }
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);
        await expect(page.locator(".katex-error")).toHaveCount(0);
      }
      expect(errors).toEqual([]);
    });
  }

  test("Classroom and student view use the new lesson and gate worked solutions", async ({ browser, baseURL }) => {
    expect(new URL(baseURL!).hostname).toBe("127.0.0.1");
    const account = JSON.parse(await readFile(process.env.ARENA_UX_ACCOUNTS_FILE!, "utf8")).teacher;
    expect(account.username).toMatch(/^stage2\.qa\.teacher\./);
    const context = await browser.newContext({ baseURL, viewport: { width: 375, height: 900 } });
    try {
      const headers = { Origin: baseURL! };
      expect((await context.request.post("/api/auth/login", { headers, data: account })).status()).toBe(200);
      const deck = await context.request.get("/api/teaching/topics/" + settings.prefix + settings.classroomTopic + "/classroom");
      expect(deck.status()).toBe(200);
      expect((await deck.json()).slides).toContainEqual(expect.objectContaining({
        kind: "explorer", block: expect.objectContaining({ kind: settings.explorerKind }),
      }));
      expect((await context.request.post("/api/view/enter", { headers, data: { mode: "ROLE", role: "STUDENT" } })).status()).toBe(200);
      const page = await context.newPage();
      await page.goto(topic(settings.examTopic) + `?exam=${settings.examQuestion}#challenge`);
      const exam = page.locator("#challenge [data-question-viewer]");
      await expect(exam).toHaveAttribute("data-question-id", settings.examQuestion);
      await expect(exam.locator(".support-solution")).toBeEmpty();
      await exam.getByRole("button", { name: "I’ve finished on paper" }).click();
      await exam.getByRole("button", { name: "Worked solution", exact: true }).click();
      await expect(exam.locator(".support-solution")).toBeVisible();
    } finally {
      await context.close();
    }
  });

  test("every revision sheet fits on one A4 page", async ({ page }) => {
    for (const suffix of Object.keys(settings.topics)) {
      expect((await page.goto(topic(suffix) + "?view=revision"))?.status()).toBe(200);
      const pdf = (await page.pdf({ format: "A4", preferCSSPageSize: true })).toString("latin1");
      expect([...pdf.matchAll(/\/Type\s*\/Page\b/g)], suffix).toHaveLength(1);
      expect(pdf).toMatch(/\/MediaBox\s*\[0 0 59[3456]\.\d+ 84[0123]\.\d+\]/);
    }
  });
}
