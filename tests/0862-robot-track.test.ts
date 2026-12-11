import assert from "node:assert/strict";
import test from "node:test";
import { robotSpeeds, robotStarts, robotTrackModel } from "../src/lib/0862-robot-track-model";
import { gradeStudyCheck, studyLayout } from "../src/lib/authored-study";
import { isExplorerBlock } from "../src/lib/classroom-presentation-model";
import { contentPackage } from "../src/lib/content-package-content";
import { packageTask } from "../src/lib/content-packages";

const key = "0862-s8-sequences-graphs";
const topic = "lower-0862-s8-straight-lines";

test("each control combination matches the two position rules up to the finish", () => {
  for (const start of robotStarts) {
    for (const speed of robotSpeeds) {
      const model = robotTrackModel(start, speed);
      const matchingRows = model.rows.filter(row => row.a === row.b);
      assert.equal(matchingRows.length, speed === 1 ? 0 : 1);
      assert.equal(model.rows[0].a, start);
      for (const { time, a, b } of model.rows) {
        const position = start + time * speed;
        assert.equal(a, position > 10 ? null : position);
        assert.equal(b, 5 + time);
      }
      const [lineA, lineB] = model.plot.series;
      assert.equal((lineA[1][1] - lineA[0][1]) / (lineA[1][0] - lineA[0][0]), speed);
      assert.deepEqual(lineB, [[0, 5], [5, 10]]);
      assert.deepEqual(model.plot.points, matchingRows.map(row => [row.time, row.b]));
      assert.equal(model.outcome, !matchingRows.length ? "no" : matchingRows[0].b === 10 ? "finish" : "before");
    }
  }
  assert.deepEqual(robotTrackModel(1, 2).meeting, [4, 9]);
  assert.deepEqual(robotTrackModel(0, 2).meeting, [5, 10]);
  assert.deepEqual(robotTrackModel(2, 3).meeting, [1.5, 6.5]);
});

test("the versioned gradient section adds the lab, links and a checkpoint with exact feedback", () => {
  const old = studyLayout(topic, "1.0.0")!.study.sections;
  const current = studyLayout(topic, "1.1.0")!.study.sections;
  assert.deepEqual(current.slice(1), old.slice(1));
  assert.deepEqual(current[0].blocks.slice(0, old[0].blocks.length), old[0].blocks);
  const lab = current[0].blocks.find(block => block.kind === "robotTrackLab")!;
  assert(isExplorerBlock(lab));
  assert.equal(current[0].practiceLinks?.length, 4);
  assert(current[0].studyLinks?.some(link => link.href.endsWith("/lower-0862-s7-rate-graphs#stopped")));
  const id = "s1-robot-transfer";
  for (const answer of ["3", "3.0", "12/4"]) {
    assert.equal(gradeStudyCheck(topic, id, answer, "1.1.0")?.status, "correct");
  }
  assert.match(gradeStudyCheck(topic, id, "1/3", "1.1.0")?.feedback ?? "", /divide the change in distance/);
  assert.match(gradeStudyCheck(topic, id, "12", "1.1.0")?.feedback ?? "", /change in one second/);
});

test("the eight authored written tasks have new IDs, fresh variants and complete marking criteria", () => {
  const previous = contentPackage(key, "1.0.0");
  const current = contentPackage(key, "1.1.0");
  assert.deepEqual(current.lessons, previous.lessons);
  assert.deepEqual(current.questions.slice(0, previous.questions.length), previous.questions);
  const added = current.questions.slice(previous.questions.length);
  assert.equal(added.length, 8);
  assert.equal(new Set(added.map(question => question.family_uid)).size, 4);
  const prompts = new Set(current.questions.map(question => question.prompt_html));
  assert.equal(prompts.size, current.questions.length);
  for (const question of added) {
    assert.equal(question.lesson, "straight-lines");
    assert.equal(question.fields.length, 0);
    assert.equal(question.parts[0].marking_criteria.reduce((sum, entry) => sum + entry.marks, 0), question.marks);
    assert(added.some(fresh => fresh.id !== question.id && fresh.family_uid === question.family_uid));
    assert.equal(packageTask(current, question).parts[0].kind, "MANUAL");
  }
});
