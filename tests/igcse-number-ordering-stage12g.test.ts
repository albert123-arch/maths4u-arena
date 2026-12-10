import assert from "node:assert/strict";
import { test } from "node:test";
import { studyLayout } from "../src/lib/authored-study";
import { contentPackage, packageQuestions } from "../src/lib/content-package-content";
import { checkExact } from "../src/lib/exact-answer";
import { compareRationalValues } from "../src/lib/igcse-answer-format";
import { integerInterval, ordered, relation } from "../src/lib/ordering-model";
import { gradeSquare } from "../src/lib/square-content";

const key = "0580-number-ordering";
const previous = contentPackage(key, "1.0.0");
const current = contentPackage(key, "1.1.0");
const field = (id: string) => current.questions.find(q => q.id === "ig0580-new-order-v1-" + id)!.fields[0];

test("Ordering retains three topics and 90 tasks, with 72 distinct additions in the Core-accessible bank", () => {
  assert.deepEqual(current.lessons, previous.lessons);
  assert.deepEqual(current.questions.slice(0, 90), previous.questions);
  const added = current.questions.slice(90);
  assert.deepEqual([
    added.filter(q => q.fields[0]?.type === "choice").length,
    added.filter(q => q.collection === "short" && q.fields[0]?.type !== "choice").length,
    added.filter(q => q.collection === "exam").length,
  ], [23, 28, 21]);
  assert.ok(added.every(q => q.verification.includes("Core and Extended")));
});

test("comparison symbols, ordered mixed forms, and multiplicity are exact", () => {
  assert.ok(checkExact(field("035"), ">"));
  assert.ok(!checkExact(field("035"), ">="));
  assert.ok(checkExact(field("054"), "1.401, 7/5, 1 2/5, 139%"));
  assert.ok(!checkExact(field("054"), "1.401, 1 2/5, 139%"));
  assert.ok(!checkExact(field("054"), "1.401, 139%, 7/5, 1 2/5"));
  assert.ok(checkExact(field("055"), "-70%; -2/3; -0.660; -13/20"));
  assert.ok(!checkExact(field("055"), "-70%; -0.667; -0.660; -13/20"));
  assert.ok(checkExact(field("057"), "64%, 19/30, 5/8, 62.5%"));
  const question = packageQuestions("igcse-0580-ordering-mixed-forms", current.version)!.find(q => q.id.endsWith("-054"))!;
  assert.ok(gradeSquare(question, { answer: "1.401, 7/5, 1 2/5, 139%" }).correct);
  assert.equal(gradeSquare(question, { answer: "1.401" }).fields.answer.correct, false);
});

test("exact comparator supports signed mixed forms, recurring values and invalid inputs", () => {
  assert.equal(relation("-1 2/5", "-139%"), "<");
  assert.equal(relation("0.6(1)", "11/18"), "=");
  assert.equal(relation("0.12(3)", "0.123"), ">");
  assert.equal(compareRationalValues("0.(09)", "1/11"), 0);
  assert.equal(compareRationalValues("0.30", "30%"), 0);
  assert.equal(compareRationalValues("2/0", "1"), undefined);
  assert.equal(compareRationalValues("1 7/5", "1"), undefined);
  assert.ok(ordered(["0.51", "51%", "0.505", "1/2"], true));
  assert.deepEqual(integerInterval(-3, 2, true, false), [-3, -2, -1, 0, 1]);
  assert.deepEqual(integerInterval(2, 3, false, false), []);
});

test("models and separate assessments keep the Extended recurring work optional", () => {
  const sections = current.lessons.flatMap(lesson => studyLayout(lesson.id, current.version)!.study.sections);
  const blocks = sections.flatMap(section => section.blocks);
  assert.equal(new Set(blocks.flatMap(block => block.kind === "orderingLab" ? [block.lab] : [])).size, 6);
  const extended = sections.find(section => section.id === "0580-ordering-extended-practice")!;
  assert.equal(extended.syllabusTier, "extended");
  assert.equal(extended.blocks.find(block => block.kind === "paperTest")?.questions.length, 6);
  for (const name of ["A", "B"]) {
    const paper = blocks.find(block => block.kind === "paperTest" && block.id === "0580-ordering-test-" + name);
    assert.ok(paper?.kind === "paperTest" && paper.gated);
    assert.equal(paper.questions.length, 10);
    assert.equal(paper.questions.reduce((sum, q) => sum + q.marks, 0), 30);
    assert.ok(paper.questions.every(q => !q.solution));
  }
});
