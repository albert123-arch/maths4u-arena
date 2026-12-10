import assert from "node:assert/strict";
import { test } from "node:test";
import { contentPackage } from "../src/lib/content-package-content";
import { checkExact } from "../src/lib/exact-answer";
import { cubeLayers, recallFacts, rootBounds } from "../src/lib/powers-roots-model";
import { studyLayout } from "../src/lib/authored-study";

const key = "0580-number-powers";
const previous = contentPackage(key, "1.0.1");
const current = contentPackage(key, "1.1.0");

test("Powers and roots retains every previous lesson and task with 84 new tasks", () => {
  assert.deepEqual(current.lessons, previous.lessons);
  assert.deepEqual(current.questions.slice(0, 120), previous.questions);
  const added = current.questions.slice(120);
  assert.deepEqual([
    added.filter(q => q.fields[0]?.type === "choice").length,
    added.filter(q => q.collection === "short" && q.fields[0]?.type !== "choice").length,
    added.filter(q => q.collection === "exam").length,
  ], [23, 36, 25]);
  assert.ok(added.every(q => {
    const sourceNumber = Number(q.id.slice(-3));
    return sourceNumber >= 11 && sourceNumber <= 100;
  }));
});

test("rounded answers preserve required precision independently of exact equality", () => {
  const field = (suffix: string) => current.questions.find(q => q.id === "ig0580-new-powers-v1-" + suffix)!.fields[0];
  assert.ok(checkExact(field("044"), "7.26"));
  assert.ok(!checkExact(field("044"), "7.260"));
  assert.ok(!checkExact(field("044"), "7.259"));
  assert.ok(checkExact(field("064"), "19300"));
  assert.ok(checkExact(field("064"), "1.93 × 10^4"));
  assert.ok(!checkExact(field("064"), "1.930e4"));
  assert.ok(checkExact(field("039"), "18/20"));
});

test("signed roots, cube layers and all required forward and inverse recall facts", () => {
  assert.deepEqual(rootBounds(-64, 3), { lo: -4, hi: -4 });
  assert.deepEqual(rootBounds(-65, 3), { lo: -5, hi: -4 });
  assert.equal(rootBounds(-65, 4), null);
  assert.deepEqual(rootBounds(0, 4), { lo: 0, hi: 0 });
  assert.deepEqual(cubeLayers(4, 0), { layer: 16, remaining: 64 });
  assert.deepEqual(cubeLayers(4, 4), { layer: 16, remaining: 0 });
  assert.equal(new Set(recallFacts.map(card => card.tex)).size, 42);
});

test("seven distinct models and separate assessment banks belong to the new edition", () => {
  const sections = current.lessons.flatMap(lesson => studyLayout(lesson.id, current.version)!.study.sections);
  const blocks = sections.flatMap(section => section.blocks);
  const models = blocks.filter(b => b.kind === "powersRootsLab");
  assert.equal(new Set(models.map(model => model.lab)).size, 7);
  assert.equal(models.find(model => model.lab === "method-challenge")?.methods?.length, 10);
  assert.ok(blocks.some(b => b.kind === "text" && /<table>/.test(b.html)));
  const papers = blocks.filter(b => b.kind === "paperTest");
  for (const name of ["A", "B"]) {
    const paper = papers.find(b => b.id === "0580-powers-test-" + name)!;
    assert.equal(paper.gated, true);
    assert.equal(paper.questions.length, 10);
    assert.equal(paper.questions.reduce((sum, q) => sum + q.marks, 0), 30);
  }
});
