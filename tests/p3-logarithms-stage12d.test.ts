import assert from "node:assert/strict";
import { test } from "node:test";
import { gradeStudyCheck, studyLayout } from "../src/lib/authored-study";
import { renderContent } from "../src/lib/content";
import { bankRevision } from "../src/lib/content-package-content";
import { logarithmLabs } from "../src/lib/p3-logarithm-model";
import { gradeSquare, questionsForTopic } from "../src/lib/square-content";

const edition = bankRevision("9709-p3-logarithms", "1.1.0")!;

for (const lesson of edition.current.lessons) {
  test(`${lesson.key} keeps its old study and adds an independent check`, () => {
    const before = studyLayout(lesson.id, "1.0.0")!;
    const after = studyLayout(lesson.id, "1.1.0")!;
    assert.deepEqual(after.examples.slice(0, -1), before.examples);
    assert.deepEqual(after.study.sections.slice(0, -1), before.study.sections);
    const section = after.study.sections.at(-1)!;
    assert.equal(section.blocks.filter(b => b.kind === "logarithmLab").length, 1);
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
      assert.match(question.id, /^m4u_p3_logexp_v1_/);
      assert(![question.prompt_html, question.solution_html, question.answer_html].some(html => renderContent(html).includes("katex-error")));
      if (!question.fields.length) continue;
      const input = Object.fromEntries(question.fields.map(field => [field.key, String(field.expected)]));
      assert(gradeSquare(question, input).correct, question.id);
      delete input[question.fields[0].key];
      assert(!gradeSquare(question, input).correct, question.id);
    }
  }
});

test("the logarithm models cover domain, monotonicity, and the constant cases", () => {
  assert.deepEqual(logarithmLabs.laws.calculate(-3).readings, [["Argument", 1 / 8], ["Logarithm to base 2", -3]]);
  const domain = logarithmLabs.log_equations.calculate(0);
  assert.deepEqual(domain.readings, [["Common domain", "x > 1"], ["Rejected root", -2], ["Admissible root", 3]]);
  assert.equal(logarithmLabs.exp_equations_inequalities.calculate(-1).readings[0][1], "x > -2");
  assert.equal(logarithmLabs.exp_equations_inequalities.calculate(0).readings[0][1], "All real x");
  assert.equal(logarithmLabs.exp_equations_inequalities.calculate(2).readings[0][1], "x < 1");
  assert.equal(logarithmLabs.natural.calculate(0).readings[1][1], "None");
  assert.equal(logarithmLabs.natural.calculate(-1).plot.curves[2](Math.E), -1);
  assert.equal(logarithmLabs.linearisation.calculate(-3).plot.curves[0](1), Math.log(3) - 3);
});

test("the first existing linearisation quick check still asks for exactly two parameters", () => {
  const question = questionsForTopic("orig_9709_p3_log_linearisation", "1.1.0")
    .find(item => item.id === "M4U-9709-P3-LOG-LIN-01-0")!;
  assert.deepEqual(question.fields.map(field => field.label), ["Value of A", "Value of n"]);
  assert(gradeSquare(question, { a: "10^3", n: "-2" }).correct);
});
