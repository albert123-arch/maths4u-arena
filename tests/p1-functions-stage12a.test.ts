import { test } from "node:test";
import assert from "node:assert/strict";
import { studyLayout } from "../src/lib/authored-study";
import { contentPackage, packageTopic } from "../src/lib/content-package-content";
import { packageTask } from "../src/lib/content-packages";
import { usesSharedCourseReader } from "../src/lib/learning-rollout";
import { usesExamQuestionViewer } from "../src/lib/question-viewer-model";
import { gradeSquare, squareHelp, squareMarkingRows, squarePublicLesson, squarePublicQuestion, squareQuestion } from "../src/lib/square-content";

const previous = contentPackage("9709-p1-functions", "1.0.1");
const current = contentPackage("9709-p1-functions", "1.1.0");
const retained = current.questions.slice(0, previous.questions.length);
const newQuestions = current.questions.slice(previous.questions.length);

test("the Functions revision preserves all five lessons, 240 task payloads and their assets", () => {
  assert.deepEqual(current.lessons, previous.lessons);
  assert.deepEqual(current.assets, previous.assets);
  assert.deepEqual(retained, previous.questions);
  for (const [index, question] of retained.entries()) {
    assert.deepEqual(packageTask(current, question), packageTask(previous, previous.questions[index]));
  }
  assert.equal(new Set(newQuestions.map(q => q.id)).size, 41);
  assert.equal(newQuestions.filter(q => q.fields[0]?.type === "choice").length, 27);
  assert.equal(newQuestions.filter(q => q.collection === "exam").length, 5);
});

test("every added item renders correctly and exact compound answers retain restrictions", () => {
  for (const q of newQuestions) {
    const lesson = current.lessons.find(l => l.key === q.lesson)!;
    const topic = packageTopic(lesson.id, current.version)!;
    const question = squareQuestion(q.id, topic.key, current.version);
    const ui = squarePublicQuestion(topic, q.id)!;
    for (const rendered of [ui.prompt, JSON.stringify(ui.fields), squareHelp(question, "hint"), squareHelp(question, "solution")]) {
      assert.doesNotMatch(rendered, /katex-error/, q.id);
    }
    if (q.collection === "exam") {
      assert(ui.manual);
      assert.equal(packageTask(current, q).parts[0].kind, "MANUAL");
      assert.equal(ui.partMarks?.reduce((sum, part) => sum + part.marks, 0), q.marks);
      assert.equal(squareMarkingRows(question).reduce((sum, row) => sum + row.marks, 0), q.marks);
    } else {
      const answers = Object.fromEntries(q.fields.map(f => [f.key, Array.isArray(f.expected) ? f.expected.join(";") : f.expected]));
      assert(gradeSquare(question, answers).correct, q.id);
      for (const field of q.fields) {
        assert(!gradeSquare(question, { ...answers, [field.key]: "999999" }).correct, q.id);
        const partial = { ...answers };
        delete partial[field.key];
        assert(!gradeSquare(question, partial).correct, q.id);
      }
    }
  }
  const cancelledInput = squareQuestion("9709-p1-fn-short-010", "orig_functions_composite", current.version);
  assert(gradeSquare(cancelledInput, { formula: "2-x;2*x-5", domain: "(-inf,2) U (2,5/2) U (5/2,inf)" }).correct);
  assert(!gradeSquare(cancelledInput, { formula: "x-2;5-2*x", domain: "(-inf,5/2) U (5/2,inf)" }).correct);
  const openEndpoint = squareQuestion("9709-p1-fn-short-005", "orig_functions_inverse", current.version);
  assert(gradeSquare(openEndpoint, { range: "(-6,inf)" }).correct);
  assert(!gradeSquare(openEndpoint, { range: "[-6,inf)" }).correct);
  const written = squareQuestion("9709-p1-fn-exam-007", "orig_functions_composite", current.version);
  assert(squareMarkingRows(written).some(row => row.guidance?.includes("earlier criterion")));
});

test("only the Functions revision adds the reflection model and uses the selected question viewer", () => {
  const topic = packageTopic("orig_functions_inverse_graphs", current.version)!;
  assert(usesExamQuestionViewer(topic));
  assert(topic.compatibleVersions?.includes(previous.version));
  assert(usesSharedCourseReader("maths4u-9709-p1", "9709-p1-quadratics"));
  assert(!usesSharedCourseReader("maths4u-9709-p1", "9709-p1-coordinate-geometry"));
  assert(!usesSharedCourseReader("maths4u-9709-p1"));
  const hasModel = (version: string) => studyLayout(topic.lessonId, version)?.study.sections
    .some(section => section.blocks.some(block => block.kind === "inverseReflection"));
  assert(!hasModel(previous.version));
  assert(hasModel(current.version));
  const visible = new Map(current.questions.map(q => [q.id, q.id]));
  const page = squarePublicLesson(topic, visible, { item: "9709-p1-fn-short-022", exam: "9709-p1-fn-exam-017" });
  assert.equal(page.initialUid, "9709-p1-fn-short-022");
  assert.equal(page.initialExamUid, "9709-p1-fn-exam-017");
  assert.equal(page.questions.filter(q => "prompt" in q).length, 2);
});
