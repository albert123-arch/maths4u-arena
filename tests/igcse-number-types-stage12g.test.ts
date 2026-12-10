import assert from "node:assert/strict";
import { test } from "node:test";
import { contentPackage } from "../src/lib/content-package-content";
import { checkExact } from "../src/lib/exact-answer";
import { factorPairs, primeFactors, reciprocal, sharedFactors, sieveSteps, splitFactor } from "../src/lib/number-types-model";
import { studyLayout } from "../src/lib/authored-study";

const key = "0580-number-types";
const previous = contentPackage(key, "1.1.0");
const current = contentPackage(key, "1.2.0");

test("Types of number adds distinct task identities while keeping all 154 previous entries", () => {
  assert.equal(previous.questions.length, 154);
  assert.equal(current.questions.length, 248);
  assert.deepEqual(current.questions.slice(0, 154), previous.questions);
  assert.deepEqual(current.lessons, previous.lessons);
  const added = current.questions.slice(154);
  assert.equal(added.filter(q => q.fields[0]?.type === "choice").length, 25);
  assert.equal(added.filter(q => q.collection === "short" && q.fields[0]?.type !== "choice").length, 33);
  assert.equal(added.filter(q => q.collection === "exam").length, 36);
  assert.ok(added.every(q => !/-(?:00[1-9]|010|10[1-9]|11\d|120)$/.test(q.id)));
  assert.ok(added.some(q => q.parts[0].marking_criteria.some(c => c.description_html.includes("Depends on m1."))));
});

test("all five versioned lessons expose eight models and keep assessment IDs outside routine practice", () => {
  const labs: string[] = [];
  const papers = new Map<string, number[]>();
  for (const lesson of current.lessons) {
    const layout = studyLayout(lesson.id, current.version)!;
    const old = studyLayout(lesson.id, previous.version)!;
    assert.ok(layout.examples.length > old.examples.length);
    assert.ok(layout.study.sections.some(section => section.blocks.some(b => b.kind === "figure")));
    for (const section of layout.study.sections) for (const block of section.blocks) {
      if (block.kind === "numberTypesLab") labs.push(block.lab);
      if (block.kind === "paperTest") papers.set(block.id, block.questions.map(q => q.marks));
    }
  }
  assert.equal(new Set(labs).size, 8);
  assert.equal(papers.get("0580-types-diagnostic")?.length, 10);
  for (const name of ["A", "B"]) {
    const marks = papers.get("0580-types-test-" + name)!;
    assert.equal(marks.length, 10);
    assert.equal(marks.reduce((sum, n) => sum + n, 0), 30);
  }
  assert.equal(papers.get("0580-types-mixed")?.length, 33);
});

test("0580 opt-in answer formats distinguish exact form from equality", () => {
  const field = (suffix: string) => current.questions.find(q => q.id === "ig0580-new-types-v1-" + suffix)!.fields[0];
  assert.equal(checkExact(field("052"), "7² × 3 × 2"), true);
  assert.equal(checkExact(field("052"), "7 * 7 * 3 * 2"), false);
  assert.equal(checkExact(field("052"), "49 * 3 * 2"), false);
  assert.equal(checkExact(field("052"), "294"), false);
  assert.equal(checkExact(field("070"), "5/12"), true);
  assert.equal(checkExact(field("070"), "10/24"), false);
  assert.equal(checkExact(field("071"), "-4/7"), true);
  assert.equal(checkExact(field("129"), "37.0"), true);
  assert.equal(checkExact(field("129"), "37"), false);
  assert.equal(checkExact(field("129"), "37.00"), false);
  assert.equal(checkExact(field("130"), "25/64"), false);
  assert.equal(checkExact(field("130"), "0.390625"), true);
  assert.equal(checkExact(field("046"), "9 or 0"), true);
});

test("factor models handle ones, repeated square factors, invalid splits and signed reciprocals", () => {
  assert.deepEqual(factorPairs(1), [[1, 1]]);
  assert.deepEqual(factorPairs(36), [[1, 36], [2, 18], [3, 12], [4, 9], [6, 6]]);
  assert.deepEqual(primeFactors(49), [7, 7]);
  assert.equal(splitFactor(49, 2), null);
  assert.equal(splitFactor(49, 49), null);
  assert.deepEqual(splitFactor(49, 7), [7, 7]);
  assert.deepEqual(sharedFactors(1, 1), { hcf: 1, lcm: 1 });
  assert.deepEqual(sharedFactors(35, 36), { hcf: 1, lcm: 1260 });
  assert.deepEqual(reciprocal(-4, 9), [-9, 4]);
  assert.equal(reciprocal(0, 9), null);
  assert.ok(sieveSteps()[5].includes(49));
  assert.ok(!sieveSteps()[5].includes(97));
});
