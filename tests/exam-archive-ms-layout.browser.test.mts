import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium, expect } from "@playwright/test";

const preview = process.env.ARENA_MS_PREVIEW_FILE;
const expectedCards = Number(process.env.ARENA_MS_EXPECTED_CARDS ?? 65);
test("all FP1 MS remain readable on narrow screens and retain whole rows and codes on desktop", {
  skip: !preview, timeout: Math.max(120_000, expectedCards * 5_000),
}, async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    for (const width of [375, 768, 1280]) {
      const context = await browser.newContext({ viewport: { width, height: 900 }, offline: true });
      const page = await context.newPage(), errors: string[] = [];
      page.on("pageerror", error => errors.push(error.message));
      await page.goto(pathToFileURL(path.resolve(preview!)).href);
      const cards = page.locator("article");
      assert(Number.isInteger(expectedCards) && expectedCards > 0 && expectedCards <= 200);
      await expect(cards).toHaveCount(expectedCards);
      for (const card of await cards.all()) {
        const button = card.getByRole("button", { name: "MS", exact: true });
        await button.click();
        const panel = card.locator("#" + await button.getAttribute("aria-controls"));
        await expect(panel).toBeVisible();
        await expect(panel.locator(".katex-error,.archive-ms-note")).toHaveCount(0);
        assert(await panel.locator("table.archive-ms").count() > 0);
        for (const image of await panel.locator("img").all()) {
          assert.match(await image.getAttribute("src") ?? "", /^(?:data:image\/svg\+xml;base64,|\/api\/exam-archive\/questions\/[^/]+\/assets\/typed-diagram-)/);
        }
        const issues = await panel.evaluate((element, narrow) => {
          const result: string[] = [];
          if (document.documentElement.scrollWidth > document.documentElement.clientWidth + 1) result.push("page overflow");
          for (const scroll of element.querySelectorAll<HTMLElement>(".archive-ms-scroll")) {
            if (narrow && scroll.scrollWidth > scroll.clientWidth + 1) result.push("whole MS table still needs sideways scrolling");
          }
          const cells = element.querySelectorAll<HTMLElement>(narrow ? ".archive-ms-marks .archive-ms-cell" : "thead th,.archive-ms-marks .archive-ms-cell");
          for (const cell of cells) {
            const walker = document.createTreeWalker(cell, NodeFilter.SHOW_TEXT);
            while (walker.nextNode()) {
              const node = walker.currentNode;
              for (const token of (node.textContent ?? "").matchAll(/[A-Za-z]+\d*|\d+[A-Za-z]+/g)) {
                const range = document.createRange();
                range.setStart(node, token.index!); range.setEnd(node, token.index! + token[0].length);
                const rects = [...range.getClientRects()].filter(rect => rect.width > 0);
                if (new Set(rects.map(rect => Math.round(rect.top))).size > 1) result.push("split label or mark code: " + token[0]);
              }
            }
          }
          if (narrow) for (const row of element.querySelectorAll<HTMLElement>("tbody > tr")) {
            if (getComputedStyle(row).display !== "grid") result.push("missing narrow layout");
          }
          return result;
        }, width <= 720);
        assert.deepEqual(issues, [], (await card.locator("header").innerText()) + " at " + width);
        const header = await card.locator("header").innerText();
        if (header.includes("Question 2") && header.includes("November 2013") && header.includes("Paper 11")) {
          await card.screenshot({ path: path.join(path.dirname(preview!), "ms-2013w11-q2-" + width + ".png") });
        }
        await button.click(); await expect(panel).toBeHidden();
      }
      assert.deepEqual(errors, []);
      console.log(JSON.stringify({ width, cards: expectedCards, notes: 0, splitCodes: 0, wholeTableScrollOnMobile: 0 }));
      await context.close();
    }
  } finally { await browser.close(); }
});
