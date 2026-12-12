import assert from "node:assert/strict";
import { test } from "node:test";
import { gradeStudyCheck, studyLayout } from "../src/lib/authored-study";
import { renderContent } from "../src/lib/content";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { bankRevision } from "../src/lib/content-package-content";
import { countingLabs } from "../src/lib/s1-counting-model";
import { gradeSquare, questionsForTopic } from "../src/lib/square-content";

const edition = bankRevision("9709-s1-counting", "1.1.0")!;
const answers = ["60", "2880", "24", "280", "3/23"];

for (const [i, lesson] of edition.current.lessons.entries()) {
  test(`retain the previous ${lesson.key} lesson and validate its new counting check`, () => {
    const before = studyLayout(lesson.id, "1.0.0")!;
    const after = studyLayout(lesson.id, "1.1.0")!;
    assert.deepEqual(after.examples.slice(0, -2), before.examples);
    assert.deepEqual(after.study.sections.slice(0, -2), before.study.sections);
    assert.equal(after.study.sections.at(-1)?.id, "statistics-transfer");
    const section = after.study.sections.at(-2)!;
    assert.equal(section.blocks.filter(block => block.kind === "countingLab").length, 1);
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
  assert.equal((await readPackageAssets(edition.current)).length, (edition.previous.assets?.length ?? 0) + 1);
  for (const lesson of edition.current.lessons) {
    for (const q of questionsForTopic(lesson.id, "1.1.0").filter(q => edition.changed.has(q.id))) {
      assert.match(q.id, /^S1COUNT-BANK-/);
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

test("counting labs verify zero arrangements, group symmetry and conditioned selections", () => {
  assert.deepEqual(countingLabs.slots.calculate(8), [["Selections", 70], ["Ordered displays", 1680]]);
  assert.equal(countingLabs.slots.calculate(3)[1][1], 0);
  assert.equal(countingLabs.blocks.calculate(3)[1][1], 48);
  assert.equal(countingLabs.composition.calculate(6)[2][1], 180);
  assert.equal(countingLabs.groups.calculate(3)[1][1], 280);
  assert.equal(countingLabs.groups.calculate(2)[1][1], 15);
  assert.equal(countingLabs.conditional.calculate(3)[2][1], 1);
  assert.equal(countingLabs.conditional.calculate(7)[2][1], 5 / 6);
});
