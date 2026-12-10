import { test } from "node:test";
import assert from "node:assert/strict";
import { studyLayout } from "../src/lib/authored-study";
import { contentPackage, packageTopic } from "../src/lib/content-package-content";
import { packageTask } from "../src/lib/content-packages";
import { usesSharedCourseReader } from "../src/lib/learning-rollout";
import { usesExamQuestionViewer } from "../src/lib/question-viewer-model";
import { gradeSquare, squarePublicLesson, squarePublicQuestion, squareQuestion } from "../src/lib/square-content";

const previous = contentPackage("9709-p1-quadratics", "1.0.0");
const current = contentPackage("9709-p1-quadratics", "1.1.0");
const additions = current.questions.slice(previous.questions.length);

test("the Quadratics edition leaves all five lessons and 240 task payloads byte-identical", () => {
  assert.deepEqual(current.lessons, previous.lessons);
  const retained = current.questions.slice(0, previous.questions.length);
  assert.deepEqual(retained, previous.questions);
  for (const [index, question] of retained.entries()) {
    assert.deepEqual(packageTask(current, question), packageTask(previous, previous.questions[index]));
  }
  assert.equal(new Set(additions.map(q => q.id)).size, 41);
  assert.equal(additions.filter(q => q.fields[0]?.type === "choice").length, 29);
  assert.equal(additions.filter(q => q.collection === "exam").length, 5);
});

test("the reviewed questions keep exact answers and written subpart marks", () => {
  for (const q of additions) {
    const lesson = current.lessons.find(l => l.key === q.lesson)!;
    const topic = packageTopic(lesson.id, current.version)!;
    const dto = squarePublicQuestion(topic, q.id)!;
    assert.doesNotMatch(dto.prompt, /katex-error/);
    if (q.collection === "exam") {
      assert(dto.manual);
      assert.equal(packageTask(current, q).parts[0].kind, "MANUAL");
      assert.equal(dto.partMarks!.reduce((sum, part) => sum + part.marks, 0), q.marks);
      continue;
    }
    const [field] = q.fields;
    const question = squareQuestion(q.id, topic.key, current.version);
    assert.equal(gradeSquare(question, { answer: String(field.expected) }).correct, true, q.id);
    assert.equal(gradeSquare(question, { answer: "999999" }).correct, false, q.id);
    assert.equal(gradeSquare(question, {}).correct, false, q.id);
  }

  const short = (id: string, input: string) => {
    const q = additions.find(q => q.id === "9709-p1-qdr-s-" + id)!;
    const lesson = current.lessons.find(l => l.key === q.lesson)!;
    return gradeSquare(squareQuestion(q.id, lesson.id, current.version), { answer: input }).correct;
  };
  assert(short("003", "1.08618"));
  assert(!short("003", "1.08"));
  assert(short("007", "2, -1.5"));
  assert(!short("007", "2"));
  assert(!short("016", "(-inf,6]"));
  assert(!short("020", "(-1/3,inf)"));
  assert(short("029", "(5,2);(2,5)"));
  assert(!short("029", "(5,2)"));
});

test("only the Quadratics chapter gains the shared reader and the new explorer is edition specific", () => {
  const topic = packageTopic("orig_quadratics_completing_square", current.version)!;
  assert(usesExamQuestionViewer(topic));
  assert(!usesSharedCourseReader("maths4u-9709-p1", "9709-p1-functions"));
  assert(!usesSharedCourseReader("maths4u-9709-p1"));
  const hasExplorer = (version: string) => studyLayout(topic.lessonId, version)?.study.sections
    .some(section => section.blocks.some(block => block.kind === "parabola"));
  assert(!hasExplorer(previous.version));
  assert(hasExplorer(current.version));
  assert(topic.compatibleVersions?.includes(previous.version));
  const visible = new Map(current.questions.map(q => [q.id, q.id]));
  const selected = squarePublicLesson(topic, visible, { item: "9709-p1-qdr-c-007", exam: "9709-p1-qdr-e-002" });
  assert.equal(selected.initialUid, "9709-p1-qdr-c-007");
  assert.equal(selected.initialExamUid, "9709-p1-qdr-e-002");
  assert.equal(selected.questions.filter(q => "prompt" in q).length, 2);
});
