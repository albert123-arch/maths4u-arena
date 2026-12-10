import assert from "node:assert/strict";
import { test } from "node:test";
import { gradeStudyCheck, studyLayout } from "../src/lib/authored-study";
import { renderContent } from "../src/lib/content";
import { bankRevision } from "../src/lib/content-package-content";
import { vectorsLabs } from "../src/lib/p3-vectors-model";
import { gradeSquare, questionsForTopic } from "../src/lib/square-content";

const edition = bankRevision("9709-p3-vectors", "1.1.0")!;

for (const lesson of edition.current.lessons) {
  test(`${lesson.key} retains its old study and grades all new section checks`, () => {
    const before = studyLayout(lesson.id, "1.0.1")!;
    const after = studyLayout(lesson.id, "1.1.0")!;
    assert.deepEqual(after.examples.slice(0, before.examples.length), before.examples);
    assert.deepEqual(after.study.sections.slice(0, before.study.sections.length), before.study.sections);
    const sections = after.study.sections.slice(before.study.sections.length);
    assert.equal(sections.length, ["components", "perpendicular_foot"].includes(lesson.key) ? 2 : 1);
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
      assert.match(question.id, /^P3-C09-/);
      assert(![question.prompt_html, question.solution_html, question.answer_html].some(html => renderContent(html).includes("katex-error")));
      if (!question.fields.length) continue;
      const input = Object.fromEntries(question.fields.map(field => [field.key, String(field.expected)]));
      assert(gradeSquare(question, input).correct, question.id);
      delete input[question.fields[0].key];
      assert(!gradeSquare(question, input).correct, question.id);
    }
  }
});

test("vector models distinguish orientation, line angle, intersection and perpendicular distance", () => {
  assert.deepEqual(vectorsLabs.angles.calculate(-2).readings.slice(1), [["Vector angle (degrees)", 135], ["Smaller line angle (degrees)", 45]]);
  assert.equal(vectorsLabs.relationships.calculate(-1).readings[1][1], "Skew");
  assert.equal(vectorsLabs.relationships.calculate(0).readings[1][1], "Intersect at the origin");
  assert.equal(vectorsLabs.projection.calculate(0).readings[2][1], 2);
  assert.equal(vectorsLabs.solids.calculate(5).readings[1][1], 5 * Math.sqrt(2));
});

test("a vector check accepts equivalent coordinates in the given order", () => {
  const question = questionsForTopic("orig_9709_p3_vec_line_equations", "1.1.0").find(q => q.id === "P3-C09-SHORT-016")!;
  assert(gradeSquare(question, { point: "(3.5,7/2,0)" }).correct);
  assert(!gradeSquare(question, { point: "(0,7/2,7/2)" }).correct);
});
