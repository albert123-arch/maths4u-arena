import assert from "node:assert/strict";
import { test } from "node:test";
import { gradeStudyCheck, studyLayout } from "../src/lib/authored-study";
import { renderContent } from "../src/lib/content";
import { bankRevision } from "../src/lib/content-package-content";
import { furtherAlgebraLabs } from "../src/lib/p3-further-algebra-model";
import { gradeSquare, questionsForTopic } from "../src/lib/square-content";

const edition = bankRevision("9709-p3-algebra-extensions", "1.1.0")!;

for (const lesson of edition.current.lessons) {
  test(`${lesson.key} retains its old study and grades all new section checks`, () => {
    const before = studyLayout(lesson.id, "1.0.0")!;
    const after = studyLayout(lesson.id, "1.1.0")!;
    assert.deepEqual(after.examples.slice(0, before.examples.length), before.examples);
    assert.deepEqual(after.study.sections.slice(0, before.study.sections.length), before.study.sections);
    const sections = after.study.sections.slice(before.study.sections.length);
    assert.equal(sections.length, lesson.key === "partial_fractions" ? 4 : 3);
    for (const section of sections) {
      const check = section.blocks.find(block => block.kind === "check")!;
      const answers = edition.current.questions.find(question => question.title === check.title && question.lesson === lesson.key)!.fields;
      const input = Object.fromEntries(answers.map(field => [field.key, String(field.expected)]));
      assert.equal(gradeStudyCheck(lesson.id, check.id, input, "1.1.0")?.status, "correct");
      assert.notEqual(gradeStudyCheck(lesson.id, check.id, {}, "1.1.0")?.status, "correct");
    }
  });
}

test("the 35 source tasks keep 22 prior tasks and check exact answers through Arena", () => {
  assert.deepEqual(edition.current.questions.slice(0, 22), edition.previous.questions);
  assert.deepEqual(edition.current.lessons, edition.previous.lessons);
  assert.equal(edition.changed.size, 35);
  for (const lesson of edition.current.lessons) {
    for (const question of questionsForTopic(lesson.id, "1.1.0").filter(q => edition.changed.has(q.id))) {
      assert.match(question.id, /^P3-C07-/);
      assert(![question.prompt_html, question.solution_html, question.answer_html].some(html => renderContent(html).includes("katex-error")));
      if (!question.fields.length) continue;
      const input = Object.fromEntries(question.fields.map(field => [field.key, String(field.expected)]));
      assert(gradeSquare(question, input).correct, question.id);
      delete input[question.fields[0].key];
      assert(!gradeSquare(question, input).correct, question.id);
    }
  }
});

test("the algebra models retain the repeated term and calculate the exact local coefficients", () => {
  assert(Number.isNaN(furtherAlgebraLabs.repeated.calculate(0).plot.curves[0](1)));
  assert.equal(furtherAlgebraLabs.repeated.calculate(-2).readings[1][1], 0);
  assert.equal(furtherAlgebraLabs.normalise.calculate(8).readings[1][1], -.5);
  assert.equal(furtherAlgebraLabs.coefficients.calculate(-5).readings[1][1], 0);
  assert.equal(furtherAlgebraLabs.common_interval.calculate(0).readings[1][1], 1);
  assert.equal(furtherAlgebraLabs.common_interval.calculate(4).readings[1][1], .25);
});

test("the binomial check requires an expanded polynomial and the complete open interval", () => {
  const question = questionsForTopic("orig_9709_p3_alg_fractional_binomial", "1.1.0").find(q => q.id === "P3-C07-SHORT-013")!;
  assert(gradeSquare(question, { series: "-80x^3+24x^2-6x+1", interval: "|x|<1/2" }).correct);
  assert(!gradeSquare(question, { series: "-80x^3+24x^2-6x+1", interval: "[-1/2,1/2]" }).correct);
});
