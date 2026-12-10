import { test } from "node:test";
import assert from "node:assert/strict";
import { studyLayout } from "../src/lib/authored-study";
import { isExplorerBlock } from "../src/lib/classroom-presentation-model";
import { contentPackage, packageTopic } from "../src/lib/content-package-content";
import { packageTask } from "../src/lib/content-packages";
import { usesSharedCourseReader } from "../src/lib/learning-rollout";
import { usesExamQuestionViewer } from "../src/lib/question-viewer-model";
import { gradeSquare, squareHelp, squareMarkingRows, squarePublicLesson, squarePublicQuestion, squareQuestion } from "../src/lib/square-content";

const previous = contentPackage("9709-m1-kinematics", "1.0.1");
const current = contentPackage("9709-m1-kinematics", "1.1.0");
const added = current.questions.slice(previous.questions.length);
const id = (suffix: string) => "arena9709m1-ch01-" + suffix;

test("Velocity and Acceleration retains the five lessons and 55 original Kinematics tasks", () => {
  assert.deepEqual(current.lessons, previous.lessons);
  assert.equal(previous.questions.length, 55);
  assert(!added.some(q => q.lesson === "variable"));
  const retained = current.questions.slice(0, previous.questions.length);
  assert.deepEqual(retained, previous.questions);
  for (const [i, q] of retained.entries()) {
    assert.deepEqual(packageTask(current, q), packageTask(previous, previous.questions[i]));
  }
  assert.equal(new Set(added.map(q => q.id)).size, 66);
  assert.equal(added.filter(q => q.fields[0]?.type === "choice").length, 39);
  assert.equal(added.filter(q => q.collection === "exam").length, 6);
  assert.equal(added.filter(q => q.collection === "short" && q.fields[0]?.type !== "choice").length, 21);
});

test("each selected MCQ, short answer and written solution renders and keeps its grading policy", () => {
  for (const q of added) {
    const lesson = current.lessons.find(l => l.key === q.lesson)!;
    const topic = packageTopic(lesson.id, current.version)!;
    const question = squareQuestion(q.id, topic.key, current.version);
    const publicQuestion = squarePublicQuestion(topic, q.id)!;
    for (const rendered of [publicQuestion.prompt, JSON.stringify(publicQuestion.fields),
      squareHelp(question, "hint"), squareHelp(question, "solution")]) {
      assert.doesNotMatch(rendered, /katex-error/, q.id);
    }
    if (q.collection === "exam") {
      assert(publicQuestion.manual);
      assert.equal(packageTask(current, q).parts[0].kind, "MANUAL");
      assert.equal(publicQuestion.partMarks?.reduce((sum, p) => sum + p.marks, 0), q.marks);
      assert.equal(squareMarkingRows(question).reduce((sum, p) => sum + p.marks, 0), q.marks);
    } else {
      const expected = Object.fromEntries(q.fields.map(field => [field.key, String(field.expected)]));
      assert(gradeSquare(question, expected).correct, q.id);
      for (const field of q.fields) {
        assert(!gradeSquare(question, { ...expected, [field.key]: "99999" }).correct, q.id);
        const partial = { ...expected };
        delete partial[field.key];
        assert(!gradeSquare(question, partial).correct, q.id);
      }
    }
  }
  function grading(suffix: string, answer: string) {
    const q = added.find(q => q.id === id(suffix))!;
    const lesson = current.lessons.find(l => l.key === q.lesson)!;
    return gradeSquare(squareQuestion(q.id, lesson.id, current.version), { answer }).correct;
  }
  assert(grading("short-003", "-5"));
  assert(!grading("short-003", "5"));
  assert(grading("short-005", "32/13"));
  assert(grading("short-005", "2.46"));
  assert(!grading("short-005", "2.5"));
  assert(grading("short-025", "sqrt(300)"));
  assert(grading("short-025", "17.3"));
  assert(!grading("short-025", "17"));
  assert(grading("short-015", "9"));
  assert(!grading("short-015", "5"));
  const written = squareQuestion(id("exam-007"), "orig_9709_m1_kin_motion", current.version);
  assert.match(written.prompt_html, /moves with velocity/);
  assert.match(written.prompt_html, /Sketch the position–time graph/);
  assert(squareMarkingRows(written).some(row => row.guidance?.includes("method in this part")));
});

test("the model and viewer are available in the new chapter edition and keep legacy question links", () => {
  const topic = packageTopic("orig_9709_m1_kin_constant", current.version)!;
  assert(usesExamQuestionViewer(topic));
  assert(topic.compatibleVersions?.includes(previous.version));
  assert(usesSharedCourseReader("maths4u-9709-m1", current.key));
  assert(!usesSharedCourseReader("maths4u-9709-m1", "9709-m1-energy-work-power", "orig_9709_m1_energy_energy_in_stages"));
  const blocks = (version: string) => studyLayout(topic.lessonId, version)!.study.sections.flatMap(s => s.blocks);
  assert.deepEqual(studyLayout("orig_9709_m1_kin_variable", previous.version),
    studyLayout("orig_9709_m1_kin_variable", current.version));
  assert(!blocks(previous.version).some(block => block.kind === "uniformAcceleration"));
  assert(blocks(current.version).some(block => block.kind === "uniformAcceleration" && isExplorerBlock(block)));
  const item = "M4U-9709-M1-KIN-MOT-01-0";
  const exam = id("exam-007");
  const motion = packageTopic("orig_9709_m1_kin_motion", current.version)!;
  const page = squarePublicLesson(motion, new Map(current.questions.map(q => [q.id, q.id])), { item, exam });
  assert.equal(page.initialUid, item);
  assert.equal(page.initialExamUid, exam);
  assert.equal(page.questions.filter(q => "prompt" in q).length, 2);
});
