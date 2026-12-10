import assert from "node:assert/strict";
import { test } from "node:test";
import { gradeStudyCheck, studyLayout } from "../src/lib/authored-study";
import { renderContent } from "../src/lib/content";
import { bankRevision, contentPackageVersions, questionPackageVersion } from "../src/lib/content-package-content";
import { classroomLessonSlides } from "../src/lib/classroom-presentation";
import { furtherCalculusLabs } from "../src/lib/p3-further-calculus-model";
import { gradeSquare, questionsForTopic } from "../src/lib/square-content";

const chapters = [["9709-p3-differentiation", 8, 1], ["9709-p3-integration", 27, 5]] as const;
for (const [key, taskCount, sectionCount] of chapters) {
  const edition = bankRevision(key, "1.2.0")!;

  test(`${key} keeps both previous editions and grades each supplemental section`, () => {
    assert.deepEqual(contentPackageVersions(key).map(pack => pack.version), ["1.2.0", "1.1.0", "1.0.0"]);
    assert.equal(edition.changed.size, taskCount);
    assert.equal(edition.previous.questions.length, 90);
    assert.deepEqual(edition.current.questions.slice(0, 90), edition.previous.questions);
    assert.deepEqual(edition.current.lessons, edition.previous.lessons);
    assert(edition.previous.questions.some(question => questionPackageVersion(edition.current, question.id) === "1.1.0"));
    assert(edition.previous.questions.some(question => questionPackageVersion(edition.current, question.id) === "1.0.0"));
    let additions = 0;
    for (const lesson of edition.current.lessons) {
      const before = studyLayout(lesson.id, "1.1.0")!;
      const after = studyLayout(lesson.id, "1.2.0")!;
      assert.deepEqual(after.examples.slice(0, before.examples.length), before.examples);
      assert.deepEqual(after.study.sections.slice(0, before.study.sections.length), before.study.sections);
      for (const section of after.study.sections.slice(before.study.sections.length)) {
        additions++;
        const check = section.blocks.find(block => block.kind === "check")!;
        const question = edition.current.questions.find(item => item.title === check.title)!;
        const answers = Object.fromEntries(question.fields.map(field => [field.key, String(field.expected)]));
        assert.equal(gradeStudyCheck(lesson.id, check.id, answers, "1.2.0")?.status, "correct");
        assert.notEqual(gradeStudyCheck(lesson.id, check.id, {}, "1.2.0")?.status, "correct");
      }
      const questions = questionsForTopic(lesson.id, "1.2.0").filter(q => edition.changed.has(q.id));
      for (const question of questions) {
        assert.match(question.id, /^P3-C08-/);
        assert(![question.prompt_html, question.solution_html, question.answer_html].some(html => renderContent(html).includes("katex-error")));
        if (!question.fields.length) continue;
        const answers = Object.fromEntries(question.fields.map(field => [field.key, String(field.expected)]));
        assert(gradeSquare(question, answers).correct, question.id);
        delete answers[question.fields[0].key];
        assert(!gradeSquare(question, answers).correct);
      }
    }
    assert.equal(additions, sectionCount);
  });
}

test("calculus models cover vanishing contributions, reversed endpoints and geometry", () => {
  assert.equal(furtherCalculusLabs.numerator.calculate(0).readings[2][1], Math.PI / 2);
  assert.equal(furtherCalculusLabs.substitution.calculate(10).readings[2][1], 0);
  assert.equal(furtherCalculusLabs.substitution.calculate(20).readings[2][1], 9);
  assert.equal(furtherCalculusLabs.parts.calculate(1).readings[2][1], 0);
  assert(Math.abs(Number(furtherCalculusLabs.geometry.calculate(2).readings[1][1]) - 2) < 1e-12);
});

test("Classroom Mode includes the new core explorer along with the existing Integration explorer", () => {
  const layout = studyLayout("orig_9709_p3_int_trig_log", "1.2.0", false)!;
  const slides = classroomLessonSlides("Trigonometric and logarithmic integrals", layout, undefined, "/practice");
  assert.deepEqual(slides.filter(slide => slide.kind === "explorer").map(slide => slide.block.kind),
    ["integrationLab", "furtherCalculusLab"]);
});
