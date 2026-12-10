import assert from "node:assert/strict";
import { test } from "node:test";
import { gradeStudyCheck, studyLayout } from "../src/lib/authored-study";
import { renderContent } from "../src/lib/content";
import { bankRevision } from "../src/lib/content-package-content";
import { differentialEquationsLabs } from "../src/lib/p3-differential-equations-model";
import { gradeSquare, questionsForTopic } from "../src/lib/square-content";

const edition = bankRevision("9709-p3-differential-equations", "1.1.0")!;

for (const lesson of edition.current.lessons) {
  test(`${lesson.key} retains its old study and grades all new section checks`, () => {
    const before = studyLayout(lesson.id, "1.0.2")!;
    const after = studyLayout(lesson.id, "1.1.0")!;
    assert.deepEqual(after.examples.slice(0, before.examples.length), before.examples);
    assert.deepEqual(after.study.sections.slice(0, before.study.sections.length), before.study.sections);
    const sections = after.study.sections.slice(before.study.sections.length);
    assert.equal(sections.length, ["separation", "interpretation"].includes(lesson.key) ? 2 : 1);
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
      assert.match(question.id, /^P3-C10-/);
      assert(![question.prompt_html, question.solution_html, question.answer_html].some(html => renderContent(html).includes("katex-error")));
      if (!question.fields.length) continue;
      const input = Object.fromEntries(question.fields.map(field => [field.key, String(field.expected)]));
      assert(gradeSquare(question, input).correct, question.id);
      delete input[question.fields[0].key];
      assert(!gradeSquare(question, input).correct, question.id);
    }
  }
});

test("differential models cover equilibrium, limiting values and the physical endpoint", () => {
  assert.equal(differentialEquationsLabs.family.calculate(0).readings[2][1], "Yes");
  assert.equal(differentialEquationsLabs.limits.calculate(18).readings[1][1], "No finite time");
  assert.equal(differentialEquationsLabs.limits.calculate(72).readings[1][1], 0);
  assert.equal(differentialEquationsLabs.stocks.calculate(0).readings[0][1], 0);
  assert.equal(differentialEquationsLabs.geometry.calculate(4).readings[0][1], 0);
  assert.equal(differentialEquationsLabs.geometry.calculate(6).readings[0][1], 0);
});

test("the particular solution check requires both its formula and connected domain", () => {
  const question = questionsForTopic("orig_9709_p3_de_particular", "1.1.0").find(q => q.id === "P3-C10-SHORT-023")!;
  assert(gradeSquare(question, { solution: "-1/(x-1/2)", domain: "x<1/2" }).correct);
  assert(!gradeSquare(question, { solution: "2/(1-2*x)", domain: "x>1/2" }).correct);
});
