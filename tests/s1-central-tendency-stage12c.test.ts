import assert from "node:assert/strict";
import { test } from "node:test";
import { gradeStudyCheck, studyLayout } from "../src/lib/authored-study";
import { bankRevision } from "../src/lib/content-package-content";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { renderContent } from "../src/lib/content";
import { gradeSquare, questionsForTopic } from "../src/lib/square-content";
import { centreReadings } from "../src/lib/s1-centre-model";

const revision = bankRevision("9709-s1-central-tendency", "1.1.0")!;
const values = ["99/7", "545/22", "5", "2698/43", "142"];

for (const [i, lesson] of revision.current.lessons.entries()) {
  test(`keep ${lesson.key} stable and verify its new Your Turn check`, () => {
    const previous = studyLayout(lesson.id, "1.0.3")!;
    const next = studyLayout(lesson.id, "1.1.0")!;
    assert.deepEqual(next.study.sections.slice(0, -2), previous.study.sections);
    assert.deepEqual(next.examples.slice(0, -2), previous.examples);
    assert.equal(next.study.sections.at(-1)?.id, "statistics-transfer");
    const added = next.study.sections.at(-2)!;
    assert.equal(added.blocks.filter(block => block.kind === "centreLab").length, 1);
    assert.equal(added.blocks.find(block => block.kind === "example")?.index, previous.examples.length);
    const check = added.blocks.find(block => block.kind === "check")!;
    assert.equal(gradeStudyCheck(lesson.id, check.id, values[i], "1.1.0")?.status, "correct");
    assert.notEqual(gradeStudyCheck(lesson.id, check.id, "-98765", "1.1.0")?.status, "correct");
  });
}

test("30 selected source questions use Arena grading and preserve the 240 previous questions", async () => {
  assert.deepEqual(revision.current.lessons, revision.previous.lessons);
  assert.deepEqual(revision.current.questions.slice(0, 240), revision.previous.questions);
  assert.equal(revision.changed.size, 30);
  assert.equal(revision.retired?.size, 0);
  assert.equal((await readPackageAssets(revision.current)).length, (revision.previous.assets?.length ?? 0) + 1);
  for (const lesson of revision.current.lessons) {
    const added = questionsForTopic(lesson.id, "1.1.0").filter(q => revision.changed.has(q.id));
    for (const q of added) {
      assert.match(q.id, /^S1RD-C02-/);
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

test("central-tendency models retain exact relationships at equal sizes, zero code and outlier boundaries", () => {
  assert.deepEqual(centreReadings("outlier", "80"), [["Mean", 24], ["Median", 12]]);
  assert.deepEqual(centreReadings("outlier", "0"), [["Mean", 8], ["Median", 8]]);
  assert.deepEqual(centreReadings("coding", "0"), [["Coded mean", 0], ["Original mean", 18]]);
  assert.equal(centreReadings("grouping", "4")[1][1], centreReadings("grouping", "9")[1][1]);
  assert.equal(centreReadings("weighted", "10").at(-1)?.[1], 70);
  assert.equal(centreReadings("records", "19").at(-1)?.[1], 12);
  for (const input of ["", "0", "10.1", "51"]) assert.deepEqual(centreReadings("weighted", input), []);
});
