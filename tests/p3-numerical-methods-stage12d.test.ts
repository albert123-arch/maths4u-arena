import assert from "node:assert/strict";
import { test } from "node:test";
import { gradeStudyCheck, studyLayout } from "../src/lib/authored-study";
import { renderContent } from "../src/lib/content";
import { bankRevision } from "../src/lib/content-package-content";
import { numericalMethodsLabs } from "../src/lib/p3-numerical-methods-model";
import { gradeSquare, questionsForTopic } from "../src/lib/square-content";

const edition = bankRevision("9709-p3-numerical-methods", "1.1.0")!;

for (const lesson of edition.current.lessons) {
  test(`${lesson.key} keeps its old study and adds an independent check`, () => {
    const before = studyLayout(lesson.id, "1.0.2")!;
    const after = studyLayout(lesson.id, "1.1.0")!;
    assert.deepEqual(after.examples.slice(0, -1), before.examples);
    assert.deepEqual(after.study.sections.slice(0, -1), before.study.sections);
    const section = after.study.sections.at(-1)!;
    assert.equal(section.blocks.filter(b => b.kind === "numericalMethodsLab").length, 1);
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
      assert.match(question.id, /^P3-C06-/);
      assert(![question.prompt_html, question.solution_html, question.answer_html].some(html => renderContent(html).includes("katex-error")));
      if (!question.fields.length) continue;
      const input = Object.fromEntries(question.fields.map(field => [field.key, String(field.expected)]));
      assert(gradeSquare(question, input).correct, question.id);
      delete input[question.fields[0].key];
      assert(!gradeSquare(question, input).correct, question.id);
    }
  }
});

test("numerical methods models distinguish sign changes, poles and the rounding interval", () => {
  assert.equal(numericalMethodsLabs.bracketing.calculate(1).readings[2][1], "Yes");
  assert.equal(numericalMethodsLabs.sign_limits.calculate(2).readings[2][1], "None");
  assert(Number.isNaN(numericalMethodsLabs.sign_limits.calculate(2).plot.curves[0](2)));
  assert.equal(numericalMethodsLabs.accuracy.calculate(3193).readings[2][1], "Yes");
  assert.equal(numericalMethodsLabs.accuracy.calculate(3192).readings[2][1], "No");
  assert.equal(numericalMethodsLabs.iteration.calculate(1).readings[0][1], "1.8245");
  assert.equal(numericalMethodsLabs.iteration.calculate(3).plot.trail?.length, 7);
  assert.equal(numericalMethodsLabs.convergence.calculate(-10).readings[2][1], "Two-cycle");
  assert.equal(numericalMethodsLabs.convergence.calculate(10).readings[2][1], "Constant at the starting value");
  assert.equal(numericalMethodsLabs.convergence.calculate(15).readings[2][1], "Moves away from 2");
});

test("ordered iteration and rounding-bound checks require every value in its assigned field", () => {
  const compare = questionsForTopic("orig_9709_p3_num_iteration", "1.1.0").find(q => q.id === "P3-C06-SHORT-027")!;
  assert(gradeSquare(compare, { value1: "2.64575", value2: "2.7651", value3: "2.78659" }).correct);
  assert(!gradeSquare(compare, { value1: "2.76510", value2: "2.64575", value3: "2.78659" }).correct);
  const bounds = questionsForTopic("orig_9709_p3_num_accuracy", "1.1.0").find(q => q.id === "P3-C06-SHORT-008")!;
  assert(gradeSquare(bounds, { value1: "-169/2000", value2: "-167/2000" }).correct);
});
