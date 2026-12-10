import assert from "node:assert/strict";
import { test } from "node:test";
import { studyLayout, studyPaperSolutions } from "../src/lib/authored-study";
import { contentPackage, packageQuestions } from "../src/lib/content-package-content";
import { checkExact } from "../src/lib/exact-answer";
import { terminatingDecimal } from "../src/lib/equivalent-forms-model";
import { calculateRational, commonDenominator, fractionGroups, rationalText } from "../src/lib/four-operations-model";
import { gradeSquare } from "../src/lib/square-content";

const key = "0580-number-four-operations";
const before = contentPackage(key, "1.0.2");
const current = contentPackage(key, "1.1.0");
const row = (suffix: string) => current.questions.find(q => q.id === "ig0580-new-ops-v1-" + suffix)!;

test("the edition preserves all six lessons and 180 tasks and adds 103 distinct records", () => {
  assert.deepEqual(current.lessons, before.lessons);
  assert.deepEqual(current.questions.slice(0, 180), before.questions);
  const added = current.questions.slice(180);
  assert.deepEqual([
    added.filter(q => q.fields[0]?.type === "choice").length,
    added.filter(q => q.collection === "short" && q.fields[0]?.type === "number").length,
    added.filter(q => q.collection === "exam").length,
  ], [30, 43, 30]);
  assert.deepEqual(row("091").parts.map(part => part.label), ["a", "b", "c"]);
  assert.ok(row("091").parts[0].marking_criteria[1].description_html.includes("Depends on a-m1."));
  assert.equal(row("091").fields.length, 0);
});

test("exact forms reject approximations, unsimplified fractions and a zero divisor", () => {
  assert.ok(checkExact(row("043").fields[0], "9.000"));
  assert.ok(checkExact(row("043").fields[0], "27/3"));
  assert.ok(!checkExact(row("043").fields[0], "9/0"));
  assert.ok(checkExact(row("067").fields[0], "11/14"));
  assert.ok(!checkExact(row("067").fields[0], "22/28"));
  assert.ok(checkExact(row("072").fields[0], "6 5/24"));
  assert.ok(!checkExact(row("072").fields[0], "149/24"));
  assert.ok(checkExact(row("059").fields[0], "3.85500"));
  assert.ok(!checkExact(row("059").fields[0], "771/200"));
  const homework = packageQuestions("igcse-0580-operations-signed", current.version)!.find(q => q.id === row("043").id)!;
  assert.ok(gradeSquare(homework, { answer: "9/1" }).correct);
  assert.ok(!gradeSquare(homework, { answer: "8.999" }).correct);
});

test("pure arithmetic preserves signs, zero restrictions, and division remainders", () => {
  assert.equal(rationalText(calculateRational("-1 2/9", "5/6", "+")), "-7/18");
  assert.equal(rationalText(calculateRational("-2", "-4", "÷")), "1/2");
  assert.equal(rationalText(calculateRational("0", "-4", "÷")), "0");
  assert.equal(calculateRational("4", "0", "÷"), undefined);
  assert.equal(commonDenominator(12, 18), 36);
  assert.equal(terminatingDecimal(BigInt(-3), BigInt(8)), "-0.375");
  const groups = fractionGroups(7, 4, 2, 3);
  assert.equal(groups.whole, BigInt(2));
  assert.equal(rationalText(groups.quotient), "21/8");
  assert.equal(rationalText(groups.remainder), "5/12");
});

test("eight source models and both paper modes remain distinct", () => {
  const layouts = current.lessons.map(l => studyLayout(l.id, current.version)!);
  assert.ok(layouts.every(layout => !JSON.stringify(layout).includes("katex-error")));
  const sections = layouts.flatMap(layout => layout.study.sections);
  const blocks = sections.flatMap(s => s.blocks);
  const models = blocks.filter(b => b.kind === "operationsLab");
  assert.equal(new Set(models.map(b => b.lab)).size, 8);
  assert.equal(models.find(b => b.lab === "orderlab")?.orders?.length, 4);
  assert.equal(models.find(b => b.lab === "methodlab")?.methods?.length, 10);
  const papers = blocks.filter(b => b.kind === "paperTest");
  assert.equal(papers.find(b => b.id === "0580-operations-diagnostic")?.questions.length, 12);
  for (const name of ["A", "B"]) {
    const id = "0580-operations-test-" + name;
    const paper = papers.find(b => b.id === id)!;
    assert.equal(paper.questions.length, 10);
    assert.equal(paper.questions.reduce((sum, q) => sum + q.marks, 0), 30);
    assert.ok(paper.questions.every(q => !q.solution));
    assert.equal(Object.keys(studyPaperSolutions("igcse-0580-operations-operation-order", id, current.version)!).length, 10);
  }
});
