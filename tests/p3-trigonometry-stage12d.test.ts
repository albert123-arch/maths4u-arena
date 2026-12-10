import assert from "node:assert/strict";
import { test } from "node:test";
import { gradeStudyCheck, studyLayout } from "../src/lib/authored-study";
import { renderContent } from "../src/lib/content";
import { bankRevision } from "../src/lib/content-package-content";
import { trigonometryLabs } from "../src/lib/p3-trigonometry-model";
import { gradeSquare, questionsForTopic } from "../src/lib/square-content";

const edition = bankRevision("9709-p3-trigonometry", "1.1.0")!;

for (const lesson of edition.current.lessons) {
  test(`${lesson.key} keeps its old study and adds an independent check`, () => {
    const before = studyLayout(lesson.id, "1.0.1")!;
    const after = studyLayout(lesson.id, "1.1.0")!;
    assert.deepEqual(after.examples.slice(0, -1), before.examples);
    assert.deepEqual(after.study.sections.slice(0, -1), before.study.sections);
    const section = after.study.sections.at(-1)!;
    assert.equal(section.blocks.filter(b => b.kind === "trigonometryLab").length, 1);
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
      assert.match(question.id, /^m4u_p3_trig_v1_/);
      assert(![question.prompt_html, question.solution_html, question.answer_html].some(html => renderContent(html).includes("katex-error")));
      if (!question.fields.length) continue;
      const input = Object.fromEntries(question.fields.map(field => [field.key, String(field.expected)]));
      assert(gradeSquare(question, input).correct, question.id);
      delete input[question.fields[0].key];
      assert(!gradeSquare(question, input).correct, question.id);
    }
  }
});

test("trigonometry models preserve the graph poles, phase and strict endpoints", () => {
  const secant = trigonometryLabs.reciprocal.calculate(3);
  assert.equal(secant.readings[1][1], Math.PI / 6);
  assert(Number.isNaN(secant.plot.curves[0](Math.PI / 6)));
  assert.equal(trigonometryLabs.compound.calculate(-90).readings[1][1], -1);
  assert(Math.abs(Number(trigonometryLabs.double.calculate(60).readings[0][1]) + 0.5) < 1e-12);
  assert.equal(trigonometryLabs.r_form.calculate(-3).readings[0][1], 5);
  assert.equal(trigonometryLabs.identities.calculate(0).readings[1][1], "0, 90, 180, 270");
  assert.equal(trigonometryLabs.identities.calculate(2).readings[0][1], 2);
  assert.equal(trigonometryLabs.identities.calculate(-2).readings[0][1], 2);
  assert.equal(trigonometryLabs.identities.calculate(3).readings[0][1], 0);
});

test("the secant figure is registered only as a worked-solution asset", () => {
  assert.equal(edition.current.assets?.length, 1);
  const asset = edition.current.assets![0];
  assert.equal(asset.role, "SOLUTION");
  const question = edition.current.questions.find(q => q.id === asset.question_uid)!;
  assert(question.solution_html.includes(asset.file_id));
  assert(!question.prompt_html.includes(asset.file_id));
});
