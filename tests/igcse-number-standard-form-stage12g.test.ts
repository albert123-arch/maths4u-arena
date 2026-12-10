import assert from "node:assert/strict";
import { test } from "node:test";
import { studyLayout, studyRevision } from "../src/lib/authored-study";
import { contentPackage, packageQuestions, packageTopic } from "../src/lib/content-package-content";
import { checkExact } from "../src/lib/exact-answer";
import { gradeSquare, squarePublicLesson, squarePublicQuestion } from "../src/lib/square-content";
import { normalizeDecimal, scaleDecimal, standardFormOperation } from "../src/lib/standard-form-model";

const key = "0580-number-standard-form";
const previous = contentPackage(key, "1.0.0");
const current = contentPackage(key, "1.1.0");
const question = (suffix: string) => current.questions.find(q => q.id === "ig0580-new-sf-v1-" + suffix)!;

test("four existing lessons and 120 tasks remain intact across the standard form edition", () => {
  assert.deepEqual(current.lessons, previous.lessons);
  assert.deepEqual(current.questions.slice(0, 120), previous.questions);
  const added = current.questions.slice(120);
  assert.deepEqual([
    added.filter(q => q.fields[0]?.type === "choice").length,
    added.filter(q => q.fields[0]?.type === "number").length,
    added.filter(q => q.collection === "exam").length,
  ], [24, 41, 25]);
  for (const row of added) {
    assert.ok(row.paper_numbers?.length);
    assert.equal(new Set(row.paper_numbers).size, row.paper_numbers!.length);
    const topic = packageTopic(current.lessons.find(l => l.key === row.lesson)!.id, current.version)!;
    const visible = squarePublicQuestion(topic, row.id);
    assert.ok(visible && !JSON.stringify(visible).includes("katex-error"), row.id);
  }
  assert.deepEqual(question("074").paper_numbers, [2, 4]);
  assert.deepEqual(question("098").paper_numbers, [3, 4]);
  assert.equal(question("058").fields.length, 0);
});

test("standard form grading requires a normalized coefficient and an integer exponent", () => {
  const field = question("039").fields[0];
  for (const input of ["4.06e-5", "4.060 × 10^-5", "4.06 x 10⁻⁵", "4.06\\times10^{-5}"]) {
    assert.ok(checkExact(field, input), input);
  }
  for (const input of ["0.0000406", "40.6e-6", "0.406e-4", "4.06e5", "4.06e-5.0", "4.06 × 10^(-5)"]) {
    assert.ok(!checkExact(field, input), input);
  }
  assert.ok(checkExact(question("042").fields[0], "3.45e0"));
  const source = packageQuestions("igcse-0580-standard-form-large-numbers", current.version)!.find(q => q.id === question("043").id)!;
  for (const input of ["701300", "701 300", "701,300.00"]) assert.ok(gradeSquare(source, { answer: input }).correct, input);
  for (const input of ["7.013e5", "70,1300", "701301", "701 300/1"]) assert.ok(!gradeSquare(source, { answer: input }).correct, input);
});

test("standard form models use exact scaling, normalization and cancellation", () => {
  assert.equal(scaleDecimal("1.005", -8), "0.00000001005");
  assert.deepEqual(normalizeDecimal("0.00000001005"), ["1.005", -8]);
  assert.deepEqual(normalizeDecimal("1000000000000"), ["1", 12]);
  assert.equal(normalizeDecimal("0"), undefined);
  assert.deepEqual(standardFormOperation(["9.8", -6], ["4", 3], "×")?.standard, ["3.92", -2]);
  assert.deepEqual(standardFormOperation(["2.4", 8], ["8", -3], "÷")?.standard, ["3", 10]);
  assert.equal(standardFormOperation(["1.01", -3], ["1.01", -3], "−")?.ordinary, "0");
  assert.equal(standardFormOperation(["1", -4], ["1", -3], "−")?.ordinary, "-0.0009");
  assert.deepEqual(standardFormOperation(["1.01", -3], ["9.97", -4], "−")?.standard, ["1.3", -5]);
});

test("paper setting filters regular tasks, roots, assessments and mixed practice", () => {
  const topic = (suffix: string) => packageTopic("igcse-0580-standard-form-" + suffix, current.version)!;
  const visible = new Map(current.questions.map(q => [q.id, q.id]));
  for (const paperNumber of [1, 2, 3, 4]) {
    for (const lesson of current.lessons) {
      const dto = squarePublicLesson(topic(lesson.key), visible, { paper: paperNumber });
      const expected = current.questions.filter(q => q.lesson === lesson.key &&
        (q.paper_numbers ? q.paper_numbers.includes(paperNumber) : paperNumber > 1 || lesson.key.endsWith("-numbers")));
      assert.deepEqual(dto.questions.map(q => q.uid), expected.map(q => q.id), lesson.id + " Paper " + paperNumber);
      assert.ok(dto.study?.sections.every(s => !s.paperNumbers || s.paperNumbers.includes(paperNumber)));
      for (const b of dto.study!.sections.flatMap(s => s.blocks)) {
        if (b.kind === "paperTest") assert.ok(b.questions.every(q => !q.paperNumbers || q.paperNumbers.includes(paperNumber)));
      }
    }
  }
  const layouts = current.lessons.map(l => studyLayout(l.id, current.version)!);
  const sections = layouts.flatMap(l => l.study.sections);
  assert.equal(new Set(sections.flatMap(s => s.blocks).flatMap(b => b.kind === "standardFormLab" ? [b.lab] : [])).size, 9);
  assert.ok(current.lessons.every(l => !JSON.stringify(studyRevision(l.id, current.version)).includes("katex-error")));
  assert.ok(layouts.every(l => !JSON.stringify(l).includes("katex-error")));
  for (const [name, number] of [["A", 3], ["B", 2]]) {
    const section = sections.find(s => s.id === "0580-standard-test-" + name)!;
    assert.deepEqual(section.paperNumbers, [number]);
    assert.equal(section.minutes, 40);
    const paper = section.blocks.find(b => b.kind === "paperTest")!;
    assert.ok(paper.gated && paper.questions.every(q => !q.solution));
    assert.equal(paper.questions.reduce((sum, q) => sum + q.marks, 0), 30);
  }
});
