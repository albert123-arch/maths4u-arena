import assert from "node:assert/strict";
import { test } from "node:test";
import { studyLayout } from "../src/lib/authored-study";
import { contentPackage, packageQuestions } from "../src/lib/content-package-content";
import { checkExact } from "../src/lib/exact-answer";
import { rationalText } from "../src/lib/four-operations-model";
import { combineIndices, commonBaseIndex, integerPower, perfectRootPower } from "../src/lib/indices-i-model";
import { gradeSquare } from "../src/lib/square-content";

const key = "0580-number-indices";
const previous = contentPackage(key, "1.0.0");
const current = contentPackage(key, "1.1.0");
const question = (suffix: string) => current.questions.find(q => q.id === "ig0580-new-ind1-v1-" + suffix)!;

test("Indices I maps 85 distinct records while preserving the four lessons and 120 previous tasks", () => {
  assert.deepEqual(current.lessons, previous.lessons);
  assert.deepEqual(current.questions.slice(0, 120), previous.questions);
  const added = current.questions.slice(120);
  assert.deepEqual([
    added.filter(q => q.fields[0]?.type === "choice").length,
    added.filter(q => q.collection === "short" && q.fields[0]?.type === "number").length,
    added.filter(q => q.collection === "exam").length,
  ], [24, 35, 26]);
  assert.ok(added.every(q => (q.lesson === "fractional-extended") === q.verification.includes("Extended only")));
  assert.equal(question("063").collection, "exam");
  assert.equal(question("063").fields.length, 0);
  assert.deepEqual(question("077").parts.map(part => part.label), ["a", "b"]);
  assert.ok(question("077").parts[1].marking_criteria.some(c => /depends on previous M1/.test(c.description_html)));
});

test("power values use exact rational equality and required fractions stay reduced", () => {
  assert.ok(checkExact(question("053").fields[0], "1/36"));
  assert.ok(!checkExact(question("053").fields[0], "2/72"));
  assert.ok(!checkExact(question("053").fields[0], "0.0278"));
  assert.ok(checkExact(question("054").fields[0], "-1/64"));
  assert.ok(!checkExact(question("054").fields[0], "1/64"));
  assert.ok(checkExact(question("056").fields[0], "125.0"));
  const field = packageQuestions("igcse-0580-indices-zero-negative", current.version)!.find(q => q.id === question("056").id)!;
  assert.ok(gradeSquare(field, { answer: "250/2" }).correct);
  assert.ok(!gradeSquare(field, { answer: "124.9999" }).correct);
});

test("interactive power rules preserve signs, root order and zero restrictions", () => {
  assert.equal(rationalText(integerPower("-3/5", -3)), "-125/27");
  assert.equal(rationalText(integerPower("0", 7)), "0");
  assert.equal(integerPower("0", 0), undefined);
  assert.equal(integerPower("0", -2), undefined);
  assert.equal(rationalText(integerPower("-4", 0)), "1");
  assert.equal(combineIndices(3, 6, "÷"), -3);
  assert.equal(combineIndices(2, 4, "power"), 8);
  assert.equal(commonBaseIndex(5, 2, 3, 3, "÷"), 1);
  assert.equal(rationalText(perfectRootPower(3, -2, 3).value), "1/9");
  assert.equal(rationalText(perfectRootPower(3, -2, 3).base), "27");
  assert.equal(perfectRootPower(0, -2, 3).value, undefined);
});

test("eight models, exact lesson formulas and separate 40 minute paper tests", () => {
  const layouts = current.lessons.map(l => studyLayout(l.id, current.version)!);
  assert.ok(layouts.every(layout => !JSON.stringify(layout).includes("katex-error")));
  const sections = layouts.flatMap(layout => layout.study.sections);
  const blocks = sections.flatMap(section => section.blocks);
  const models = blocks.filter(block => block.kind === "indicesLab");
  assert.equal(new Set(models.map(model => model.lab)).size, 8);
  const core = sections.filter(s => s.syllabusTier === "core").flatMap(s => s.blocks);
  assert.ok(core.every(block => block.kind !== "indicesLab" || block.lab !== "fractional"
    && (block.methodCases ?? []).every(scenario => scenario[3] === "Core")));
  for (const [name, tier] of [["A", "core"], ["B", "extended"]]) {
    const section = sections.find(s => s.id === "0580-indices-test-" + name)!;
    assert.equal(section.minutes, 40);
    assert.equal(section.syllabusTier, tier);
    const paper = section.blocks.find(b => b.kind === "paperTest")!;
    assert.equal(paper.questions.length, 10);
    assert.equal(paper.questions.reduce((sum, q) => sum + q.marks, 0), 30);
    assert.ok(paper.questions.every(q => !q.solution));
  }
});
