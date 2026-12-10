import { test } from "node:test";
import assert from "node:assert/strict";
import { studyLayout } from "../src/lib/authored-study";
import { isExplorerBlock } from "../src/lib/classroom-presentation-model";
import { contentPackage, packageTopic } from "../src/lib/content-package-content";
import { packageTask } from "../src/lib/content-packages";
import { usesSharedCourseReader } from "../src/lib/learning-rollout";
import { usesExamQuestionViewer } from "../src/lib/question-viewer-model";
import { gradeSquare, squareHelp, squareMarkingRows, squarePublicLesson, squarePublicQuestion, squareQuestion } from "../src/lib/square-content";

const previous = contentPackage("9709-p1-trigonometry", "1.0.1");
const current = contentPackage("9709-p1-trigonometry", "1.1.0");
const added = current.questions.slice(previous.questions.length);
const id = (suffix: string) => "9709-p1-trig-" + suffix;

test("Trigonometry retains the exact five lessons, 240 tasks, and 224 SVG placements", () => {
  assert.deepEqual(current.lessons, previous.lessons);
  assert.deepEqual(current.assets, previous.assets);
  const retained = current.questions.slice(0, previous.questions.length);
  assert.deepEqual(retained, previous.questions);
  for (const [i, q] of retained.entries()) {
    assert.deepEqual(packageTask(current, q), packageTask(previous, previous.questions[i]));
  }
  assert.equal(new Set(added.map(q => q.id)).size, 53);
  assert.equal(added.filter(q => q.fields[0]?.type === "choice").length, 33);
  assert.equal(added.filter(q => q.collection === "exam").length, 5);
  assert.equal(added.filter(q => q.collection === "short" && q.fields[0]?.type !== "choice").length, 15);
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
      const expected = String(q.fields[0].expected);
      assert(gradeSquare(question, { answer: expected }).correct, q.id);
      assert(!gradeSquare(question, { answer: "99999" }).correct, q.id);
      assert(!gradeSquare(question, {}).correct, q.id);
    }
  }
  function grading(suffix: string, answer: string) {
    const q = added.find(q => q.id === id(suffix))!;
    const lesson = current.lessons.find(l => l.key === q.lesson)!;
    return gradeSquare(squareQuestion(q.id, lesson.id, current.version), { answer }).correct;
  }
  assert(grading("short-001", "sqrt(3)/2-sqrt(2)/2"));
  assert(!grading("short-001", "0.159"));
  assert(grading("short-006", "[-3,7)"));
  assert(!grading("short-006", "[-3,7]"));
  assert(grading("short-010", "7-2*u*(4*u)"));
  assert(grading("short-019", "{360,180,0}"));
  assert(!grading("short-019", "{0,180}"));
  assert(grading("short-024", "{13*pi/24,pi/24}"));
  assert(grading("short-029", "x=2*pi or x=0 or x=4*pi/3 or x=2*pi/3"));
  assert(!grading("short-029", "{0,2*pi/3,4*pi/3}"));
});

test("the model and viewer are available in the new chapter edition and keep legacy question links", () => {
  const topic = packageTopic("orig_trigonometry_ratios", current.version)!;
  assert(usesExamQuestionViewer(topic));
  assert(topic.compatibleVersions?.includes(previous.version));
  assert(usesSharedCourseReader("maths4u-9709-p1", current.key));
  assert(!usesSharedCourseReader("maths4u-9709-p1", "9709-p1-binomial-expansion"));
  const blocks = (version: string) => studyLayout(topic.lessonId, version)!.study.sections.flatMap(s => s.blocks);
  assert(!blocks(previous.version).some(block => block.kind === "unitCircle"));
  assert(blocks(current.version).some(block => block.kind === "unitCircle" && isExplorerBlock(block)));
  const item = "M4U-9709-P1-TR-CHECK-RATIOS-1-0";
  const exam = id("exam-001");
  const page = squarePublicLesson(topic, new Map(current.questions.map(q => [q.id, q.id])), { item, exam });
  assert.equal(page.initialUid, item);
  assert.equal(page.initialExamUid, exam);
  assert.equal(page.questions.filter(q => "prompt" in q).length, 2);
});
