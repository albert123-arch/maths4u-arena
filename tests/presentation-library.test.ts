import assert from "node:assert/strict";
import { test } from "node:test";
import { existsSync, readdirSync } from "node:fs";
import { basename } from "node:path";
import { catalogue, sources, readPinned, renderDeck } from "../src/lib/presentation-decks";
import { directory, linkedPresentation, nextPresentation } from "../src/lib/presentation-model";

const root = process.env.ARENA_PRESENTATION_ROOT || "E:/my folder/arena presentations";
const local = { skip: !existsSync(root) && "Requires local presentation originals" };
const item = (id: string) => catalogue.find(x => x.id === id)!;

test("the catalogue keeps source numbers, chapter order and short routes distinct", () => {
  assert.equal(new Set(sources.map(row => row.sha)).size, 157);
  assert.equal(new Set(catalogue.map(row => row.id)).size, 157);
  assert.equal(new Set(catalogue.map(row => row.chapter)).size, 12);
  assert.equal(catalogue.flatMap(row => row.modes).length, 228);
  for (const [course, count] of [["9709 P1", 45], ["9709 S1", 87], ["0606", 12], ["0862", 13]] as const) {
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

test("every local lesson is pinned once, with English controls and no calendar or external scripts", local, async () => {
  const paths = readdirSync(root, { recursive: true, encoding: "utf8" })
    .filter(p => p.endsWith(".html") && !basename(p).startsWith("00"))
    .map(p => p.replaceAll("\\", "/"));
  assert.deepEqual(paths.sort(), sources.map(row => row.path).sort());
  for (const source of sources) {
    const original = await readPinned(root, source);
    const doc = renderDeck(original, source, "full", "test", "http://localhost", { archive0606: true });
    assert.ok(!/Year plan|scheduleQuery|daytag|classSlots|"slots?":|"late":|202[67]-\d\d-\d\d|[\u0400-\u04ff]{2}|<script src=/i.test(doc), source.id);
    assert.ok(doc.includes("Content-Security-Policy") && doc.includes("url=pilotHref"), source.id);
    if (source.archive) {
      assert.throws(() => renderDeck(original, source, "full", "test", "http://localhost"), /Unsupported deck/);
    } else if (source.course === "0606") {
      const limited = renderDeck(original, source, "full", "test", "http://localhost");
      assert.ok(!limited.includes("12 - Past paper questions.html"));
    }
  }
});
