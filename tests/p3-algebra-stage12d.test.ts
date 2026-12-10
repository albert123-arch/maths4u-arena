import assert from "node:assert/strict";
import { test } from "node:test";
import { gradeStudyCheck, studyLayout } from "../src/lib/authored-study";
import { renderContent } from "../src/lib/content";
import { bankRevision } from "../src/lib/content-package-content";
import { algebraLabs } from "../src/lib/p3-algebra-model";
import { gradeSquare, questionsForTopic } from "../src/lib/square-content";

const edition = bankRevision("9709-p3-algebra", "1.1.0")!;

for (const lesson of edition.current.lessons) {
  test(`${lesson.key} keeps its old study and adds an independent check`, () => {
    const before = studyLayout(lesson.id, "1.0.0")!;
    const after = studyLayout(lesson.id, "1.1.0")!;
    assert.deepEqual(after.examples.slice(0, -1), before.examples);
    assert.deepEqual(after.study.sections.slice(0, -1), before.study.sections);
    const section = after.study.sections.at(-1)!;
    assert.equal(section.blocks.filter(b => b.kind === "algebraLab").length, 1);
    const check = section.blocks.find(b => b.kind === "check")!;
    const answers = edition.current.questions.find(q => q.title === check.title && q.lesson === lesson.key)!.fields;
    const input = Object.fromEntries(answers.map(field => [field.key, String(field.expected)]));
    assert.equal(gradeStudyCheck(lesson.id, check.id, input, "1.1.0")?.status, "correct");
    assert.notEqual(gradeStudyCheck(lesson.id, check.id, {}, "1.1.0")?.status, "correct");
  });
}

test("the 35 source tasks keep 55 prior tasks and check exact algebra through Arena", () => {
  assert.deepEqual(edition.current.questions.slice(0, 55), edition.previous.questions);
  assert.deepEqual(edition.current.lessons, edition.previous.lessons);
  assert.equal(edition.changed.size, 35);
  for (const lesson of edition.current.lessons) {
    for (const question of questionsForTopic(lesson.id, "1.1.0").filter(q => edition.changed.has(q.id))) {
      assert.match(question.id, /^m4u_p3_alg_v1_/);
      assert(![question.prompt_html, question.solution_html, question.answer_html].some(html => renderContent(html).includes("katex-error")));
      if (!question.fields.length) continue;
      const input = Object.fromEntries(question.fields.map(field => [field.key, String(field.expected)]));
      assert(gradeSquare(question, input).correct, question.id);
      delete input[question.fields[0].key];
      assert(!gradeSquare(question, input).correct, question.id);
    }
  }
});

test("models cover no intersections, the coincident boundary and non-monic remainders", () => {
  assert.equal(algebraLabs.graph.calculate(10).rows[0][1], -5);
  assert.equal(algebraLabs.equations.calculate(-1).rows[0][1], 0);
  assert.equal(algebraLabs.equations.calculate(0).rows[0][1], 1);
  assert.equal(algebraLabs.equations.calculate(1).rows[0][1], 2);
  assert.deepEqual(algebraLabs.inequalities.calculate(8).plot?.shaded, [-10 / 3, 2]);
  assert.deepEqual(algebraLabs.inequalities.calculate(0).plot?.markers, [-2 / 3]);
  assert.equal(algebraLabs.division.calculate(2).rows[3][1], 5);
  assert.equal(algebraLabs.remainder.calculate(1).rows[1][1], 19 / 4);
});
