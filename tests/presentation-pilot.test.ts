import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { pathToFileURL } from "node:url";
import { chromium, type Frame, type Page } from "playwright";
import { readPinned, renderDeck, pilotSources as sources } from "../src/lib/presentation-decks";
import { startPreview } from "../scripts/presentations/server";

const root = process.env.ARENA_PRESENTATION_ROOT || "E:/my folder/arena presentations";
const local = { skip: !existsSync(root) && "Requires the owner's local presentation folder" };
const counts = new Map([
  ["angles-1", [25]], ["angles-2", [16]], ["angles-3", [18]], ["integration", [24, 8]],
  ["data", [3, 4]], ["logarithms", [39, 11]], ["symmetry", [10]],
]);

test("one local session only, no discovery, replay, public collection or arbitrary file paths", async t => {
  const { url, stop } = await startPreview("missing-presentation-folder");
  t.after(stop);
  const { origin, hash } = new URL(url);
  const ticket = { authorization: "Bearer " + hash.slice(1) };
  const token = await fetch(origin + "/session", { method: "POST", headers: ticket });
  assert.equal(token.status, 200);
  const headers = { authorization: "Bearer " + await token.text() };
  assert.equal((await fetch(origin + "/session", { method: "POST", headers: ticket })).status, 403);
  for (const path of ["/shelf", "/deck/angles-1/full", "/active"]) {
    for (const auth of [{}, ticket, { ...headers, origin: "https://example.invalid" }]) {
      const response = await fetch(origin + path, { headers: auth });
      assert.equal(response.status, 403);
      assert.equal(await response.text(), "");
    }
  }
  const list = await fetch(origin + "/shelf", { headers });
  assert.match(list.headers.get("cache-control")!, /no-store/);
  const catalog = await list.json();
  assert.equal(catalog.items.length, 7);
  assert.doesNotMatch(JSON.stringify(catalog), /\.html|\.pptx|\.pdf|[\\/]:/i);
  for (const path of ["/deck/angles-1/short", "/deck/angles-4/full", "/deck/data/full?q=1", "/deck/%2e%2e%2ffile/full"]) {
    assert.equal((await fetch(origin + path, { headers })).status, 404);
  }
  assert.equal((await fetch(origin + "/deck/data/full", { headers })).status, 409);
  assert.equal((await fetch(origin + "/close", { method: "POST", headers })).status, 204);
  assert.equal((await fetch(origin + "/shelf", { headers })).status, 403);
});

test("read-only, pinned and English source files", local, async () => {
  assert.equal(new Set(sources.map(item => item.sha)).size, 7);
  for (const source of sources) assert.doesNotMatch(await readPinned(root, source), /[\u0400-\u04ff]{2,}/u);
  await assert.rejects(readPinned(root, { ...sources[0], sha: "changed" }), /Revision mismatch/);
});

test("the Statistics player excludes all planner data and links in both modes", local, async () => {
  const source = sources.find(s => s.id === "data")!;
  const input = await readPinned(root, source);
  for (const short of [true, false]) {
    const page = renderDeck(input, source, short ? "short" : "full", "test", "http://localhost");
    assert.ok(!/Year plan|classSlots|daytag|scheduleQuery|"planner":|"slots":/i.test(page));
  }
});

// Compare all prompts, first/full/hidden solutions, mathematical notation and figure geometry.
// Keep only digests in assertions so no teaching content is printed in CI logs.
async function compareSlides(frame: Frame, count: number) {
  const rows = await frame.evaluate(async count => {
    return Promise.all(Array.from({ length: count }, async () => {
      const steps = ["next", "reveal", "all", "reset"].map(action => {
        document.getElementById(action)!.click();
        return [
          document.getElementById("left")?.textContent,
          document.getElementById("jump")?.textContent,
          ...Array.from(document.querySelectorAll("main .katex annotation"), e => e.textContent),
          ...Array.from(document.querySelectorAll("main svg :is(path,polygon,line,circle,text,use)"), e =>
            [e.tagName, e.textContent, ...["d","points","x","y","cx","cy","r","x1","x2","y1","y2","href"].map(key => e.getAttribute(key))]),
        ];
      });
      const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(JSON.stringify(steps)));
      return { position: steps[0][1], hash: Array.from(new Uint8Array(digest)).join(".") };
    }));
  }, count);
  assert.equal(new Set(rows.map(row => row.position)).size, count);
  return rows.map(row => row.hash);
}

async function showing(page: Page) {
  await page.locator("#stage iframe").waitFor();
  await page.locator("#loading").waitFor({ state: "hidden" });
  assert.ok(page.frames()[1], "The frame closed before display: " + await page.locator("#notice").textContent());
  return page.frames()[1];
}

test("originals match all ten runs, including short paths, ink, theme, navigation and phone", local, async t => {
  const pilot = await startPreview(root);
  t.after(pilot.stop);
  const browser = await chromium.launch({ channel: process.env.ARENA_PILOT_BROWSER || "msedge", chromiumSandbox: true });
  t.after(() => browser.close());
  const size = { width: 1280, height: 720 };
  const context = await browser.newContext({ viewport: size });
  const { origin } = new URL(pilot.url);
  const errors: string[] = [];
  const capture = (e: Error) => { errors.push(e.name); t.diagnostic(e.name + " " + e.message.slice(0,100)); };
  await context.route("**/*", r => {
    const u = new URL(r.request().url());
    return u.origin === origin ? r.continue() : r.abort();
  });
  // One visible tab at a time. A background tab intentionally hides the private viewer.
  const reference = await browser.newContext({ viewport: { width: 1280, height: 676 }, offline: true });
  const original = await reference.newPage();
  original.on("pageerror", capture);
  const expected = new Map<string, string[]>();
  for (const source of sources) {
    await readPinned(root, source);
    for (const [mode, count] of counts.get(source.id)!.entries()) {
      const file = pathToFileURL(join(root, source.path));
      if (mode) file.search = source.short!;
      await original.goto(file.href);
      expected.set(source.id + mode, await compareSlides(original.mainFrame(), count));
    }
  }
  await reference.close();
  const page = await context.newPage();
  page.setDefaultTimeout(6000);
  page.on("pageerror", capture);
  await page.goto(pilot.url);
  await page.locator("#library").waitFor();
  assert.equal(page.url(), origin + "/");
  const guest = await context.newPage();
  await guest.goto(origin);
  await guest.locator("#library").waitFor({ state: "detached" });
  await guest.close();
  let total = 0;
  for (const source of sources) {
    for (const [mode, count] of counts.get(source.id)!.entries()) {
      const started = Date.now();
      const row = page.locator('[data-lesson="' + source.id + '"]');
      const run = mode ? row.locator("..").locator(".short") : row;
      await page.locator('#courses button[value="' + source.course + '"]').click();
      await run.click();
      const frame = await showing(page);
      assert.equal(await page.locator("iframe").getAttribute("sandbox"), "allow-scripts");
      assert.equal(await frame.evaluate(() => window.origin), "null");
      assert.deepEqual(await frame.evaluate(() => [innerWidth,innerHeight]), [1280,676]);
      const loaded = await compareSlides(frame, count);
      assert.deepEqual(loaded, expected.get(source.id + mode), source.id + " mode " + mode);
      total += count;
      if (!mode) {
        await frame.locator("#back").click();
        const pen = frame.locator("#pen");
        if (await pen.isVisible()) await pen.click();
        const box = await frame.locator("#ink").boundingBox();
        assert.ok(box);
        await page.mouse.move(box.x + 60, box.y + 50);
        await page.mouse.down();
        await page.mouse.move(box.x + 105, box.y + 110, { steps: 6 });
        await page.mouse.up();
        assert.equal(await frame.locator("#ink path").count(), 1);
        await frame.locator("#undo").click();
        assert.equal(await frame.locator("#ink path").count(), 0);
      }
      await page.locator("#back").click();
      await page.waitForFunction(() => !history.state?.show);
      t.diagnostic(source.id + (mode ? " short" : " full") + " · " + count + " matched in " + (Date.now() - started) + " ms");
    }
  }
  assert.equal(total, 158);
  await page.locator('#courses button[value="9709 P1"]').click();
  await page.locator('[data-lesson="angles-1"]').click();
  let frame = await showing(page);
  await frame.locator("#themes").click();
  await frame.locator("dialog button").filter({ hasText: "Midnight" }).click();
  await frame.locator("#next").click();
  await frame.locator("#next").click();
  await page.locator("#shade").click();
  assert.ok(await page.locator("iframe").isHidden());
  await page.locator("#shade").click();
  await page.locator("#back").click();
  await page.waitForFunction(() => !history.state?.show);
  await page.reload();
  await page.locator("#resume").click();
  frame = await showing(page);
  await frame.locator("#jump").filter({ hasText: "2 / 25" }).waitFor();
  assert.equal(await frame.locator("html").getAttribute("data-theme"), "night");
  await frame.locator("#full").click();
  await frame.waitForFunction(() => !!document.fullscreenElement);
  await frame.locator("#full").click();
  await frame.waitForFunction(() => !document.fullscreenElement);
  await frame.locator("#chapter").click();
  await frame.locator('a[href="#lesson-2"]').click();
  frame = await showing(page);
  assert.match(await page.locator("#heading").innerText(), /Part 2/);
  await page.locator("#next").click();
  frame = await showing(page);
  assert.match(await page.locator("#heading").innerText(), /5\.2/);
  await frame.evaluate(() => { for (let i = 0; i < 20; i++) document.getElementById("next")!.click(); });
  await page.locator("#library").waitFor();
  await page.setViewportSize({ width: 375, height: 812 });
  for (const source of sources) {
    await page.selectOption("#course", source.course);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.locator('[data-lesson="' + source.id + '"]').click();
    frame = await showing(page);
    await frame.locator("#next").click();
    await frame.locator("#reveal").click();
    assert.ok(await frame.evaluate(() => document.documentElement.scrollWidth <= innerWidth), source.id);
    await page.locator("#back").click();
    await page.waitForFunction(() => !history.state?.show);
  }
  assert.doesNotMatch(await page.locator("body").innerText(), /[\u0400-\u04ff]/);
  await page.locator("#close").click();
  await page.locator("#library").waitFor({ state: "detached" });
  assert.deepEqual(errors, []);
});

test("Stage 7 Check works by touch, click and Enter inside the same opaque frame", local, async t => {
  const pilot = await startPreview(root);
  t.after(pilot.stop);
  const browser = await chromium.launch({ channel: process.env.ARENA_PILOT_BROWSER || "msedge", chromiumSandbox: true });
  t.after(() => browser.close());
  const page = await browser.newPage({ hasTouch: true, viewport: { width: 1366, height: 768 } });
  page.setDefaultTimeout(6000);
  const errors: string[] = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", e => { if (e.type() === "error") errors.push(e.text()); });
  await page.goto(pilot.url);
  await page.locator('#courses button[value="0862"]').click();
  await page.locator('[data-lesson="symmetry"]').click();
  const frame = await showing(page);
  assert.equal(await page.locator("iframe").getAttribute("sandbox"), "allow-scripts");
  await frame.locator("#next").tap();
  const check = frame.locator("#validate"), status = frame.locator("#status");
  await check.tap();
  assert.match(await status.innerText(), /Complete/);
  await frame.locator("#next").click();
  await frame.getByRole("button", { name: "No", exact: true }).tap();
  await check.tap();
  assert.match(await status.innerText(), /Correct/);
  await frame.locator("#next").click();
  const answers = ["2", "2", "90", "2", "2"];
  for (const [i, number] of answers.entries()) await frame.locator("#ans" + i).fill(number);
  await frame.locator("#ans2").fill("45");
  await check.click();
  assert.match(await status.innerText(), /4 of 5/);
  await frame.locator("#ans2").fill("90");
  await frame.locator("#ans2").press("Enter");
  assert.match(await status.innerText(), /Correct/);
  await frame.locator("#retry").click();
  await check.click();
  assert.match(await status.innerText(), /Complete/);
  assert.deepEqual(errors, []);
});
