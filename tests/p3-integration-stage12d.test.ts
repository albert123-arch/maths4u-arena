import assert from "node:assert/strict";
import { test } from "node:test";
import { gradeStudyCheck, studyLayout } from "../src/lib/authored-study";
import { renderContent } from "../src/lib/content";
import { bankRevision } from "../src/lib/content-package-content";
import { integrationLabs } from "../src/lib/p3-integration-model";
import { gradeSquare, questionsForTopic } from "../src/lib/square-content";

const edition = bankRevision("9709-p3-integration", "1.1.0")!;

for (const lesson of edition.current.lessons) {
  test(`${lesson.key} keeps its old study and adds an independent check`, () => {
    const before = studyLayout(lesson.id, "1.0.0")!;
    const after = studyLayout(lesson.id, "1.1.0")!;
    assert.deepEqual(after.examples.slice(0, -1), before.examples);
    assert.deepEqual(after.study.sections.slice(0, -1), before.study.sections);
    const section = after.study.sections.at(-1)!;
    assert.equal(section.blocks.filter(b => b.kind === "integrationLab").length, 1);
    const check = section.blocks.find(b => b.kind === "check")!;
    const answers = edition.current.questions.find(q => q.title === check.title && q.lesson === lesson.key)!.fields;
    const input = Object.fromEntries(answers.map(field => [field.key, String(field.expected)]));
    assert.equal(gradeStudyCheck(lesson.id, check.id, input, "1.1.0")?.status, "correct");
    assert.notEqual(gradeStudyCheck(lesson.id, check.id, {}, "1.1.0")?.status, "correct");
  });
}

test("the 35 source tasks keep 55 prior tasks and check exact answers through Arena", () => {
  assert.deepEqual(edition.current.questions.slice(0, 55), edition.previous.questions);
  assert.deepEqual(edition.current.lessons, edition.previous.lessons);
  assert.equal(edition.changed.size, 35);
  for (const lesson of edition.current.lessons) {
    for (const question of questionsForTopic(lesson.id, "1.1.0").filter(q => edition.changed.has(q.id))) {
      assert.match(question.id, /^m4u_p3_int_v1_/);
      assert(![question.prompt_html, question.solution_html, question.answer_html].some(html => renderContent(html).includes("katex-error")));
      if (!question.fields.length) continue;
      const input = Object.fromEntries(question.fields.map(field => [field.key, String(field.expected)]));
      assert(gradeSquare(question, input).correct, question.id);
      delete input[question.fields[0].key];
      assert(!gradeSquare(question, input).correct, question.id);
    }
  }
});

test("the integration models cover equal intervals, reversed limits and arbitrary constants", () => {
  assert.deepEqual(integrationLabs.standard.calculate(-2).readings, [["Value at x = 0", -2], ["Gradient at x = 1", 2]]);
  assert.equal(integrationLabs.trig_log.calculate(0).readings[1][1], 0);
  assert(Math.abs(Number(integrationLabs.trig_log.calculate(6).readings[1][1]) - Math.PI / 4) < 1e-12);
  assert.equal(integrationLabs.partial_fractions.calculate(0).readings[0][1], 0);
  assert.deepEqual(integrationLabs.substitution.calculate(1).readings, [["Transformed lower limit", 9],
    ["Transformed upper limit", 9], ["Definite integral", 0]]);
  assert.equal(integrationLabs.substitution.calculate(3).readings[2][1], 52 / 3);
  assert.equal(integrationLabs.parts.calculate(2).readings[2][1], Math.E + 1);
});

test("definite answers preserve exact log equivalence and requested three-figure rounding", () => {
  const partial = questionsForTopic("orig_9709_p3_int_partial_fractions", "1.1.0")
    .find(item => item.id === "m4u_p3_int_v1_086")!;
  const standard = questionsForTopic("orig_9709_p3_int_standard", "1.1.0")
    .find(item => item.id === "m4u_p3_int_v1_058")!;
  assert(gradeSquare(partial, { value: "ln(98304)-ln(60025)" }).correct);
  assert(!gradeSquare(partial, { value: "0.493" }).correct);
  assert(gradeSquare(standard, { value: "5.87" }).correct);
  assert(gradeSquare(standard, { value: "5.871" }).correct);
  assert(!gradeSquare(standard, { value: "5.876" }).correct);
});
