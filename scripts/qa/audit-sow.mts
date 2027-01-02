/** Local, offline crosswalk. Run from the repository root with node --import tsx. */
import assert from "node:assert/strict";
import {mkdirSync, readFileSync, writeFileSync} from "node:fs";
import {createRequire} from "node:module";
import {resolve} from "node:path";
import {contentPackages, publicChapterPath} from "../../src/lib/content-package-content";
import {books, lessonCount, type LessonLink} from "../../src/lib/interactive-lessons";
import {normalPilot, rootsPilot} from "../../src/lib/lesson-pilots";
import {inPure2, readingLinks, type Deck} from "../../src/lib/public-lesson";

const load = createRequire(import.meta.url);
const read = (path: string) => readFileSync(path, "utf8");
const unique = <T,>(items: T[]) => [...new Set(items)];
const text = (s: string) => s.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, "").trim();
const sum = (values: number[]) => values.reduce((n, v) => n + v, 0);
const allTasks = new Set<string>();
const bank = contentPackages.flatMap(pack => {
  const course = "/courses/" + pack.course.slug;
  const chapter = publicChapterPath(pack);
  assert(chapter, pack.key);
  return pack.lessons.map(lesson => {
    const tasks = pack.questions.filter(q => q.lesson === lesson.key);
    const count = (collection: string) => tasks.filter(q => q.collection === collection).length;
    for (const q of tasks) {
      assert(!allTasks.has(q.id), "Duplicate bank ID " + q.id);
      allTasks.add(q.id);
      assert(text(q.answer_html) && text(q.hint_html) && text(q.solution_html), "Check help for " + q.id);
    }
    return {id: lesson.id, title: lesson.title, course, chapter, pack: pack.key, version: pack.version,
      url: course + "/topics/" + lesson.id, short: count("short"), variants: count("variant"), exam: count("exam")};
  });
});
assert.equal(allTasks.size, sum(contentPackages.map(p => p.questions.length)));
const byUrl = new Map(bank.map(t => [t.url, t]));
const byId = new Map(bank.map(t => [t.id, t]));
assert.equal(bank.length, byUrl.size);
assert.equal(bank.length, byId.size);

function loadDeck(path: string) {
  assert(/^\/lessons\/[a-z0-9/-]+$/.test(path), path);
  const page = read("src/app/(site)" + path + "/page.tsx");
  const source = page.match(/import\s*\{\s*(\w+)(?:\s+as\s+deck)?\s*\}\s*from\s*["']@\/lib\/(public-[\w-]+-deck)["']/);
  assert(source, "Check route import " + path);
  const deck: Deck = load(resolve("src/lib", source[2] + ".ts"))[source[1]];
  assert.equal(deck.path, path.replace(/\/read$/, ""));
  return deck;
}

function inspect(item: LessonLink) {
  const canonical = item.sourcePath ?? item.start.split("#")[0];
  const reader = item.practice.split("#")[0];
  assert(item.practice.endsWith("#practice"), item.practice);
  if (item.sourcePath) assert.equal(item.start, canonical + "?book=9709.p2#show/60");
  if (!canonical.startsWith("/lessons/")) {
    const pilot = [rootsPilot, normalPilot].find(p => p.id === byUrl.get(canonical)?.id);
    assert(pilot && reader === canonical && item.start.endsWith("#present-" + pilot.prefix + "-" + pilot.steps[0][0]));
    return {canonical, reader, related: [reader], codes: pilot === rootsPilot ? "1.1" : "5.5",
      objective: pilot.outcome, models: [] as string[], cards: 0, steps: pilot.steps.length};
  }
  const deck = loadDeck(canonical);
  const displayed = item.sourcePath ? inPure2(deck) : deck;
  assert.equal(displayed.section, item.section);
  assert.equal(displayed.path + "#" + displayed.anchor + "/60", item.start);
  assert.equal(reader, deck.reader);
  const links = unique(deck.groups.map(group => readingLinks(deck, group).reader));
  for (const path of [reader, ...links]) {
    if (byUrl.has(path)) continue;
    assert(path === reader && path === canonical + "/read" && /^\/lessons\/9709\/(s2|p2)\//.test(path), path);
    const page = read("src/app/(site)" + path + "/page.tsx");
    assert(/<(StandaloneReader|S2Reader)\b/.test(page) && loadDeck(path) === deck, "Wrong reader " + path);
  }
  const ids = new Set<number>();
  for (const q of deck.fullLesson) {
    const at = canonical + "#" + q.n;
    assert(q.n > 0 && !ids.has(q.n), at);
    ids.add(q.n);
    assert(q.prompt.trim() && q.model && q.answer.trim() && q.hint.trim() && q.steps.some(s => s.trim()), at);
  }
  assert(ids.size && deck.hour.length && deck.hour.every(n => ids.has(n)), canonical);
  return {canonical, reader, related: links, codes: displayed.codes, objective: deck.objective,
    models: unique(deck.fullLesson.map(c => c.model)), cards: ids.size, steps: 0};
}

const positions = books.flatMap(book => book.chapters.flatMap(chapter => chapter.lessons.map(l => ({
  book: book.store, section: l.section, name: l.name, start: l.start,
  contents: "/lessons#" + book.store + "/" + chapter.number, ...inspect(l),
}))));
const byPosition = new Map(positions.map(p => [p.book + "/" + p.section, p]));
assert.equal(byPosition.size, positions.length);
assert.equal(new Set(positions.map(p => p.start)).size, positions.length);
const sources = new Map(positions.filter(p => !p.start.includes("?book=")).map(p => [p.canonical, p]));
assert.equal(sources.size, lessonCount);
for (const p of positions) assert(sources.has(p.canonical), p.start);

function tagged(codes: string, ref: string) {
  if (!/^[CE]\d/.test(ref)) {
    return codes.match(/(?:[789][A-Z][a-z]|TWM|\d+)\.\d+/g)?.includes(ref) ?? false;
  }
  // A tier may be implicit in the second endpoint, e.g. C3.5–3.6.
  for (const m of codes.matchAll(/([CE])(\d)\.(\d+)(?:[–-][CE]?(?:\d\.)?(\d+))?/g)) {
    for (let i = Number(m[3]); i <= Number(m[4] ?? m[3]); i++) {
      if (ref === m[1] + m[2] + "." + i) return true;
    }
  }
  return false;
}

const used = new Set<string>();
const goals = read("docs/arena-sow/objectives.tsv").trim().split(/\r?\n/).slice(1).map(line => {
  const [book, ref, cell, focus, sections, override] = line.split("\t");
  const keys = sections.split(",").map(s => book + "/" + s);
  assert.equal(unique(keys).length, keys.length, line);
  const entries = keys.map(key => {
    const p = byPosition.get(key);
    assert(p, "Missing " + key);
    const tag = ref.split("-r")[0];
    assert(tagged(p.codes, tag), key + " no longer declares " + tag);
    used.add(key);
    return p;
  });
  const target = override === "-" ? entries[0].reader : byId.get(override)?.url;
  assert(target, line);
  if (override !== "-") {
    const slug = book === "0580" ? book : book.replace("0862.s", "0862-stage-");
    assert(target.startsWith("/courses/maths4u-" + slug + "/topics/"), line);
  }
  const route = !byUrl.has(target) ? "reader" : entries.some(p => p.reader === target) ? "direct"
    : entries.some(p => p.related.includes(target)) ? "section" : "separate";
  return {book, ref, cell, focus, keys, target, route};
});
assert.equal(new Set(goals.map(g => g.book + "/" + g.ref)).size, goals.length);
for (const p of positions) {
  const key = p.book + "/" + p.section;
  // Reviews and enrichment are never the only evidence of a core outcome.
  if (!/\.[RSEP]$/.test(p.section) && key !== "0580/14.4" && key !== "0606/1.X") assert(used.has(key), key);
}
const direct = new Set(positions.map(p => p.reader));
const linked = new Set([...direct, ...positions.flatMap(p => p.related)]);
const bankRows = bank.map(t => ({...t, link: direct.has(t.url) ? "direct" : linked.has(t.url) ? "section" : "separate"}));
const m1 = ["9709.m1/1.1", "9709.m1/5.5"].map(key => {
  const entry = byPosition.get(key);
  const topic = entry && byUrl.get(entry.reader);
  assert(topic, key);
  return topic.short + topic.variants;
});
assert(m1[0] >= 17 && m1[1] >= 28, "Reconcile M1 practice with the January release");
const totals = {
  books: books.length, goals: goals.length, positions: positions.length, unique: sources.size,
  cards: sum([...sources.values()].map(s => s.cards)), packages: contentPackages.length,
  topics: bank.length, tasks: allTasks.size, short: sum(bank.map(t => t.short)),
  variants: sum(bank.map(t => t.variants)), exam: sum(bank.map(t => t.exam)),
};
console.log(totals);
for (const label of ["direct","section","separate","reader"]) {
  console.log(label, "objectives", goals.filter(g => g.route === label).length,
    "bank topics", bankRows.filter(t => t.link === label).length);
}
const output = ".local/arena-sow";
mkdirSync(output, {recursive:true});
const data = {totals, goals, positions, bank: bankRows};
writeFileSync(output + "/audit.json", JSON.stringify(data));
const template = read("scripts/qa/sow-report.html");
writeFileSync(output + "/index.html", template.replace("/* DATA */", () => JSON.stringify(data).replaceAll("<","\\u003c")));
