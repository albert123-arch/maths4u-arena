import assert from "node:assert/strict";
import test from "node:test";
import { studyCheckSolution, studyExampleSolution, studyLayout } from "../src/lib/authored-study";
import { classroomLessonSlides } from "../src/lib/classroom-presentation";
import { classroomQuestionSlides } from "../src/lib/classroom-presentation-model";
import { packageTopic } from "../src/lib/content-package-content";
import { questionsForTopic } from "../src/lib/square-content";

test("Moments assembles a 40-minute classroom sequence from the published lesson resources", () => {
  const topic = packageTopic("fm_equilibrium_moments")!;
  const layout = studyLayout(topic.lessonId, topic.version, false)!;
  const homework = questionsForTopic(topic.key, topic.version).find(question => question.collection === "exam")!;
  const slides = classroomLessonSlides(topic.summary, layout, {
    question: { taskId: "fixture-task", versionId: "fixture-version", title: homework.title },
    href: topic.path + "?exam=" + homework.id + "#challenge",
  }, topic.path + "#practice");

  assert.deepEqual(slides.filter(slide => slide.minutes).map(slide => slide.title), [
    "Learning objectives", "Short explanation", "Explore the model", "Worked example",
    "Stop and think", "Independent practice", "Homework",
  ]);
  assert.equal(slides.reduce((sum, slide) => sum + (slide.minutes ?? 0), 0), 40);
  assert(slides.some(slide => slide.kind === "explorer" && slide.block.kind === "mechanics" && slide.block.exploration === "moment"));
  const example = slides.find(slide => slide.id === "example")!;
  assert(example.kind === "text" && example.html === layout.examples[0].question);
  assert.equal(layout.examples[0].steps, undefined);

  const solutions = slides.filter(slide => slide.kind === "solution");
  assert.equal(solutions.length, 4);
  assert(solutions.every(slide => !Object.hasOwn(slide, "html")));
  const exampleSteps = studyExampleSolution(topic.lessonId, 0, topic.version);
  assert(exampleSteps?.length);
  assert(solutions.some(slide => slide.source.kind === "check" &&
    studyCheckSolution(topic.lessonId, slide.source.ref, topic.version)?.includes("katex")));
  assert(!JSON.stringify(slides).includes(exampleSteps[0]));
});

test("selected classroom question pairs preserve order and immutable version references", () => {
  const questions = [{ taskId: "second", versionId: "v2", title: "Second" }, { taskId: "first", versionId: "v1", title: "First" }];
  const slides = questions.flatMap((question, index) => classroomQuestionSlides(question, "Question " + (index + 1)));
  assert.deepEqual(slides.map(slide => slide.id), ["second", "second-solution", "first", "first-solution"]);
  assert.deepEqual(slides.map(slide => slide.kind), ["question", "solution", "question", "solution"]);
  for (const slide of slides) {
    assert(!Object.hasOwn(slide, "html"));
    if (slide.kind === "solution") {
      assert(slide.source.kind === "question");
      assert.equal(slide.source.question.versionId, slide.id.startsWith("second") ? "v2" : "v1");
    }
  }
});
