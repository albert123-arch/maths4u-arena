import assert from "node:assert/strict";
import { test } from "node:test";
import study from "../content/original/9709-m1/power-stage12b-study.json";
import { gradeStudyCheck, studyLayout, studyRevision } from "../src/lib/authored-study";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { contentPackage, contentPackageVersions, packageTopic } from "../src/lib/content-package-content";
import { packageTask } from "../src/lib/content-packages";
import { averagePower, vehiclePower } from "../src/lib/m1-power-model";
import { usesExamQuestionViewer } from "../src/lib/question-viewer-model";
import { gradeSquare, squareHelp, squareMarkingRows, squarePublicQuestion, squareQuestion } from "../src/lib/square-content";

const key = "9709-m1-energy-work-power", previous = "1.1.0", current = "1.2.0";
const lesson = "orig_9709_m1_energy_power", prefix = "arena9709m1-ch09-";

test("the Power edition keeps earlier lesson and task versions and validates every new question", async () => {
  const before = contentPackage(key, previous), after = contentPackage(key, current);
  assert.deepEqual(contentPackageVersions(key).map(p => p.version), [current, previous, "1.0.1"]);
  assert.deepEqual(after.lessons, before.lessons);
  assert.deepEqual(after.assets, before.assets);
  assert.equal(before.questions.length, 139);
  assert.equal(after.questions.length, 165);
  await readPackageAssets(after);
  for (const [i, original] of before.questions.entries()) assert.deepEqual(packageTask(after, after.questions[i]), packageTask(before, original));
  const topic = packageTopic(lesson, current)!;
  assert(topic.compatibleVersions?.includes(previous) && usesExamQuestionViewer(topic));
  const counts = { choice: 0, short: 0, written: 0 };
  for (const q of after.questions.slice(139)) {
    assert.equal(q.lesson, "power");
    const source = squareQuestion(q.id, lesson, current);
    const view = squarePublicQuestion(topic, q.id)!;
    assert.doesNotMatch(view.prompt + JSON.stringify(view.fields) + squareHelp(source, "hint") + squareHelp(source, "solution"), /katex-error/, q.id);
    if (q.collection === "exam") {
      counts.written++;
      assert(view.manual);
      assert(packageTask(after, q).parts.every(part => part.kind === "MANUAL"));
      assert.equal(squareMarkingRows(source).reduce((sum, row) => sum + row.marks, 0), q.marks);
    } else {
      counts[q.fields[0].type === "choice" ? "choice" : "short"]++;
      assert(gradeSquare(source, Object.fromEntries(q.fields.map(f => [f.key, String(f.expected)]))).correct, q.id);
      assert(!gradeSquare(source, {}).correct, q.id);
      assert(!gradeSquare(source, Object.fromEntries(q.fields.map(f => [f.key, "123456"]))).correct, q.id);
    }
  }
  assert.deepEqual(counts, { choice: 8, short: 12, written: 6 });
});

test("three explorer modules extend Power without changing the four other authored lessons", () => {
  const before = studyLayout(lesson, previous)!, after = studyLayout(lesson, current)!;
  assert.deepEqual(after.study.sections.slice(0, before.study.sections.length), before.study.sections);
  assert.deepEqual(after.examples.slice(0, before.examples.length), before.examples);
  const modules = after.study.sections.slice(before.study.sections.length);
  assert.equal(modules.length, 3);
  assert.deepEqual(modules.flatMap(section => section.blocks.flatMap(b => b.kind === "powerLab" ? [b.lab] : [])),
    ["average", "vehicle", "balance"]);
  const authored = study[lesson];
  const checks = [...authored.extraPractice, ...authored.sections.flatMap(s => s.blocks.filter(b => b.kind === "check"))];
  assert.equal(checks.length, 6);
  for (const check of checks) {
    assert(check.id && check.fields);
    assert.equal(gradeStudyCheck(lesson, check.id, check.fields[0].expected, current)?.status, "correct", check.id);
    assert.equal(gradeStudyCheck(lesson, check.id, check.fields[0].expected, previous), undefined);
  }
  const summary = studyRevision(lesson, current)!;
  assert.match(summary.body, /<table>/);
  assert.doesNotMatch(JSON.stringify([after, summary]), /katex-error/);
  for (const name of ["work_done", "kinetic_potential_energy", "energy_principle", "energy_in_stages"]) {
    const id = "orig_9709_m1_energy_" + name;
    assert.deepEqual(studyLayout(id, current), studyLayout(id, previous));
    assert.deepEqual(studyRevision(id, current), studyRevision(id, previous));
  }
});

test("each authored short-answer key agrees with an independent calculation and honours W, kW and kJ", () => {
  const degree = (sine: number) => Math.asin(sine) * 180 / Math.PI;
  const cart = vehiclePower(500, 9000, 18, 640, 0).instant!;
  const downhill = vehiclePower(1000, 3200, 8, 400, degree(-1 / 25)).instant!;
  const ledger = vehiclePower(600, 19200, 10, 300, degree(1 / 12)).instant!;
  const values = [
    [averagePower(4, 25, 0, 10).average], [19 * 45], [(180 * 10 * 8 + 6000) / 12], [480 / 48],
    [cart.driving, cart.acceleration], [15600 / 13 - 720 * 10 / 18 - 720 / 2],
    [900 * 10 / 30, (900 * 10 / 30) * 8], [downhill.acceleration], [750 * 10 * 24 / 60000],
    [ledger.kineticPower / 1000], [(1000 * 10 / 20 - 180) * 15], [13600 / (300000 / 600 + 750 * 10 / 25)],
  ];
  for (const [index, expected] of values.entries()) {
    const id = prefix + "short-" + String(index + 1).padStart(3, "0");
    const q = contentPackage(key, current).questions.find(item => item.id === id)!;
    const response = Object.fromEntries(q.fields.map((f, i) => [f.key, String(expected[i])]));
    assert(gradeSquare(squareQuestion(id, lesson, current), response).correct, id);
  }
  const average = squareQuestion(prefix + "short-001", lesson, current);
  assert(gradeSquare(average, { power: "20/7 kW" }).correct);
  assert(gradeSquare(average, { power: "2.86" }).correct);
  assert(!gradeSquare(average, { power: "2.86 W" }).correct);
  assert(!gradeSquare(average, { power: "-2.86 kW" }).correct);
  assert(gradeSquare(squareQuestion(prefix + "short-002", lesson, current), { work: "855 kJ" }).correct);
  assert(gradeSquare(squareQuestion(prefix + "short-003", lesson, current), { power: "1700 W" }).correct);
});

const near = (a: number, b: number) => assert(Math.abs(a - b) < 1e-8, `${a} ≈ ${b}`);

test("vehicle calculations distinguish engine force, net force, steady speed and model boundaries", () => {
  assert.deepEqual(averagePower(18000, 20, 6000, 40), {
    firstWork: 360000, secondWork: 240000, work: 600000, time: 60, average: 10000,
  });
  assert.throws(() => averagePower(0, 0, 0, 0));
  const accelerating = vehiclePower(800, 12000, 20, 400, 0);
  near(accelerating.instant!.driving, 600);
  near(accelerating.instant!.resultant, 200);
  near(accelerating.instant!.acceleration, .25);
  near(accelerating.steadySpeed!, 30);
  const balanced = vehiclePower(800, 12000, 30, 400, 0);
  near(balanced.instant!.acceleration, 0);
  assert(vehiclePower(800, 12000, 35, 400, 0).instant!.acceleration < 0);
  assert.equal(vehiclePower(800, 12000, 0, 400, 0).instant, null);
  assert.equal(vehiclePower(800, 12000, 10, 400, -10).steadySpeed, null);
  assert(vehiclePower(800, 0, 10, 400, -10).instant!.acceleration > 0);
  const exactOpposition = vehiclePower(800, 0, 10, 400, -Math.asin(.05) * 180 / Math.PI);
  assert.equal(exactOpposition.everyPositiveSpeed, true);
  near(exactOpposition.instant!.acceleration, 0);
  assert.throws(() => vehiclePower(0, 12000, 10, 400, 0));
  for (const angle of [-15, -3, 0, 3, 15]) {
    for (const speed of [1, 5, 20, 32]) {
      const v = vehiclePower(800, 12000, speed, 400, angle).instant!;
      near(v.kineticPower + v.potentialPower + v.dissipatedPower, 12000);
      near(v.acceleration * 800, v.driving - 400 - 8000 * Math.sin(angle * Math.PI / 180));
    }
  }
});
