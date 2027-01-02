import assert from "node:assert/strict";
import test from "node:test";
import { courseDirection, scopeDiscovery, type DiscoveryItem } from "../src/lib/discovery-model";
import { findTopics } from "../src/lib/topic-finder";
import { books, findLessons } from "../src/lib/interactive-lessons";

function item(href: string, title: string): DiscoveryItem {
  const courseSlug = href.split("/")[2];
  return { href, title, ru: title, courseSlug, course: courseSlug, courseRu: courseSlug,
    chapter: "", chapterRu: "", kind: href.includes("/topics/") ? "topic" : "course", direction: courseDirection(courseSlug) };
}
function reader(query: string) {
  const lesson = findLessons(query)[0].lessons[0];
  return item(lesson.practice.split("#")[0], lesson.name);
}

const lower = reader("Year 7 symmetry"), vectors = reader("FP1 6.1"), modulus = reader("P2 1.1");
const items = [lower, vectors, modulus];

test("the same topic opens its public reader, interactive lesson and practice from either search", () => {
  for (const query of ["Year 7 symmetry", "practice Grade 7 symmetry", "Y7 ch 8", "Stage 7 8.1"]) {
    const [found] = findTopics(items, query);
    assert.equal(found.href, lower.href);
    assert.equal(found.start, "/lessons/0862/stage-7/identifying-the-symmetry-of-2d-shapes#show/60");
    assert.equal(found.practice, lower.href + "#practice");
  }
  const [found] = findTopics(items, "9231 FP1 6.1");
  assert.equal(found.section, "6.1");
  assert.equal(found.start, "/lessons/9231/fp1/vector-fundamentals#show/60");
  assert.equal(found.practice, vectors.href + "#practice");
  assert.deepEqual(findTopics(items, "9231 FP1 6.10"), []);
});

test("use the actual quick practice selection and keep decimals distinct from chapter numbers", () => {
  const prime = { ...reader("0580 prime numbers"), quickPractice: "/practice?chapter=number-types&topic=prime-products" };
  const data = [prime, reader("0.01"), item("/courses/other/topics/0-01", "Other")];
  const [found] = findTopics(data, "0580 prime numbers");
  assert.equal(found.practice, prime.quickPractice);
  assert.equal(found.start, "/lessons/0580/prime-numbers#show/60");
  assert.deepEqual(findTopics(data, "0.01").map(row => row.href), [data[1].href]);
});

test("shared P2 and P3 lessons are unique and an explicit P2 choice is retained", () => {
  const rows = findTopics(items, "9709 modulus").filter(r => r.href === modulus.href);
  assert.equal(rows.filter(r => r.title === modulus.title).length, 1);
  const [chosen] = findTopics(items, "9709 P2 1.1");
  assert.match(chosen.start!, /\?book=9709\.p2#show\/60$/);
  assert.equal(chosen.href, modulus.href);
  assert.equal(chosen.practice, modulus.href + "#practice");
});

test("temporary course scopes never add missing readers or expose standalone books", () => {
  const data = { items, courses: [], unavailable: false };
  const mine = scopeDiscovery(data, [lower.courseSlug], false);
  assert.deepEqual(mine.items, [lower]);
  assert.deepEqual(scopeDiscovery(data, [], false).items, []);
  assert.deepEqual(findTopics(mine.items, "FP1 6.1", true), []);
  assert.deepEqual(findTopics(mine.items, "S2", true), []);
  assert.deepEqual(findTopics(mine.items, "FP1 6.1"), []);
  const global = scopeDiscovery(data, [lower.courseSlug], true);
  assert.equal(findTopics(global.items, "FP1 6.1")[0].href, vectors.href);
  assert.match(findTopics(global.items, "S2")[0].practice!, /^\/lessons\/9709\/s2\/.+\/read#practice$/);
  assert.deepEqual(findTopics(items, "  ...  "), []);
});

test("course shortcuts stay in syllabus order and unmatched readers do not invent actions", () => {
  const courses = ["s1", "p3", "m1", "p1"].map(p => item("/courses/maths4u-9709-" + p, p));
  const results = findTopics([...courses, ...items], "9709");
  assert.deepEqual(results.slice(0, 4).map(r => r.title.slice(-2)), ["p1", "p3", "m1", "s1"]);
  const standalone = item("/courses/olympiad/topics/proof", "Pigeonhole principle");
  const [result] = findTopics([standalone], "pigeonhole");
  assert.equal(result.href, standalone.href);
  assert.equal(result.start, undefined);
  assert.equal(result.practice, undefined);
});

test("every book reference keeps its own entry point and an associated practice route", () => {
  const readers = new Map<string, DiscoveryItem>();
  for (const book of books) for (const chapter of book.chapters) for (const lesson of chapter.lessons) {
    const href = lesson.practice.split("#")[0];
    if (href.startsWith("/courses/")) readers.set(href, item(href, lesson.name));
  }
  const catalogue = [...readers.values()];
  for (const book of books) {
    const group = book.code === "0862" ? book.title : [book.code, book.store.includes(".") ? book.label : ""].join(" ").trim();
    const results = findTopics(catalogue, group);
    assert.equal(new Set(results.map(row => row.href + "|" + row.start)).size, results.length, group);
    for (const chapter of book.chapters) for (const lesson of chapter.lessons) {
      const query = group + " " + lesson.section;
      const row = findTopics(catalogue, query).find(r => r.start === lesson.start);
      assert.equal(row?.practice, lesson.practice, query);
      assert.equal(row?.href, lesson.practice.split("#")[0], query);
    }
  }
});
