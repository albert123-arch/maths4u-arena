import assert from "node:assert/strict";
import { test } from "node:test";
import { gradeStudyCheck, studyLayout } from "../src/lib/authored-study";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { contentPackage, contentPackageVersions, packageTopic } from "../src/lib/content-package-content";
import { packageTask } from "../src/lib/content-packages";
import { changeSurface, contactResultant, equilibriumRange, frictionDriveCoast, frictionIncline,
  roughWire, uphillAndReturn, wireRanges } from "../src/lib/friction-lab-model";
import { gradeSquare, squareHelp, squareMarkingRows, squarePublicQuestion, squareQuestion } from "../src/lib/square-content";

const version = "1.2.0";
const oldVersion = "1.1.0";
const rough = "orig_9709_m1_forces_rough_equilibrium";
const ranges = "orig_9709_m1_forces_equilibrium_ranges";
const incline = "orig_9709_m1_dyn_incline";

for (const [name, retained, added, lessons] of [
  ["forces-and-equilibrium", 111, 61, ["rough_equilibrium", "equilibrium_ranges"]],
  ["newtons-laws", 97, 39, ["incline"]],
] as const) {
  const key = "9709-m1-" + name;
  test(`${name} preserves both previous releases and verifies each Friction task`, async () => {
    const before = contentPackage(key, oldVersion);
    const after = contentPackage(key, version);
    const versions = contentPackageVersions(key).map(pack => pack.version);
    assert.deepEqual(versions.slice(versions.indexOf(version)),
      [version, oldVersion, name === "newtons-laws" ? "1.0.1" : "1.0.2"]);
    assert.deepEqual(before.lessons, after.lessons);
    assert.equal(before.questions.length, retained);
    assert.equal(after.questions.length, retained + added);
    assert.deepEqual(after.assets?.slice(0, before.assets?.length ?? 0) ?? [], before.assets ?? []);
    await readPackageAssets(after);
    for (const [index, original] of before.questions.entries()) {
      assert.deepEqual(packageTask(after, after.questions[index]), packageTask(before, original));
    }
    for (const question of after.questions.slice(retained)) {
      assert((lessons as readonly string[]).includes(question.lesson));
      const id = after.lessons.find(lesson => lesson.key === question.lesson)!.id;
      const topic = packageTopic(id, version)!;
      assert(topic.compatibleVersions?.includes(oldVersion));
      const source = squareQuestion(question.id, id, version);
      const publicQuestion = squarePublicQuestion(topic, question.id)!;
      for (const text of [publicQuestion.prompt, JSON.stringify(publicQuestion.fields), squareHelp(source, "hint"), squareHelp(source, "solution")]) {
        assert.doesNotMatch(text, /katex-error/, question.id);
      }
      if (question.collection === "exam") {
        assert(publicQuestion.manual);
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

test("union grading requires both intervals, correct endpoints and compatible units", () => {
  const question = squareQuestion("arena9709m1-ch04-short-033", rough, version);
  const check = (answer: string) => gradeSquare(question, { answer }).correct;
  assert(check("[0,50] ∪ [250,∞)"));
  assert(check("P>=250 or 0<=P<=50"));
  assert(check(String.raw`0\le P\le 50\cup[250,\infty) N`));
  assert(!check("[0,50) ∪ [250,∞)"));
  assert(!check("[0,50] ∪ (250,∞)"));
  assert(!check("[0,∞)"));
  assert(!check("[0,50] ∪ [250,∞) kg"));
  assert(!check("[0,50] ∪ [0,50]"));
  for (const [answer, expected] of [["36 <= P <= 72 N", "correct"], ["(36,72]", "retry"], ["[36,72] kg", "retry"]]) {
    assert.equal(gradeStudyCheck(ranges, "arena9709m1-ch04-short-014", answer, version)?.status, expected);
  }
});

test("ten Friction modules, eight labs and twelve diagnostics retain previous teaching", () => {
  const prior = studyLayout(incline, oldVersion)!;
  const final = studyLayout(incline, version)!;
  assert.deepEqual(final.study.sections.slice(0, prior.study.sections.length), prior.study.sections);
  assert.deepEqual(final.examples.slice(0, prior.examples.length), prior.examples);
  const topics = [rough, ranges, incline].map(id => studyLayout(id, version)!);
  const modules = topics.flatMap(topic => topic.study.sections.filter(s => s.id.startsWith("arena9709m1-ch04")));
  const labs = modules.flatMap(s => s.blocks.flatMap(b => b.kind === "frictionLab" ? [b.lab] : []));
  assert.equal(modules.length, 10);
  assert.equal(new Set(labs).size, 8);
  assert.equal(topics.flatMap(topic => topic.study.extraPractice ?? []).filter(item => item.id.includes("ch04-diagnostic")).length, 12);
  assert.equal(modules.find(s => s.id.endsWith("-10"))?.requirementStatus, "optional");
  assert.doesNotMatch(JSON.stringify(topics), /katex-error/);
});

test("friction boundaries, wire contact and both motion phases agree with the models", () => {
  assert.equal(frictionIncline(10, 0.4, 0, 40, 0).status, "Limiting equilibrium");
  assert.equal(frictionIncline(10, 0.4, 0, 40, 0).acceleration, 0);
  assert.equal(frictionIncline(10, 0.4, 0, 20, 0, -4).friction, 40);
  assert.equal(frictionIncline(2, 0.4, 0, 250, 75).acceleration, null);
  assert.equal(frictionIncline(2, 0.4, 0, 20, 90).limit, 0);
  assert.equal(frictionIncline(10, 0.4, 0, 0, 0).friction, 0);
  const range = equilibriumRange(10, 0.25, Math.asin(0.6) * 180 / Math.PI, 0)!;
  assert(Math.abs(range.lower - 40) < 1e-9 && Math.abs(range.upper - 80) < 1e-9);
  assert.equal(equilibriumRange(10, 0.1, 75, 90), undefined);
  const wire = wireRanges(5, 2, Math.asin(0.6) * 180 / Math.PI);
  assert(wire.length === 2 && Math.abs(wire[0].upper - 50) < 1e-9 && Math.abs(wire[1].lower - 250) < 1e-9);
  assert.equal(wire[1].upper, Infinity);
  assert(roughWire(5, 2, 300, 37).signedReaction < 0);
  assert.equal(contactResultant(0, 0).angle, null);
  const noReturn = uphillAndReturn(1, 30, 8);
  assert.equal(noReturn.returns, false);
  assert.equal(noReturn.at(noReturn.duration).position, noReturn.top);
  const returns = uphillAndReturn(0.25, 30, 8);
  assert(returns.returns && returns.at(returns.duration).velocity < 0 && returns.at(returns.duration).position === 0);
  const smooth = frictionDriveCoast(10, 0, 40, 2);
  assert.equal(smooth.stop, Infinity);
  assert.equal(smooth.at(2).velocity, smooth.at(smooth.duration).velocity);
  const transition = changeSurface(0.2, 0.6, 12, 8);
  assert(Math.abs(transition.at(transition.switchTime - 1e-8).velocity - transition.at(transition.switchTime).velocity) < 1e-6);
  assert.equal(transition.at(transition.switchTime).position, 8);
  assert.equal(transition.at(transition.switchTime).acceleration, -6);
  assert(changeSurface(1, 0.4, 2, 20).stopsBefore);
});
