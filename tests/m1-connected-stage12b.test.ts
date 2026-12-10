import assert from "node:assert/strict";
import { test } from "node:test";
import { gradeStudyCheck, studyLayout } from "../src/lib/authored-study";
import { atwood, constraintChange, liftLoads, lowerPulley, movablePulley, tableAndHanger,
  threeBodies, tow, train, twoFaces } from "../src/lib/connected-lab-model";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { contentPackage, contentPackageVersions, packageTopic } from "../src/lib/content-package-content";
import { packageTask } from "../src/lib/content-packages";
import { gradeSquare, squareHelp, squareMarkingRows, squarePublicQuestion, squareQuestion } from "../src/lib/square-content";

const latest = "1.3.0";
const previous = "1.2.0";
const ids = ["forces_force_models", "dyn_connections", "dyn_pulleys", "dyn_vertical"].map(name => "orig_9709_m1_" + name);

for (const [key, retained, additions, lessons] of [
  ["forces-and-equilibrium", 172, 3, ["force_models"]],
  ["newtons-laws", 136, 95, ["connections", "pulleys", "vertical"]],
] as const) {
  test(`${key} preserves earlier versions and validates all Connected Particles items`, async () => {
    const packageKey = "9709-m1-" + key;
    const before = contentPackage(packageKey, previous);
    const after = contentPackage(packageKey, latest);
    assert.deepEqual(contentPackageVersions(packageKey).map(p => p.version), [latest, previous, "1.1.0", key === "newtons-laws" ? "1.0.1" : "1.0.2"]);
    assert.deepEqual(before.lessons, after.lessons);
    assert.equal(before.questions.length, retained);
    assert.equal(after.questions.length, retained + additions);
    assert.deepEqual(after.assets?.slice(0, before.assets?.length ?? 0) ?? [], before.assets ?? []);
    await readPackageAssets(after);
    for (const [index, original] of before.questions.entries()) {
      assert.deepEqual(packageTask(after, after.questions[index]), packageTask(before, original));
    }
    for (const question of after.questions.slice(retained)) {
      assert((lessons as readonly string[]).includes(question.lesson));
      const lessonId = after.lessons.find(lesson => lesson.key === question.lesson)!.id;
      const topic = packageTopic(lessonId, latest)!;
      assert(topic.compatibleVersions?.includes(previous));
      const source = squareQuestion(question.id, lessonId, latest);
      const shown = squarePublicQuestion(topic, question.id)!;
      const solution = squareHelp(source, "solution");
      for (const text of [shown.prompt, JSON.stringify(shown.fields), squareHelp(source, "hint"), solution]) {
        assert.doesNotMatch(text, /katex-error/, question.id);
      }
      for (const asset of after.assets?.filter(a => a.question_uid === question.id) ?? []) {
        assert((asset.role === "STATEMENT" ? shown.prompt : solution).includes(asset.file_id));
        if (asset.role === "SOLUTION") assert(!shown.prompt.includes(asset.file_id));
      }
      if (question.collection === "exam") {
        assert(shown.manual);
        assert(packageTask(after, question).parts.every(part => part.kind === "MANUAL"));
        assert.equal(squareMarkingRows(source).reduce((sum, row) => sum + row.marks, 0), question.marks);
      } else {
        assert(gradeSquare(source, { answer: String(question.fields[0].expected) }).correct, question.id);
        assert(!gradeSquare(source, { answer: "99999" }).correct, question.id);
        assert(!gradeSquare(source, {}).correct, question.id);
      }
    }
  });
}

test("all twelve modules and eighteen diagnostics use existing routes, with movable pulleys optional", () => {
  let diagnosticCount = 0;
  let moduleCount = 0;
  let multipartCount = 0;
  const labs = new Set<string>();
  for (const id of ids) {
    const before = studyLayout(id, previous)!;
    const after = studyLayout(id, latest)!;
    assert.deepEqual(after.study.sections.slice(0, before.study.sections.length), before.study.sections);
    assert.deepEqual(after.examples.slice(0, before.examples.length), before.examples);
    const modules = after.study.sections.filter(section => section.id.startsWith("arena9709m1-ch05-module-"));
    moduleCount += modules.length;
    for (const section of modules) {
      const explorer = section.blocks.find(block => block.kind === "connectedLab");
      assert(explorer?.kind === "connectedLab");
      labs.add(explorer.lab);
      if (explorer.lab === "movable-pulley") assert.equal(section.requirementStatus, "optional");
    }
    const diagnostics = after.study.extraPractice?.filter(check => check.id.includes("ch05-diagnostic-")) ?? [];
    diagnosticCount += diagnostics.length;
    for (const check of diagnostics.filter(c => c.fields.length > 1)) {
      multipartCount++;
      assert.equal(new Set(check.fields.map(f => f.key)).size, check.fields.length);
      assert.equal(gradeStudyCheck(id, check.id, { [check.fields[0].key]: "0" }, latest)?.status, "format");
    }
    const errors = JSON.stringify(after).match(/katex-error[^>]{0,250}/g);
    assert.equal(errors, null, `${id}: ${errors?.join("; ")}`);
  }
  assert.equal(diagnosticCount, 18);
  assert.equal(multipartCount, 3);
  assert.equal(moduleCount, 12);
  assert.equal(labs.size, 9);
});

const near = (actual: number, expected: number) => assert(Math.abs(actual - expected) < 1e-8, `${actual} ≈ ${expected}`);

test("system forces, road slopes, separate strings and static limits satisfy Newton's equations", () => {
  const normal = tow(8, 5, 60, 8, 3, 0, true);
  near(normal.acceleration!, 49 / 13);
  near(normal.connector, 5 * 49 / 13 + 3);
  const slack = tow(8, 5, -100, 8, 3, 0, true);
  assert.equal(slack.acceleration, null);
  assert.equal(slack.connector, 0);
  assert.notEqual(slack.frontAcceleration, slack.rearAcceleration);
  assert(tow(8, 5, -100, 8, 3, 0, false).connector < 0);
  assert.deepEqual(train([8, 5, 4], [8, 3, 2], 64, 0), { acceleration: 3, couplings: [32, 14], downsidePerKg: 0 });
  assert.deepEqual(atwood(5, 5), { acceleration: 0, tension: 50 });
  const hanging = tableAndHanger(10, 4, 0.4, 0);
  assert.equal(hanging.acceleration, 0);
  assert.equal(hanging.status, "Limiting equilibrium");
  assert.equal(tableAndHanger(4, 10, 2, 0, -1).acceleration, null);
  const faces = twoFaces(10, 10, 30, 30, 0.4, 0.4);
  assert.equal(faces.acceleration, 0);
  assert(faces.interval && faces.interval[0] < faces.tension && faces.tension < faces.interval[1]);
  assert.equal(lowerPulley(10, 4, 30, 0, 0, 0).acceleration, null);
  const third = threeBodies(4, 6, 9, 0.1, false);
  near(third.first - 40, 4 * third.acceleration);
  near(90 - third.second, 9 * third.acceleration);
  assert.notEqual(third.first, third.second);
  assert.deepEqual(liftLoads(100, 30, 20, 0), { acceleration: -10, interLoad: 0, floor: 0 });
  const movable = movablePulley(12, 3);
  near(movable.freeAcceleration, -2 * movable.supportedAcceleration);
  near(120 - 2 * movable.tension, 12 * movable.supportedAcceleration);
});

test("constraint changes transfer motion only as the selected event permits", () => {
  const floor = constraintChange(8, 9, 0.2, 2, 7, "floor", 0.6, 0);
  const t = floor.eventTime!;
  const before = floor.at(t - 1e-9), after = floor.at(t);
  assert.equal(floor.phaseEvent, "Floor impact");
  near(before.a.velocity, after.a.velocity);
  near(after.b.position, 2);
  assert(before.b.velocity > 0);
  assert.equal(after.b.velocity, 0);
  assert.equal(after.tension, 0);
  const cut = constraintChange(8, 9, 0.2, 2, 7, "cut", 0.6, 0);
  assert.equal(cut.phaseEvent, "String cut");
  near(cut.at(0.6).a.velocity, cut.at(0.6).b.velocity);
  assert.notEqual(cut.at(0.6).a.acceleration, cut.at(0.6).b.acceleration);
  const cutWithEarlyStop = constraintChange(15, 40, 2, 2, 7, "cut", 0.6, 0);
  const landing = cutWithEarlyStop.at(cutWithEarlyStop.duration);
  assert.equal(landing.a.velocity, 0);
  assert.equal(landing.b.velocity, 0);
  assert.equal(landing.b.position, 2);
  const surface = constraintChange(8, 9, 0.2, 2, 7, "surface", 0.6, 0);
  assert.equal(surface.phaseEvent, "Surface changes");
  near(surface.at(surface.eventTime! - 1e-9).a.position, surface.at(surface.eventTime!).a.position);
  assert(surface.at(surface.eventTime!).tension > 0);
  const pulley = constraintChange(8, 9, 0.2, 4, 1, "floor", 0.6, 0);
  assert.equal(pulley.phaseEvent, "Pulley reached");
  near(pulley.at(pulley.duration).a.position, 1);
  assert.equal(constraintChange(10, 1, 2, 3, 5, "floor", 0.6, 0).eventTime, undefined);
});
