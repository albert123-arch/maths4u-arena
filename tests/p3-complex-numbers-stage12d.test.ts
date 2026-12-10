import assert from "node:assert/strict";
import { test } from "node:test";
import { gradeStudyCheck, studyLayout } from "../src/lib/authored-study";
import { renderContent } from "../src/lib/content";
import { bankRevision } from "../src/lib/content-package-content";
import { complexNumbersLabs } from "../src/lib/p3-complex-numbers-model";
import { gradeSquare, questionsForTopic } from "../src/lib/square-content";

const edition = bankRevision("9709-p3-complex-numbers", "1.1.0")!;

for (const lesson of edition.current.lessons) {
  test(`${lesson.key} retains its old study and grades all new section checks`, () => {
    const before = studyLayout(lesson.id, "1.0.1")!;
    const after = studyLayout(lesson.id, "1.1.0")!;
    assert.deepEqual(after.examples.slice(0, before.examples.length), before.examples);
    assert.deepEqual(after.study.sections.slice(0, before.study.sections.length), before.study.sections);
    const sections = after.study.sections.slice(before.study.sections.length);
    assert.equal(sections.length, lesson.key === "modulus_argument" ? 1 : 2);
    for (const section of sections) {
      const check = section.blocks.find(block => block.kind === "check")!;
      const answers = edition.current.questions.find(question => question.title === check.title && question.lesson === lesson.key)!.fields;
      const input = Object.fromEntries(answers.map(field => [field.key, String(field.expected)]));
      assert.equal(gradeStudyCheck(lesson.id, check.id, input, "1.1.0")?.status, "correct");
      assert.notEqual(gradeStudyCheck(lesson.id, check.id, {}, "1.1.0")?.status, "correct");
    }
  });
}

test("the 35 source tasks keep 55 prior tasks and check exact answers through Arena", () => {
  assert.deepEqual(edition.current.questions.slice(0, 55), edition.previous.questions);
  assert.deepEqual(edition.current.lessons, edition.previous.lessons);
  assert.equal(edition.changed.size, 35);
  for (const lesson of edition.current.lessons) {
    for (const question of questionsForTopic(lesson.id, "1.1.0").filter(q => edition.changed.has(q.id))) {
      assert.match(question.id, /^P3-C11-/);
      assert(![question.prompt_html, question.solution_html, question.answer_html].some(html => renderContent(html).includes("katex-error")));
      if (!question.fields.length) continue;
      const input = Object.fromEntries(question.fields.map(field => [field.key, String(field.expected)]));
      assert(gradeSquare(question, input).correct, question.id);
      delete input[question.fields[0].key];
      assert(!gradeSquare(question, input).correct, question.id);
    }
  }
});

test("the Argand models retain magnitude, signs and the disk extrema", () => {
  assert.equal(complexNumbersLabs.argand.calculate(0).readings[1][1], Math.PI / 2);
  assert(Math.abs(Number(complexNumbersLabs.transformations.calculate(2).readings[0][1]) + 1) < 1e-12);
  const roots = complexNumbersLabs.square_roots.calculate(-12).readings;
  assert.deepEqual(roots.map(([, value]) => value), [3, -2, -3, 2]);
  assert.deepEqual(complexNumbersLabs.extrema.calculate(4).readings.map(([, value]) => value), [1, 7]);
  assert.equal(complexNumbersLabs.extrema.calculate(0).readings[0][1], 0);
});

test("complex checks accept an unordered complete root set and keep the two linked signs", () => {
  const question = questionsForTopic("orig_9709_p3_cx_roots", "1.1.0").find(q => q.id === "P3-C11-SHORT-037")!;
  assert(gradeSquare(question, { answer: "-3-i;3+i" }).correct);
  assert(gradeSquare(question, { answer: "±(3+i)" }).correct);
  assert(!gradeSquare(question, { answer: "3+i" }).correct);
  assert(!gradeSquare(question, { answer: "3-i;-3+i" }).correct);
});

test("both diagram references are statement assets", () => {
  const assets = edition.current.assets ?? [];
  assert.equal(assets.length, 2);
  for (const asset of assets) {
    assert.equal(asset.role, "STATEMENT");
    const question = edition.current.questions.find(item => item.id === asset.question_uid)!;
    assert(question.prompt_html.includes(asset.file_id));
    assert(!question.solution_html.includes(asset.file_id));
  }
});
