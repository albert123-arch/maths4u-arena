import assert from "node:assert/strict";
import { test } from "node:test";
import { existsSync, readdirSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { catalogue, sources, readPinned, renderDeck } from "../src/lib/presentation-decks";
import { directory, linkedPresentation, nextPresentation } from "../src/lib/presentation-model";

const root = process.env.ARENA_PRESENTATION_ROOT || "E:/my folder/arena presentations";
const local = { skip: !existsSync(root) && "Requires local presentation originals" };
const item = (id: string) => catalogue.find(x => x.id === id)!;

test("the catalogue keeps source numbers, chapter order and short routes distinct", () => {
  assert.equal(new Set(sources.map(row => row.sha)).size, 180);
  assert.equal(new Set(catalogue.map(row => row.id)).size, 180);
  assert.equal(new Set(catalogue.map(row => row.chapter)).size, 13);
  assert.equal(catalogue.flatMap(row => row.modes).length, 274);
  for (const [course, count] of [["9709 P1", 45], ["9709 S1", 87], ["9231 FP1", 23], ["0606", 12], ["0862", 13]] as const) {
    assert.equal(catalogue.filter(x => x.course === course).length, count);
  }
  for (const entry of catalogue) {
    assert.ok(entry.title && entry.chapter && entry.id.length <= 48);
    assert.equal(directory(catalogue, entry).filter(x => x.n === entry.n).length, 1);
    for (const mode of entry.modes) {
      const link = "#lesson-" + entry.n + (mode === "full" ? "" : "-" + mode);
      const target = linkedPresentation(catalogue, entry, link);
      assert.equal(target?.item.id, entry.id);
      assert.equal(target?.mode, mode);
    }
  }
  assert.equal(nextPresentation(catalogue, { item: item("data-6"), mode: "full", slide: 0 })?.item.n, 76);
  assert.equal(nextPresentation(catalogue, { item: item("data-76"), mode: "full", slide: 0 })?.item.n, 7);
  assert.equal(nextPresentation(catalogue, { item: item("integration-3"), mode: "short", slide: 0 })?.item.n, 6);
  assert.equal(linkedPresentation(catalogue, item("data"), "#lesson-87-test-2")?.mode, "test-2");
  assert.equal(linkedPresentation(catalogue, item("data"), "#lesson-2?q=1A%204")?.question, "1A 4");
  assert.equal(linkedPresentation(catalogue, item("angles-1"), "#lesson-20-book")?.mode, "book");
  assert.equal(linkedPresentation(catalogue, item("angles-1"), "#lesson-87-test"), null);
  assert.equal(linkedPresentation(catalogue, item("data"), "#lesson-2-short"), null);
  assert.equal(linkedPresentation(catalogue.filter(x => !x.archive), item("logarithms"), "#lesson-12"), null);
});

test("Vectors follows book order and skips archived lessons without a 9231 grant", () => {
  const vectors = catalogue.filter(x => x.course === "9231 FP1");
  assert.deepEqual(vectors.map(x => x.n), Array.from({ length: 23 }, (_, i) => i + 1));
  assert.ok(vectors.every(x => x.chapterNumber === 6 && x.chapter === "Vectors"));
  assert.deepEqual(vectors.filter(x => x.archive).map(x => x.n), [21, 23]);
  for (const mode of ["full", "short"] as const) {
    const limited = catalogue.filter(x => x.archive !== "9231");
    const after = (items: typeof catalogue, n: number) =>
      nextPresentation(items, { item: vectors[n - 1], mode, slide: 0 })?.item.n;
    assert.equal(after(limited, 20), 22);
    assert.equal(after(limited, 22), undefined);
    assert.equal(after(catalogue, 20), 21);
    assert.equal(after(catalogue, 22), 23);
    assert.equal(after(catalogue, 23), undefined);
    assert.equal(linkedPresentation(limited, vectors[19], "#lesson-21"), null);
  }
});

test("each registered chapter is pinned once, with English controls and no calendar or external scripts", local, async () => {
  // Other chapters and the authoring workspace remain local until explicitly registered.
  const directories = new Set(sources.map(row => dirname(row.path)));
  const paths = [...directories].flatMap(dir => readdirSync(join(root, dir)).map(name => join(dir, name)))
    .filter(p => p.endsWith(".html") && !basename(p).startsWith("00"))
    .map(p => p.replaceAll("\\", "/"));
  assert.deepEqual(paths.sort(), sources.map(row => row.path).sort());
  for (const source of sources) {
    const original = await readPinned(root, source);
    const doc = renderDeck(original, source, "full", "test", "http://localhost", { archive0606: true, archive9231: true });
    assert.ok(!/Year plan|scheduleQuery|daytag|classSlots|"slots?":|"late":|202[67]-\d\d-\d\d|[\u0400-\u04ff]{2}|<script src=/i.test(doc), source.id);
    assert.ok(doc.includes("Content-Security-Policy") && doc.includes("url=pilotHref"), source.id);
    assert.doesNotMatch(doc, /Object\.hasOwn\(palettes,|\.at\(-1\)/, source.id);
    if (source.archive) {
      assert.throws(() => renderDeck(original, source, "full", "test", "http://localhost"), /Unsupported deck/);
      assert.throws(() => renderDeck(original, source, "full", "test", "http://localhost",
        { archive0606: source.archive === "9231", archive9231: source.archive === "0606" }), /Unsupported deck/);
    } else if (source.course === "9231 FP1") {
      assert.equal(source.short, "fast=1");
      const limited = renderDeck(original, source, "short", "test", "http://localhost", { archive0606: true });
      const dir = (text: string) => JSON.parse(text.split("const cfg=")[1].split(";\n!function")[0]).all;
      assert.ok(!dir(limited)[21] && !dir(limited)[23] && dir(limited)[22].n === 22);
      assert.ok(dir(doc)[21].archive && dir(doc)[23].archive);
      assert.ok(limited.includes("all.slice(1).filter(Boolean)"));
    } else if (source.course === "0606") {
      const limited = renderDeck(original, source, "full", "test", "http://localhost");
      assert.ok(!limited.includes("12 - Past paper questions.html"));
    }
  }
});
