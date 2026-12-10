import { test } from "node:test";
import assert from "node:assert/strict";
import { packageTopic } from "../src/lib/content-package-content";
import { isExamQuestion, usesExamQuestionViewer } from "../src/lib/question-viewer-model";
import { questionsForTopic, squarePublicLesson, squarePublicQuestion } from "../src/lib/square-content";

test("the Further Mechanics viewer projects one selected exam question and its existing marks", () => {
  const topic = packageTopic("fm_equilibrium_moments")!;
  const source = questionsForTopic(topic.key, topic.version);
  const exams = source.filter(isExamQuestion);
  const requested = exams.find((q, i) => i > 0 && q.parts && q.parts.length > 1)!;
  assert(requested);
  const visible = new Map(source.map(q => [q.id, q.id]));
  const lesson = squarePublicLesson(topic, visible, { exam: requested.id });
  assert.equal(lesson.initialExamUid, requested.id);
  assert.equal(squarePublicLesson(topic, visible).initialExamUid, undefined);
  assert.deepEqual(lesson.questions.filter(isExamQuestion).filter(q => "prompt" in q).map(q => q.uid), [requested.id]);
  const projected = squarePublicQuestion(topic, requested.id)!;
  assert.deepEqual(lesson.questions.find(q => q.uid === requested.id), projected);
  assert.equal(projected.partMarks?.reduce((sum, part) => sum + part.marks, 0), requested.marks);
  assert(!Object.keys(projected).some(key => /solution|answer|criteria/.test(key)));
});

test("legacy item IDs remain selectable and Further Pure 2 keeps its existing entry point", () => {
  const mechanics = packageTopic("fm_equilibrium_moments")!;
  const source = questionsForTopic(mechanics.key, mechanics.version);
  const visible = new Map(source.map(q => [q.id, q.id]));
  const item = source.filter(isExamQuestion).at(-1)!;
  const lesson = squarePublicLesson(mechanics, visible, { item: item.id, exam: "unknown" });
  assert.equal(lesson.initialUid, item.id);
  assert(lesson.questions.some(q => q.uid === item.id && "prompt" in q));
  visible.delete(item.id);
  const filtered = squarePublicLesson(mechanics, visible, { exam: item.id });
  assert(filtered.questions.every(q => q.uid !== item.id));

  const further = packageTopic("fp2_hyperbolic_exponential")!;
  assert.equal(usesExamQuestionViewer(further), false);
  const paper = questionsForTopic(further.key, further.version).find(isExamQuestion)!;
  const projected = squarePublicQuestion(further, paper.id)!;
  assert.equal(projected.uid, paper.id);
  assert(projected.manual);
  assert(projected.prompt.includes("katex"));
});
