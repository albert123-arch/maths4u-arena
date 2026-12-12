import assert from "node:assert/strict";
import { test } from "node:test";
import { gradeStudyCheck, studyLayout } from "../src/lib/authored-study";
import { renderContent } from "../src/lib/content";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { bankRevision } from "../src/lib/content-package-content";
import { normalLabs, normalCdf, normalQuantile } from "../src/lib/s1-normal-model";
import { gradeSquare, questionsForTopic } from "../src/lib/square-content";

const edition = bankRevision("9709-s1-normal", "1.1.0")!;
const answers = ["0.190786952853", "44.9500792476", "15", "0.204697743105", "0.21078608625"];

for (const [i, lesson] of edition.current.lessons.entries()) {
  test(`retain the previous ${lesson.key} lesson and validate its new normal check`, () => {
    const before = studyLayout(lesson.id, "1.0.1")!;
    const after = studyLayout(lesson.id, "1.1.0")!;
    assert.deepEqual(after.examples.slice(0, -2), before.examples);
    assert.deepEqual(after.study.sections.slice(0, -2), before.study.sections);
    assert.equal(after.study.sections.at(-1)?.id, "statistics-transfer");
    const section = after.study.sections.at(-2)!;
    assert.equal(section.blocks.filter(block => block.kind === "normalLab").length, 1);
    const check = section.blocks.find(block => block.kind === "check")!;
    assert.equal(gradeStudyCheck(lesson.id, check.id, answers[i], "1.1.0")?.status, "correct");
    assert.notEqual(gradeStudyCheck(lesson.id, check.id, "-20", "1.1.0")?.status, "correct");
  });
}

test("preserve every existing task, grade the new quick checks and keep solution figures outside prompts", async () => {
  assert.deepEqual(edition.current.questions.slice(0, 240), edition.previous.questions);
  assert.deepEqual(edition.current.lessons, edition.previous.lessons);
  assert.equal(edition.changed.size, 35);
  assert.equal(edition.retired?.size, 0);
  assert.equal((await readPackageAssets(edition.current)).length, (edition.previous.assets?.length ?? 0) + 23);
  for (const lesson of edition.current.lessons) {
    for (const q of questionsForTopic(lesson.id, "1.1.0").filter(q => edition.changed.has(q.id))) {
      assert.match(q.id, /^S1NORM-BANK-/);
      assert(![q.prompt_html, q.solution_html, q.answer_html].some(html => renderContent(html).includes("katex-error")), q.id);
      for (const field of q.fields) {
        const answer = String(field.expected);
        const wrong = field.type === "choice" ? Object.keys(field.options!).find(key => key !== answer)! : "42";
        assert(gradeSquare(q, { [field.key]: answer }).correct, q.id);
        assert(!gradeSquare(q, { [field.key]: wrong }).correct, q.id);
      }
      for (const asset of edition.current.assets?.filter(asset => asset.question_uid === q.id) ?? []) {
        if (asset.role === "SOLUTION") assert(!q.prompt_html.includes(asset.file_id));
        else assert(q.prompt_html.includes(asset.file_id));
      }
    }
  }
});

test("normal explorers preserve CDF symmetry, quantile inversion and continuity correction", () => {
  const near = (value: number, expected: number) => assert(Math.abs(value - expected) < 1e-7);
  near(normalCdf(1.96), .9750021048517795);
  near(normalCdf(-1.96), .024997895148220435);
  assert.equal(normalQuantile(.5), 0);
  assert(Number.isNaN(normalQuantile(0)));
  near(normalCdf(normalQuantile(.025)), .025);
  assert.equal(normalLabs.counts.run(99).readings[1][1], 24);
  assert.equal(normalLabs.correction.run(33).cutoff, 32.5);
  near(normalLabs.correction.run(33).readings[2][1], .2257008924);
  near(normalLabs.mixed.run(250).readings[1][1], 66 / 4096);
});
