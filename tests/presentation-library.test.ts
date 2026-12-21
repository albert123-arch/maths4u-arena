import assert from "node:assert/strict";
import { test } from "node:test";
import { existsSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { basename, dirname, join } from "node:path";
import { z } from "zod";
import { catalogue, sources, readPinned, renderDeck, usesChapterPlayer } from "../src/lib/presentation-decks";
import { directory, linkedPresentation, modeLabel, nextPresentation } from "../src/lib/presentation-model";

const root = process.env.ARENA_PRESENTATION_ROOT || "E:/my folder/arena presentations";
const local = { skip: !existsSync(root) && "Requires local presentation originals" };
const item = (id: string) => catalogue.find(x => x.id === id)!;

test("staging a private revision keeps the previous release usable and rejects bad bytes", async t => {
  const dir = await mkdtemp(join(tmpdir(), "arena-private-test-"));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const hash = (value: string) => createHash("sha256").update(value).digest("hex");
  const old = { ...sources[0], path: "file.html", sha: hash("old") };
  const updated = { ...old, sha: hash("revised") };
  await writeFile(join(dir, old.path), "old");
  await mkdir(join(dir, "by-sha256"));
  const file = join(dir, "by-sha256", updated.sha + ".html");
  await writeFile(file, "revised");
  assert.equal(await readPinned(dir, updated), "revised");
  assert.equal(await readPinned(dir, old), "old");
  await writeFile(file, "unexpected");
  await assert.rejects(readPinned(dir, updated), /Revision mismatch/);
});

test("the mixed Circular motion directory skips only the lessons outside the current grant", local, async () => {
  const source = sources.find(x => x.id === "fm9231-fm-c15-l25")!;
  const input = await readPinned(root, source);
  for (const archive9709 of [true, false]) for (const archive9231 of [true, false]) {
    const doc = renderDeck(input, source, "short", "test", "http://localhost", { archive9709, archive9231 });
    const entries = JSON.parse(doc.split("const cfg=")[1].split(";\n!function")[0]).all;
    assert.deepEqual(entries.slice(25).map(Boolean), [true, archive9231, true, archive9709, archive9709, archive9231]);
  }
});

test("every private manifest row conforms to the source contract", () => {
  const text = z.string().min(1);
  const positive = z.number().int().positive();
  const row = z.object({
    id: text.max(48), course: text, chapterNumber: positive, n: positive,
    section: text, title: text, focus: text.optional(), part: positive.optional(),
    short: z.string().regex(/^(fast=[1-9]\d*|route=class)$/).optional(),
    archive: z.enum(["0580", "0606", "9231", "9709"]).optional(),
    path: text.endsWith(".html"), sha: z.string().regex(/^[a-f0-9]{64}$/),
    minutes: positive.optional(),
  }).strict();
  row.array().parse(sources);
});

test("Lower Secondary links keep the stage and chapter even when lesson numbers overlap", () => {
  for (const [course, stage, chapters] of [["0862", 7, 16], ["0862 S8", 8, 16], ["0862 S9", 9, 30]] as const) {
    const rows = catalogue.filter(item => item.course === course);
    assert.deepEqual([...new Set(rows.map(item => item.chapterNumber))],
      Array.from({ length: chapters }, (_, index) => index + 1));
    assert.ok(rows.every(item => !item.archive));
    const first = item(`ls0862-s${stage}-c01-l01`);
    assert.equal(first.course, course);
    const link = linkedPresentation(catalogue, first, "#lesson-2-short");
    assert.equal(link?.item.id, `ls0862-s${stage}-c01-l02`);
    assert.equal(link?.mode, "short");
  }
  assert.equal(item("symmetry").chapterNumber, 8);
  assert.equal(directory(catalogue, item("symmetry")).length, 13);
});

test("the catalogue keeps source numbers, chapter order and short routes distinct", () => {
  assert.equal(new Set(sources.map(row => row.sha)).size, 2576);
  assert.equal(new Set(catalogue.map(row => row.id)).size, 2576);
  assert.equal(new Set(catalogue.map(row => row.course + "/" + row.chapterNumber)).size, 163);
  assert.equal(catalogue.flatMap(row => row.modes).length, 5066);
  for (const [course, count] of [["9709 P1", 157], ["9709 P2 & P3", 227], ["9709 M", 98], ["9709 S1", 87],
    ["9231 FP1", 158], ["9231 FP2", 246], ["9231 FM", 180], ["9231 FS", 125],
    ["0580", 372], ["0606", 258], ["0862", 216], ["0862 S8", 224], ["0862 S9", 228]] as const) {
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

test("completed chapters follow book order, preserving the original P1 chapters and separate timed practice", () => {
  const chapters = (course: string) => [...new Set(catalogue.filter(x => x.course === course).map(x => x.chapterNumber))];
  assert.deepEqual(chapters("9709 P1"), [1, 2, 3, 4, 5, 6, 7, 8, 9]);
  assert.deepEqual(chapters("9709 P2 & P3"), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
  assert.deepEqual(chapters("9709 M"), [1, 2, 3, 4, 5, 6, 7, 8, 9]);
  assert.deepEqual(chapters("0606"), Array.from({ length: 16 }, (_, i) => i + 1));
  assert.deepEqual(chapters("9231 FP2"), [19, 20, 21, 22, 23, 24]);
  assert.equal(item("angles-1").chapter, "Trigonometry");
  assert.equal(item("integration").chapter, "Integration");
  assert.equal(modeLabel(item("m9709-p1-c04-l07"), "short"), "20 min");
  assert.equal(modeLabel(item("m9709-p23-c02-l14"), "short"), "10 min");
  assert.equal(modeLabel(item("m9709-p23-c02-l15"), "short"), "40 min");
  const limited = catalogue.filter(x => x.archive !== "9709");
  const start = { item: item("m9709-p23-c02-l13"), mode: "short", slide: 0 } as const;
  assert.equal(nextPresentation(catalogue, start)?.item.n, 14);
  assert.equal(nextPresentation(limited, start)?.item.n, 15);
  assert.equal(linkedPresentation(limited, start.item, "#lesson-14-short"), null);
});

test("IGCSE Core and Extended keeps all 24 chapters in book order and gates only the past papers", () => {
  const lessons = catalogue.filter(row => row.course === "0580");
  const lengths = [12, 12, 12, 12, 12, 8, 13, 8, 14, 16, 14, 17, 15, 22, 24, 5, 13, 25, 15, 15, 25, 21, 25, 17];
  assert.deepEqual(lessons.map(row => [row.chapterNumber, row.n]), lengths.flatMap((size, i) =>
    Array.from({ length: size }, (_, n) => [i + 1, n + 1])));
  const limited = lessons.filter(row => !row.archive);
  for (const row of lessons) {
    const pastPaper = row.n === lengths[row.chapterNumber - 1] ||
      (row.chapterNumber === 12 && row.n === 13) || (row.chapterNumber === 24 && [13, 16].includes(row.n));
    assert.equal(row.archive, pastPaper ? "0580" : undefined, row.id);
    assert.deepEqual(row.modes, ["full", "short"]);
  }
  for (const mode of ["full", "short"] as const) {
    for (const chapter of [12, 24]) {
      const start = { item: item(`ig0580-c${chapter}-l12`), mode, slide: 0 };
      assert.equal(nextPresentation(lessons, start)?.item.n, 13);
      assert.equal(nextPresentation(limited, start)?.item.n, 14);
      assert.equal(linkedPresentation(limited, start.item, "#lesson-13-short"), null);
    }
    assert.equal(nextPresentation(limited, { item: item("ig0580-c24-l15"), mode, slide: 0 }), null);
  }
});

test("Additional Mathematics keeps short reviews and non-exam practice accessible across archive gaps", () => {
  const lessons = catalogue.filter(row => row.course === "0606");
  assert.deepEqual(lessons.filter(row => modeLabel(row, "short") === "20 min").map(row => row.id),
    ["am0606-c08-l11", "am0606-c09-l23", "am0606-c10-l08", "am0606-c11-l23", "am0606-c13-l08"]);
  const limited = lessons.filter(row => !row.archive);
  for (const mode of ["full", "short"] as const) {
    for (const [from, to] of [["am0606-c01-l15", 19], ["am0606-c04-l08", 10],
      ["am0606-c11-l23", 27], ["am0606-c15-l12", 14], ["am0606-c15-l14", 19]] as const) {
      const start = { item: item(from), mode, slide: 0 };
      assert.equal(nextPresentation(lessons, start)?.item.n, start.item.n + 1);
      assert.equal(nextPresentation(limited, start)?.item.n, to);
      assert.equal(linkedPresentation(limited, start.item, "#lesson-" + (start.item.n + 1)), null);
    }
  }
});

test("Vectors follows book order and skips archived lessons without a 9231 grant", () => {
  const vectors = catalogue.filter(x => x.course === "9231 FP1" && x.chapterNumber === 6);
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
    const doc = renderDeck(original, source, "full", "test", "http://localhost",
      { archive0580: true, archive0606: true, archive9231: true, archive9709: true });
    assert.ok(!/Year plan|scheduleQuery|daytag|classSlots|"slots":|"late":|202[67]-\d\d-\d\d|[\u0400-\u04ff]{2}|<script src=/i.test(doc), source.id);
    // S1 uses slot for its calendar. In mechanics lab.slot selects a part of a composite solid.
    if (source.course === "9709 S1") assert.doesNotMatch(doc, /"slot":/, source.id);
    assert.ok(doc.includes("Content-Security-Policy") && doc.includes("url=pilotHref"), source.id);
    assert.doesNotMatch(doc, /Object\.hasOwn\(palettes,|\.at\(-[12]\)/, source.id);
    if (source.archive) {
      assert.throws(() => renderDeck(original, source, "full", "test", "http://localhost"), /Unsupported deck/);
      assert.throws(() => renderDeck(original, source, "full", "test", "http://localhost",
        { archive0580: source.archive !== "0580", archive0606: source.archive !== "0606", archive9231: source.archive !== "9231",
          archive9709: source.archive !== "9709" }), /Unsupported deck/);
    } else if (usesChapterPlayer(source)) {
      assert.equal(source.short, source.course === "0606" ? "route=class" : "fast=1");
      const limited = renderDeck(original, source, "short", "test", "http://localhost");
      const dir = (text: string) => JSON.parse(text.split("const cfg=")[1].split(";\n!function")[0]).all;
      const allowed = dir(doc), visible = dir(limited);
      for (const row of directory(catalogue, item(source.id))) {
        assert.equal(allowed[row.n]?.n, row.n);
        assert.equal(visible[row.n]?.n, row.archive ? undefined : row.n);
      }
      assert.ok(limited.includes("all.slice(1).filter(Boolean)"));
    } else if (source.course === "0606") {
      const limited = renderDeck(original, source, "full", "test", "http://localhost");
      assert.ok(!limited.includes("12 - Past paper questions.html"));
    }
  }
});
