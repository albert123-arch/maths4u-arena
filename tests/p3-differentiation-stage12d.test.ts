import assert from "node:assert/strict";
import { test } from "node:test";
import { gradeStudyCheck, studyLayout } from "../src/lib/authored-study";
import { renderContent } from "../src/lib/content";
import { bankRevision } from "../src/lib/content-package-content";
import { differentiationLabs } from "../src/lib/p3-differentiation-model";
import { gradeSquare, questionsForTopic } from "../src/lib/square-content";

const edition = bankRevision("9709-p3-differentiation", "1.1.0")!;

for (const lesson of edition.current.lessons) {
  test(`${lesson.key} keeps its old study and adds an independent check`, () => {
    const before = studyLayout(lesson.id, "1.0.0")!;
    const after = studyLayout(lesson.id, "1.1.0")!;
    assert.deepEqual(after.examples.slice(0, -1), before.examples);
    assert.deepEqual(after.study.sections.slice(0, -1), before.study.sections);
    const section = after.study.sections.at(-1)!;
    assert.equal(section.blocks.filter(b => b.kind === "differentiationLab").length, 1);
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
      assert.match(question.id, /^m4u_p3_diff_v1_/);
      assert(![question.prompt_html, question.solution_html, question.answer_html].some(html => renderContent(html).includes("katex-error")));
      if (!question.fields.length) continue;
      const input = Object.fromEntries(question.fields.map(field => [field.key, String(field.expected)]));
      assert(gradeSquare(question, input).correct, question.id);
      delete input[question.fields[0].key];
      assert(!gradeSquare(question, input).correct, question.id);
    }
  }
});

test("differentiation models cover the zero and vertical tangent cases", () => {
  assert.equal(differentiationLabs.chain.calculate(-2).readings[1][1], -2);
  assert.equal(differentiationLabs.product_quotient.calculate(2).readings[2][1], 0);
  assert.equal(differentiationLabs.implicit.calculate(4).plot.vertical, 4);
  assert.equal(differentiationLabs.implicit.calculate(0).readings[1][1], 0);
  assert.equal(differentiationLabs.parametric.calculate(0).readings[2][1], "Vertical");
  assert.equal(differentiationLabs.parametric.calculate(2).readings[2][1], 2.5);
  assert.equal(differentiationLabs.applications.calculate(-1).readings[1][1], "Vertical");
  assert.equal(differentiationLabs.applications.calculate(0).readings[1][1], -1);
});

test("rational derivatives and normal equations accept equivalent exact forms", () => {
  const chain = questionsForTopic("orig_9709_p3_diff_chain", "1.1.0").find(q => q.id === "m4u_p3_diff_v1_057")!;
  const normal = questionsForTopic("orig_9709_p3_diff_implicit", "1.1.0").find(q => q.id === "m4u_p3_diff_v1_089")!;
  assert(gradeSquare(chain, { derivative: "1/(x+4/5)" }).correct);
  assert(!gradeSquare(chain, { derivative: "1/(x-4/5)" }).correct);
  assert(gradeSquare(normal, { equation: "y=(5*x-1)/2" }).correct);
  assert(!gradeSquare(normal, { equation: "y=(5*x+1)/2" }).correct);
});
