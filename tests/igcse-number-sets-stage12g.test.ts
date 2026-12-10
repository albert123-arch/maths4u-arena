import assert from "node:assert/strict";
import { test } from "node:test";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { contentPackage } from "../src/lib/content-package-content";
import { checkExact } from "../src/lib/exact-answer";
import { studyLayout } from "../src/lib/authored-study";
import { expressions, fromThree, fromTwo, masks, membership, validCounts } from "../src/lib/venn-model";

const key = "0580-number-sets";
const previous = contentPackage(key, "1.0.0");
const current = contentPackage(key, "1.1.0");

test("Sets edition keeps every legacy task and registers statement and solution SVGs separately", async () => {
  assert.equal(previous.questions.length, 120);
  assert.deepEqual(current.questions.slice(0, 120), previous.questions);
  assert.deepEqual(current.lessons, previous.lessons);
  const added = current.questions.slice(120);
  assert.deepEqual([
    added.filter(q => q.fields[0]?.type === "choice").length,
    added.filter(q => q.collection === "short" && q.fields[0]?.type !== "choice").length,
    added.filter(q => q.collection === "exam").length,
  ], [24, 35, 30]);
  const files = await readPackageAssets(current);
  assert.equal(files.filter(({ asset }) => asset.role === "STATEMENT").length, 26);
  assert.equal(files.filter(({ asset }) => asset.role === "SOLUTION").length, 26);
});

test("set answers validate atomic regions, placement, and zero versus empty set", () => {
  const field = (suffix: string) => current.questions.find(q => q.id === "ig0580-new-sets-v1-" + suffix)!.fields[0];
  assert.ok(checkExact(field("035"), "{−1, −5, −3}"));
  assert.ok(!checkExact(field("035"), "{-1, -5, -3, -3}"));
  assert.ok(checkExact(field("051"), "A only"));
  assert.ok(!checkExact(field("051"), "A only, A only"));
  assert.ok(checkExact(field("069"), "All three, AC only, AB only"));
  assert.ok(checkExact(field("055"), "{7, 3, 5}; {9, 1}; {10, 8, 6, 2}; {4}"));
  assert.ok(!checkExact(field("055"), "{7, 3, 5}; {9, 1}; {10, 8, 6, 2}; {4, 1}"));
  assert.ok(checkExact(field("057"), "∅; {1,3,5,7}; {2,4,6,8}; {}"));
  assert.ok(!checkExact(field("057"), "0; {1,3,5,7}; {2,4,6,8}; {}"));
  assert.ok(checkExact(field("058"), "12; 14; 11; 8"));
  assert.ok(!checkExact(field("058"), "12; 11; 14; 8"));
});

test("sections and paper tests retain Core and Extended pathways", () => {
  const layout = current.lessons.flatMap(lesson => studyLayout(lesson.id, current.version)!.study.sections);
  const labs = new Set(layout.flatMap(section => section.blocks.filter(block => block.kind === "setsLab").map(block => block.lab)));
  assert.equal(labs.size, 6);
  for (const section of layout.filter(section => section.syllabusTier === "core")) {
    for (const block of section.blocks) if (block.kind === "setsLab") {
      assert.equal(block.sets, 2);
      assert.notEqual(block.lab, "subset");
    }
  }
  for (const [name, tier] of [["A", "core"], ["B", "extended"]]) {
    const section = layout.find(section => section.id === "0580-sets-test-" + name)!;
    assert.equal(section.syllabusTier, tier);
    const block = section.blocks.find(block => block.kind === "paperTest")!;
    assert.equal(block.gated, true);
    assert.equal(block.questions.length, 10);
    assert.equal(block.questions.reduce((sum, q) => sum + q.marks, 0), 30);
  }
});

test("Venn models correctly handle empty and impossible regions", () => {
  assert.deepEqual(fromTwo(10, 4, 6, 0), [0, 4, 6, 0]);
  assert.deepEqual(fromThree(75, 32, 31, 30, 12, 10, 9, 4), [9, 14, 14, 8, 15, 6, 5, 4]);
  assert.ok(!validCounts(fromTwo(10, 4, 5, 6)));
  assert.equal(membership(6, [[2, 4, 6], [3, 6], [1, 4]]), 3);
  assert.deepEqual(masks(3).filter(expressions[3][0].test), [3, 5, 7]);
});
