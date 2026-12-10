import assert from "node:assert/strict";
import { test } from "node:test";
import { contentPackage } from "../src/lib/content-package-content";
import { checkExact } from "../src/lib/exact-answer";
import { recurringFraction } from "../src/lib/igcse-answer-format";
import { decimalFraction, divisionStep, terminatingDecimal } from "../src/lib/equivalent-forms-model";
import { studyLayout, studyPaperSolutions } from "../src/lib/authored-study";

const key = "0580-number-equivalent-forms";
const current = contentPackage(key, "1.1.0");
const previous = contentPackage(key, "1.0.0");
const question = (suffix: string) => current.questions.find(q => q.id === "ig0580-new-fdp-v1-" + suffix)!;
const response = (suffix: string, value: string) => checkExact(question(suffix).fields[0], value);

test("four routes and 120 existing tasks are retained, with recurring practice on its Extended route", () => {
  assert.deepEqual(current.lessons, previous.lessons);
  assert.deepEqual(current.questions.slice(0, 120), previous.questions);
  const added = current.questions.slice(120);
  assert.deepEqual([
    added.filter(q => q.fields[0]?.type === "choice").length,
    added.filter(q => q.collection === "short" && q.fields[0]?.type !== "choice").length,
    added.filter(q => q.collection === "exam").length,
  ], [24, 36, 25]);
  assert.ok(added.filter(q => q.lesson === "repeat").every(q => q.title.endsWith(" · Extended")));
  assert.ok(added.filter(q => q.lesson !== "repeat").every(q => !q.title.endsWith(" · Extended")));
});

test("form checking distinguishes mixed, improper, reduced, percentage and decimal answers", () => {
  assert.ok(response("035", "2/3"));
  assert.ok(!response("035", "4/6"));
  assert.ok(response("045", "5 2/9"));
  assert.ok(!response("045", "47/9"));
  assert.ok(!response("045", "5 4/18"));
  assert.ok(response("048", "59/8"));
  assert.ok(!response("048", "118/16"));
  assert.ok(response("059", "0.65%"));
  assert.ok(!response("059", "0.0065"));
  assert.ok(response("056", "0.43750"));
  assert.ok(!response("056", "7/16"));
});

test("recurring decimal checking preserves the period and treats equivalent repeats exactly", () => {
  assert.ok(response("075", "0.(45)"));
  assert.ok(response("075", "0.4(54)"));
  assert.ok(response("075", "0.\\overline{4545}"));
  assert.ok(response("075", "0.\\dot{4}\\dot{5}"));
  assert.ok(!response("075", "0.454545"));
  assert.deepEqual(recurringFraction("0.(09)"), { numerator: BigInt(1), denominator: BigInt(11) });
  assert.deepEqual(decimalFraction("0.35%"), { n: BigInt(7), d: BigInt(2000) });
  assert.equal(terminatingDecimal(BigInt(3), BigInt(625)), "0.0048");
  assert.deepEqual(divisionStep(4, 15), { digit: 2, remainder: 10 });
});

test("eight interactive models and two paper tests are isolated by tier", () => {
  const sections = current.lessons.flatMap(l => studyLayout(l.id, current.version)!.study.sections);
  const modelIds = sections.flatMap(s => s.blocks.flatMap(b => b.kind === "equivalentFormsLab" ? [b.lab] : []));
  assert.equal(new Set(modelIds).size, 8);
  assert.ok(sections.filter(s => s.syllabusTier === "core").every(s => s.blocks.every(b =>
    b.kind !== "equivalentFormsLab" || !["rec", "ld"].includes(b.lab))));
  for (const [name, tier] of [["A", "core"], ["B", "extended"]]) {
    const section = sections.find(s => s.id === "0580-fdp-test-" + name)!;
    assert.equal(section.syllabusTier, tier);
    const paper = section.blocks.find(b => b.kind === "paperTest")!;
    assert.equal(paper.gated, true);
    assert.equal(paper.questions.length, 10);
    assert.equal(paper.questions.reduce((n, q) => n + q.marks, 0), 30);
    assert.ok(paper.questions.every(q => !q.solution && !q.marking));
    const lesson = current.lessons.find(l => l.key === (tier === "core" ? "percent" : "repeat"))!;
    const solutions = studyPaperSolutions(lesson.id, paper.id, current.version)!;
    assert.equal(Object.keys(solutions).length, 10);
    assert.ok(Object.values(solutions).every(q => q.solution && q.marking));
    assert.equal(studyPaperSolutions(lesson.id, paper.id, previous.version), undefined);
  }
});
