import assert from "node:assert/strict";
import { test } from "node:test";
import { gradeStudyCheck, studyLayout } from "../src/lib/authored-study";
import { renderContent } from "../src/lib/content";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { bankRevision } from "../src/lib/content-package-content";
import { statisticReadings } from "../src/lib/s1-centre-model";
import { variationLabs } from "../src/lib/s1-variation-model";
import { gradeSquare, questionsForTopic } from "../src/lib/square-content";

const revision = bankRevision("9709-s1-variation", "1.1.0")!;
const answers = ["116", "26", "609", "215/8", "1413/38"];

for (const [i, lesson] of revision.current.lessons.entries()) {
  test(`new variation materials preserve the lesson and check ${lesson.key}`, () => {
    const previous = studyLayout(lesson.id, "1.0.2")!;
    const current = studyLayout(lesson.id, "1.1.0")!;
    assert.deepEqual(current.study.sections.slice(0, -2), previous.study.sections);
    assert.deepEqual(current.examples.slice(0, -2), previous.examples);
    assert.equal(current.study.sections.at(-1)?.id, "statistics-transfer");
    const newSection = current.study.sections.at(-2)!;
    assert.equal(newSection.blocks.filter(block => block.kind === "variationLab").length, 1);
    const check = newSection.blocks.find(block => block.kind === "check")!;
    assert.equal(gradeStudyCheck(lesson.id, check.id, answers[i], "1.1.0")?.status, "correct");
    assert.notEqual(gradeStudyCheck(lesson.id, check.id, "-100", "1.1.0")?.status, "correct");
  });
}

test("preserve the previously published 240 tasks and verify all 34 source additions and statement art", async () => {
  assert.deepEqual(revision.current.lessons, revision.previous.lessons);
  assert.deepEqual(revision.current.questions.slice(0, 240), revision.previous.questions);
  assert.equal(revision.changed.size, 34);
  assert.equal(revision.retired?.size, 0);
  assert.equal((await readPackageAssets(revision.current)).length, (revision.previous.assets?.length ?? 0) + 1);
  for (const lesson of revision.current.lessons) {
    for (const q of questionsForTopic(lesson.id, "1.1.0").filter(q => revision.changed.has(q.id))) {
      assert.match(q.id, /^S1RD-C03-/);
      assert(![q.prompt_html, q.solution_html, q.answer_html].some(html => renderContent(html).includes("katex-error")));
      for (const field of q.fields) {
        const expected = String(field.expected);
        const wrong = field.type === "choice" ? Object.keys(field.options!).find(key => key !== expected)! : "98765";
        assert(gradeSquare(q, { [field.key]: expected }).correct, q.id);
        assert(!gradeSquare(q, { [field.key]: wrong }).correct, q.id);
      }
    }
  }
});

test("variance lab handles negative and zero scale, zero frequency and pooled between-group spread", () => {
  assert.equal(variationLabs.raw.calculate(10)[1][1], 8);
  assert.equal(variationLabs.transform.calculate(-3)[1][1], 6);
  assert.equal(variationLabs.transform.calculate(0)[2][1], 0);
  assert.equal(variationLabs.moments.calculate(0)[1][1], 400);
  assert.equal(variationLabs.pooled.calculate(40)[1][1], 52);
  assert.equal(variationLabs.pooled.calculate(30)[1][1], 28);
  assert.equal(variationLabs.grouped.calculate(0)[0][1], 79 / 17);
  assert.deepEqual(statisticReadings(variationLabs.grouped, "-1"), []);
});
