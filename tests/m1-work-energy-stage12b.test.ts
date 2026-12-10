import assert from "node:assert/strict";
import { test } from "node:test";
import study from "../content/original/9709-m1/work-energy-stage12b-study.json";
import { gradeStudyCheck, studyLayout, studyRevision } from "../src/lib/authored-study";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { contentPackage, contentPackageVersions, packageTopic } from "../src/lib/content-package-content";
import { packageTask } from "../src/lib/content-packages";
import { usesSharedCourseReader } from "../src/lib/learning-rollout";
import { compareEnergyPaths, energyOnTrack, smoothDescent, workProjection } from "../src/lib/m1-work-energy-model";
import { usesExamQuestionViewer } from "../src/lib/question-viewer-model";
import { gradeSquare, squareHelp, squareMarkingRows, squarePublicQuestion, squareQuestion } from "../src/lib/square-content";

const key = "9709-m1-energy-work-power", previous = "1.0.1", current = "1.1.0";
const preserved = ["orig_9709_m1_energy_energy_in_stages", "orig_9709_m1_energy_power"];

test("Work and Energy retains previous lesson identities, all 55 task snapshots, and protected solution files", async () => {
  const before = contentPackage(key, previous), after = contentPackage(key, current);
  assert.deepEqual(contentPackageVersions(key).map(release => release.version), ["1.2.0", current, previous]);
  assert.deepEqual(before.lessons, after.lessons);
  assert.equal(before.questions.length, 55);
  assert.equal(after.questions.length, 139);
  assert.equal((await readPackageAssets(after)).length, 12);
  for (const [i, q] of before.questions.entries()) assert.deepEqual(packageTask(after, after.questions[i]), packageTask(before, q));
  const counts = { choice: 0, short: 0, written: 0 };
  for (const q of after.questions.slice(55)) {
    const lesson = after.lessons.find(l => l.key === q.lesson)!.id;
    assert(Object.hasOwn(study, lesson));
    const topic = packageTopic(lesson, current)!;
    assert(topic.compatibleVersions?.includes(previous));
    assert(usesExamQuestionViewer(topic));
    const view = squarePublicQuestion(topic, q.id)!;
    const source = squareQuestion(q.id, lesson, current);
    const solution = squareHelp(source, "solution");
    assert.doesNotMatch(view.prompt + solution + squareHelp(source, "hint") + JSON.stringify(view.fields), /katex-error/, q.id);
    for (const asset of after.assets?.filter(a => a.question_uid === q.id) ?? []) {
      assert.equal(asset.role, "SOLUTION");
      assert(solution.includes(asset.file_id));
      assert(!JSON.stringify(view).includes(asset.file_id));
    }
    if (q.collection === "exam") {
      counts.written++;
      assert(view.manual);
      assert(packageTask(after, q).parts.every(part => part.kind === "MANUAL"));
      assert.equal(squareMarkingRows(source).reduce((sum, row) => sum + row.marks, 0), q.marks);
    } else {
      counts[q.fields[0].type === "choice" ? "choice" : "short"]++;
      assert(gradeSquare(source, { answer: String(q.fields[0].expected) }).correct, q.id);
      assert(!gradeSquare(source, { answer: "123456" }).correct, q.id);
      assert(!gradeSquare(source, {}).correct, q.id);
    }
  }
  assert.deepEqual(counts, { choice: 32, short: 24, written: 28 });
});

test("seven modules extend three topics and preserve both deferred lessons as authored", () => {
  const labs = new Set<string>();
  let sections = 0, checks = 0;
  for (const [id, authored] of Object.entries(study)) {
    const before = studyLayout(id, previous)!, after = studyLayout(id, current)!;
    assert(usesSharedCourseReader("maths4u-9709-m1", key, id));
    assert.deepEqual(after.study.sections.slice(0, before.study.sections.length), before.study.sections);
    assert.deepEqual(after.examples.slice(0, before.examples.length), before.examples);
    for (const section of after.study.sections.slice(before.study.sections.length)) {
      sections++;
      const lab = section.blocks.find(b => b.kind === "workEnergyLab" || b.kind === "momentumLab");
      assert(lab?.kind === "workEnergyLab" || lab?.kind === "momentumLab");
      labs.add(lab.lab);
    }
    for (const check of [...authored.extraPractice, ...authored.sections.flatMap(s => s.blocks.filter(b => b.kind === "check"))]) {
      assert(check.fields && check.id);
      const answers = Object.fromEntries(check.fields.map(f => [f.key, String(f.expected)]));
      assert.equal(gradeStudyCheck(id, check.id, answers, current)?.status, "correct", check.id);
      assert.equal(gradeStudyCheck(id, check.id, answers, previous), undefined);
      checks++;
    }
    const summary = studyRevision(id, current)!;
    assert.match(summary.body, /<ol>/);
    assert.doesNotMatch(JSON.stringify([after, summary]), /katex-error/);
  }
  assert.equal(sections, 7);
  assert.equal(labs.size, 5);
  assert.equal(checks, 19);
  for (const lesson of preserved) {
    assert.deepEqual(studyLayout(lesson, current), studyLayout(lesson, previous));
    assert.deepEqual(studyRevision(lesson, current), studyRevision(lesson, previous));
  }
  assert(!usesSharedCourseReader("maths4u-9709-m1", key, preserved[0]));
  assert(!usesExamQuestionViewer(packageTopic(preserved[0], current)!));
});

test("Work and Energy grades signed work, exact radicals and the source's nearest-tenth angles", () => {
  const pack = contentPackage(key, current);
  const signed = pack.questions.find(q => q.id.startsWith("arena9709m1-ch08") &&
    q.fields[0]?.mechanics?.kind === "scalar" && q.fields[0].mechanics.unit === "J" && String(q.fields[0].expected).startsWith("-"))!;
  const source = squareQuestion(signed.id, pack.lessons.find(l => l.key === signed.lesson)!.id, current);
  const answer = String(signed.fields[0].expected);
  assert(gradeSquare(source, { answer: answer + " J" }).correct);
  assert(!gradeSquare(source, { answer: answer.slice(1) }).correct);
  assert(!gradeSquare(source, { answer: answer + " N" }).correct);

  const angle = pack.questions.find(q => q.id.startsWith("arena9709m1-ch08") && q.fields[0]?.mechanics?.kind === "scalar" &&
    q.fields[0].mechanics.precision === "1dp")!;
  const angleSource = squareQuestion(angle.id, "orig_9709_m1_energy_work_done", current);
  const rounded = angle.fields[0].expected === "180*acos(24/25)/pi" ? "16.3" : "22.6";
  assert(gradeSquare(angleSource, { answer: rounded + "°" }).correct);
  assert(!gradeSquare(angleSource, { answer: String(Number(rounded) + .1) }).correct);

  const radical = squareQuestion("arena9709m1-ch08-short-024", "orig_9709_m1_energy_energy_principle", current);
  for (const value of ["sqrt(161) m/s", "12.7", "1.27e1"]) assert(gradeSquare(radical, { answer: value }).correct);
  assert(!gradeSquare(radical, { answer: "12.6" }).correct);
});

const near = (a: number, b: number) => assert(Math.abs(a - b) < 1e-8, `${a} ≈ ${b}`);

test("a force can do positive, zero or negative work, using the included angle", () => {
  assert.deepEqual(workProjection(50, 4, 90, 0), { angle: 90, component: 0, work: 0 });
  near(workProjection(50, 4, 180, 0).work, -200);
  near(workProjection(50, 4, 270, 240).work, 100 * Math.sqrt(3));
  assert.equal(workProjection(50, 0, 180, 0).work, 0);
  assert.equal(workProjection(0, 10, 30, 0).work, 0);
  assert.throws(() => workProjection(50, -1, 0, 0));
});

test("the energy balance uses actual travel and distinguishes inability to start, first rest and rest at the target", () => {
  const reached = energyOnTrack(5, 5, 10, 2, 25, 10);
  assert(reached.reached);
  near(reached.initial + reached.driveWork, reached.final + reached.resistanceLoss + reached.potentialChange);
  const stopped = energyOnTrack(5, 5, 10, 2, 0, 10);
  assert(!stopped.reached && stopped.canStart && stopped.distance < 10);
  near(stopped.distance, 3.125);
  near(stopped.resistanceLoss, 31.25);
  near(stopped.speed, 0);
  const threshold = energyOnTrack(4, 5, 10, 0, 0, 5);
  assert(threshold.reached);
  near(threshold.speed, 0);
  const slopedThreshold = energyOnTrack(10, 5, 15, -4, 0, 35);
  assert(slopedThreshold.reached);
  assert.equal(slopedThreshold.speed, 0);
  assert.equal(energyOnTrack(5, 0, 10, 2, 0, 0).distance, 0);
  assert.throws(() => energyOnTrack(1, 0, 4, 5, 0, 0));
});

test("equal smooth height drops give equal speeds, while a different datum shifts energy without changing motion", () => {
  const [a, b] = compareEnergyPaths(5, 3, 5, 5, 9, 0);
  near(a.speed, b.speed);
  const [roughA, roughB] = compareEnergyPaths(5, 3, 5, 5, 9, 10);
  assert(roughA.speed > roughB.speed);
  const smooth = smoothDescent(5, 5, 5, 0), shifted = smoothDescent(5, 5, 5, 2);
  near(smooth.end, shifted.end);
  for (const t of [0, smooth.end / 2, smooth.end]) {
    const p = smooth.at(t), q = shifted.at(t);
    near(p.speed, q.speed);
    near(p.potential - q.potential, 100);
    near(p.kinetic + p.potential, smooth.total);
  }
  near(smooth.at(smooth.end).height, 0);
  assert.throws(() => smooth.at(smooth.end + 1));
});
