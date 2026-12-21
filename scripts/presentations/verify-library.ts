// Local release check. Compare each approved player with the corresponding
// original, including every short route, review and timed paper. No saved HTML.
import assert from "node:assert/strict";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { chromium, type Frame } from "playwright";
import { sources, modeParameters, readPinned, renderDeck, usesChapterPlayer } from "../../src/lib/presentation-decks";
import type { PresentationMode } from "../../src/lib/presentation-model";

const root = process.env.ARENA_PRESENTATION_ROOT || "E:/my folder/arena presentations";
const origin = "http://127.0.0.1:3198";
const host = origin + "/local-render-check";

declare function go(index: number): void;
declare function current(): { id: string; core?: boolean } | undefined;

async function fingerprint(frame: Frame, brief: boolean) {
  return frame.evaluate(async brief => {
    // Each source player implements the same question controls.
    const rows: unknown[] = [];
    for (let i = 1; i < 1000; i++) {
      go(i);
      const question = current();
      if (!question) break;
      if (brief && !question.core) continue;
      const states = ["prompt", "reveal", "all", "reset"].map(action => {
        if (action !== "prompt") document.getElementById(action)?.click();
        return [
          document.getElementById("left")!.textContent,
          ...Array.from(document.querySelectorAll("main .katex annotation"), e => e.textContent),
          ...Array.from(document.querySelectorAll("main svg :is(path,polygon,line,circle,text,use)"), e =>
            [e.tagName, e.textContent, ...["d","points","x","y","cx","cy","r","x1","x2","y1","y2","href"].map(key => e.getAttribute(key))]),
        ];
      });
      rows.push([i, question.id, states]);
    }
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(JSON.stringify(rows)));
    return { count: rows.length, digest: Array.from(new Uint8Array(digest)).join(".") };
  }, brief);
}

async function verify() {
  const browser = await chromium.launch({ channel: process.env.ARENA_PILOT_BROWSER || "msedge", chromiumSandbox: true });
  const issues: string[] = [];
  let runs = 0, count = 0;
  const requested = new Set(process.argv.slice(2));
  try {
    const original = await browser.newPage(), arena = await browser.newPage();
    for (const page of [original, arena]) {
      page.setDefaultTimeout(9000);
      page.on("pageerror", e => issues.push(e.name));
      await page.route("**/*", route => {
        const url = new URL(route.request().url());
        if (url.href === host) return route.fulfill({ contentType: "text/html", body: "<!doctype html><html lang=en><body></body></html>" });
        if (url.protocol === "file:") return route.continue();
        return route.abort();
      });
    }
    await arena.goto(host);
    for (const source of sources) {
      if (requested.size && !requested.has(source.id)) continue;
      const path = pathToFileURL(join(root, source.path));
      const html = await readPinned(root, source);
      for (const [mode, query] of Object.entries(modeParameters(source))) {
        const label = source.id + "/" + mode;
        try {
          path.search = query;
          const doc = renderDeck(html, source, mode as PresentationMode, "test", origin, {
            archive0580: true, archive0606: true, archive9231: true, archive9709: true,
          });
          await Promise.all([
            original.goto(path.href),
            arena.evaluate(doc => new Promise<void>(resolve => {
              const iframe = document.createElement("iframe");
              iframe.width = String(innerWidth);
              iframe.height = String(innerHeight);
              iframe.setAttribute("sandbox", "allow-scripts");
              iframe.onload = () => resolve();
              iframe.srcdoc = doc;
              document.body.replaceChildren(iframe);
            }), doc),
          ]);
          const brief = query === "route=class" || (usesChapterPlayer(source) && query === "fast=1");
          const [fromFile, fromLibrary] = await Promise.all([fingerprint(original.mainFrame(), brief), fingerprint(arena.frames()[1], brief)]);
          assert.ok(fromFile.count > 0 && fromFile.count < 999, label);
          assert.deepEqual(fromLibrary, fromFile, label);
          assert.equal(issues.length, 0);
          count += fromFile.count;
          runs++;
          console.log(label, fromFile.count);
        } catch (error) {
          console.error("Failed", label, error instanceof Error ? error.message.slice(0, 160) : "unexpected error", issues);
          process.exitCode = 1;
          issues.length = 0;
        }
      }
    }
    console.log(runs, "runs matched,", count, "question positions");
    assert.ok(runs > 0);
  } finally {
    await browser.close();
  }
}

void verify();
