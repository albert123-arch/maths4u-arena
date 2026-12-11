import assert from "node:assert/strict";
import test from "node:test";
import { studyLayout, studyPaperForPrint, studyPaperSolutions } from "../src/lib/authored-study";
import { contentPackage, packageTopic } from "../src/lib/content-package-content";
import { packageTask } from "../src/lib/content-packages";

const key = "0862-s9-checkpoint-review";
const root = "lower-0862-s9-checkpoint-";
const before = contentPackage(key, "1.0.0");
const current = contentPackage(key, "1.1.0");
const spiral = contentPackage(key, "1.2.0");

test("both Checkpoint lessons retain their topics, earlier sections and immutable question records", () => {
  assert.equal(before.questions.length, 96);
  assert.deepEqual(current.lessons, before.lessons);
  assert.deepEqual(current.questions.slice(0, before.questions.length), before.questions);
  assert.equal(current.questions.length, 99);
  for (const { id } of before.lessons) {
    const previous = studyLayout(id, before.version, false)!.study;
    const next = studyLayout(id, current.version, false)!.study;
    assert.deepEqual(next.sections.slice(0, -1), previous.sections);
    assert.equal(next.sections.at(-1)?.id, "checkpoint-written-practice");
    assert.equal(next.sections.at(-1)?.requirementStatus, "optional");
    assert.equal(packageTopic(id)!.version, spiral.version);
    assert.deepEqual(studyPaperForPrint(id, spiral.version), studyPaperForPrint(id, current.version));
    assert.equal(studyPaperForPrint(id, before.version), undefined);
  }
  for (const question of current.questions.slice(before.questions.length)) {
    assert(!before.questions.some(previous => previous.prompt_html === question.prompt_html));
    const part = packageTask(current, question).parts[0];
    assert.equal(part.kind, "MANUAL");
    assert.equal(part.maxPoints, question.marks);
  }
});

test("both printable papers have matching marks and safe statements with gated, per-part guidance", () => {
  for (const [suffix, number, minutes, marks, sizes] of [
    ["no-calculator", 1, 20, 17, [3, 5, 5, 4]],
    ["calculator", 2, 16, 13, [4, 4, 5]],
  ] as const) {
    const id = root + suffix;
    const section = studyLayout(id, current.version, false)!.study.sections.at(-1)!;
    const block = section.blocks[0];
    assert(block.kind === "paperTest" && block.gated);
    const print = studyPaperForPrint(id, current.version)!;
    assert.equal(print.paperNumber, number);
    assert.equal(print.minutes, minutes);
    assert.deepEqual(print.questions.map(q => q.marks), sizes);
    assert.equal(print.questions.reduce((sum, q) => sum + q.marks, 0), marks);
    assert.equal(print.questions.filter(q => before.questions.some(previous => previous.id === q.id)).length, 2);
    assert.deepEqual(block.questions.map(({ solution, ...question }) => {
      assert.equal(solution, "");
      return question;
    }), print.questions);
    const solutions = studyPaperSolutions(id, block.id, current.version)!;
    assert.deepEqual(Object.keys(solutions), print.questions.map(q => q.id));
    assert.equal(studyPaperSolutions(id, "checkpoint-practice-paper-" + (number === 1 ? 2 : 1), current.version), undefined);
    assert.equal(studyPaperSolutions(id, block.id, before.version), undefined);
    assert.doesNotMatch(JSON.stringify([print, solutions]), /katex-error/);
    assert(Object.values(solutions).every(row => row.solution && row.marking));
    if (number === 1) {
      assert.match(print.questions.at(-1)!.question, /checkpoint-coordinate-grid.svg/);
      assert.match(solutions[print.questions.at(-1)!.id].solution, /gradien/);
    } else {
      assert.match(solutions[print.questions[0].id].solution, /55.42/);
      assert.match(solutions[print.questions[1].id].solution, /374.4/);
      assert.match(solutions[print.questions[2].id].marking!, /smaller/);
    }
  }
});
