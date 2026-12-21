import assert from "node:assert/strict";
import { test } from "node:test";
import { build } from "esbuild";
import { chromium } from "playwright";

test("slow loads preserve the selected mode and a revoked 0580 grant closes the archive viewer", async t => {
  // Run the real library and sandboxed player with no private files or accounts.
  const bundle = await build({
    stdin: {
      contents: `import { createRoot } from "react-dom/client";
        import { PresentationScreen } from "./src/components/presentation-screen";
        createRoot(document.body).render(<PresentationScreen session="test"/>);`,
      resolveDir: process.cwd(), loader: "tsx",
    },
    bundle: true, write: false, outdir: "out", jsx: "automatic",
    define: { "process.env.NODE_ENV": '"production"', "process.env": "{}" },
  });
  const browser = await chromium.launch({ channel: process.env.ARENA_PILOT_BROWSER || "msedge", chromiumSandbox: true });
  t.after(() => browser.close());
  const page = await browser.newPage({ viewport: { width: 375, height: 812 } });
  page.setDefaultTimeout(5000);
  await page.clock.install();
  const item = { id: "review", course: "0580", n: 1, chapterNumber: 18, chapter: "Curved graphs",
    title: "Review", section: "Practice", modes: ["full", "short"], revision: "1" };
  const library = { items: [item, { ...item, id: "exam", title: "Exam", n: 2, archive: "0580" }],
    courses: [["0580", "IGCSE Mathematics"]], revision: 1, archive0580: true, session: "test" };
  const slide = { contentType: "text/html", body: '<h1>Ready</h1><script>parent.postMessage({type:"ready"},"*")</script>' };
  const requests: string[] = [];
  let release!: () => void;
  const slow = new Promise<void>(resolve => { release = resolve; });
  await page.route("**/*", async route => {
    const path = new URL(route.request().url()).pathname;
    if (path === "/") return route.fulfill({ contentType: "text/html", body: '<link rel="stylesheet" href="/app.css"><body><script src="/app.js"></script>' });
    if (path === "/app.js" || path === "/app.css") {
      const ext = path.slice(4);
      return route.fulfill({ contentType: ext === ".js" ? "text/javascript" : "text/css",
        body: bundle.outputFiles.find(f => f.path.endsWith(ext))!.text });
    }
    if (path === "/api/presentations/library" || path === "/api/presentations/active") return route.fulfill({ json: library });
    if (path === "/api/presentations/deck/review/short") {
      requests.push(path);
      await slow;
      return route.fulfill(slide);
    }
    if (path === "/exam-archive/presentations/exam/short") {
      requests.push(path);
      return route.fulfill(requests.length === 2 ? { status: 503, body: "" } : slide);
    }
    return route.abort();
  });
  await page.goto("http://localhost/");
  const button = (name: string) => page.getByRole("button", { name, exact: true });
  const ready = page.frameLocator("iframe").getByRole("heading", { name: "Ready" });
  const opening = page.waitForRequest("**/deck/review/short");
  await button("Review · 40 min").click();
  await opening;
  await page.getByText("Opening lesson…").waitFor();
  await page.clock.fastForward(16000);
  await button("Retry").waitFor();
  await button("Blank screen").click();
  assert.equal(await button("Retry").isVisible(), false);
  await button("Show").click();
  release();
  await ready.waitFor();
  await button("Retry").waitFor({ state: "detached" });
  const failed = page.waitForResponse(r => r.status() === 503);
  await button("Next lesson →").click();
  await failed;
  await page.clock.fastForward(16000);
  await button("Retry").click();
  await ready.waitFor();
  await button("Retry").waitFor({ state: "detached" });
  assert.equal(await page.locator("iframe").getAttribute("sandbox"), "allow-scripts");
  assert.deepEqual(requests, ["/api/presentations/deck/review/short",
    "/exam-archive/presentations/exam/short", "/exam-archive/presentations/exam/short"]);
  // Only the archive scope changes. The library revision and the user stay the same.
  library.archive0580 = false;
  library.items = [item];
  const reloaded = page.waitForRequest("**/api/presentations/library");
  await page.clock.fastForward(16000);
  await reloaded;
  await button("Review · 40 min").waitFor();
  assert.equal(await page.locator("iframe").count(), 0);
  assert.equal(await button("Exam · 40 min").count(), 0);
});
