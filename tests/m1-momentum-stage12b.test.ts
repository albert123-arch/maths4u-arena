import assert from "node:assert/strict";
import { test } from "node:test";
import study from "../content/original/9709-m1/momentum-stage12b-study.json";
import { gradeStudyCheck, studyLayout, studyRevision } from "../src/lib/authored-study";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { contentPackage, contentPackageVersions, packageTopic } from "../src/lib/content-package-content";
import { packageTask } from "../src/lib/content-packages";
import { usesSharedCourseReader } from "../src/lib/learning-rollout";
import { collisionSequence, compatibleImpact, directImpact, floorRebound, internalRelease, signedMomentum } from "../src/lib/m1-momentum-model";
import { gradeSquare, squareHelp, squareMarkingRows, squarePublicQuestion, squareQuestion } from "../src/lib/square-content";

const key = "9709-m1-momentum", previous = "1.0.1", current = "1.1.0";

test("Momentum 1.1.0 retains its five lesson identities, previous task snapshots and all 94 validated additions", async () => {
  const before = contentPackage(key, previous), after = contentPackage(key, current);
  assert.deepEqual(contentPackageVersions(key).map(release => release.version), [current, previous]);
  assert(usesSharedCourseReader("maths4u-9709-m1", key));
  assert(!usesSharedCourseReader("maths4u-9709-m1", "9709-m1-energy-work-power"));
  assert.deepEqual(before.lessons, after.lessons);
  assert.equal(before.questions.length, 55);
  assert.equal(after.questions.length, 149);
  assert.equal((await readPackageAssets(after)).length, 12);
  for (const [i, q] of before.questions.entries()) assert.deepEqual(packageTask(after, after.questions[i]), packageTask(before, q));
  const counts = { choice: 0, short: 0, written: 0 };
  let tuples = 0;
  for (const q of after.questions.slice(55)) {
    const lesson = after.lessons.find(l => l.key === q.lesson)!.id;
    const topic = packageTopic(lesson, current)!;
    assert(topic.compatibleVersions?.includes(previous));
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
      continue;
    }
    counts[q.fields[0].type === "choice" ? "choice" : "short"]++;
    const answers = Object.fromEntries(q.fields.map(f => [f.key, String(f.expected)]));
    assert(gradeSquare(source, answers).correct, q.id);
    assert(!gradeSquare(source, {}).correct, q.id);
    assert(!gradeSquare(source, Object.fromEntries(q.fields.map(f => [f.key, "123456"]))).correct, q.id);
    if (q.fields.length > 1) {
      tuples++;
      const [a, b] = q.fields;
      assert.equal(a.key, "particle-a");
      assert.equal(b.key, "particle-b");
      assert(!gradeSquare(source, { [a.key]: String(b.expected), [b.key]: String(a.expected) }).correct, q.id);
      assert(!gradeSquare(source, { [a.key]: String(a.expected) }).correct, q.id);
    }
  }
  assert(tuples >= 2);
  assert.deepEqual(counts, { choice: 36, short: 26, written: 32 });
});

test("nine native modules, six labs and 21 formative checks preserve previously authored teaching", () => {
  const labs = new Set<string>();
  let sections = 0, checks = 0;
  for (const [id, authored] of Object.entries(study)) {
    const before = studyLayout(id, previous)!, after = studyLayout(id, current)!;
    assert.deepEqual(after.study.sections.slice(0, before.study.sections.length), before.study.sections);
    assert.deepEqual(after.examples.slice(0, before.examples.length), before.examples);
    for (const section of after.study.sections.slice(before.study.sections.length)) {
      sections++;
      const lab = section.blocks.find(b => b.kind === "momentumLab");
      assert(lab?.kind === "momentumLab");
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
  assert.equal(sections, 9);
  assert.equal(labs.size, 6);
  assert.equal(checks, 21);
});

test("sign, equivalent SI units, exact radicals and significant figures grade in the real question flow", () => {
  const pack = contentPackage(key, current);
  const question = pack.questions.find(q => q.id.startsWith("arena9709m1-ch07") &&
    q.fields[0]?.mechanics?.kind === "scalar" && q.fields[0].mechanics.unit === "N s" && String(q.fields[0].expected).startsWith("-"))!;
  const source = squareQuestion(question.id, pack.lessons.find(l => l.key === question.lesson)!.id, current);
  const answer = String(question.fields[0].expected);
  for (const suffix of ["", " N s", " N·s", " kg m/s", " kg m s^-1"]) assert(gradeSquare(source, { answer: answer + suffix }).correct);
  assert(!gradeSquare(source, { answer: answer.slice(1) }).correct);
  assert(!gradeSquare(source, { answer: answer + " J" }).correct);
  const loss = squareQuestion("arena9709m1-ch07-short-005", "orig_9709_m1_mom_signed", current);
  for (const value of ["2541/(8*sqrt(100))", "31.8", "3.18e1 J"]) assert(gradeSquare(loss, { answer: value }).correct);
  assert(!gradeSquare(loss, { answer: "31.7" }).correct);
});

const near = (a: number, b: number) => assert(Math.abs(a - b) < 1e-8, `${a} ≈ ${b}`);

test("axis reversal, passive impacts, coalescence, release and rebound use consistent signed quantities", () => {
  assert.deepEqual(signedMomentum(2, 4, 6, 0), { first: 12, second: 0, total: 12, energy: 36 });
  assert.equal(signedMomentum(2, 4, -6, 0).energy, 36);
  assert.equal(signedMomentum(2, 4, -6, 0).total, -12);
  const hit = directImpact(2, 4, 6, 0, "loss", .75);
  assert(hit.valid);
  near(hit.first, 0);
  near(hit.second, 3);
  near(hit.loss, 18);
  const joined = directImpact(2, 4, 6, 0, "stick");
  assert(joined.valid);
  near(joined.first, 2);
  assert.equal(joined.first, joined.second);
  const limit = directImpact(2, 7, 7, 0, "loss", 1);
  assert(limit.valid);
  assert.equal(limit.first, limit.second);
  assert.match(limit.reason, /Permanent attachment needs a separate condition/);
  assert.equal(directImpact(2, 4, 0, 6, "stick").valid, false);
  assert.match(compatibleImpact(2, 4, 6, 0, 4, 1).reason, /still approach/);
  assert.match(compatibleImpact(2, 4, 6, 0, -4, 5).reason, /increases/);
  const release = internalRelease(2, 4, 6, 8);
  assert(release.valid);
  near(release.rear, 5);
  near(release.energyGain, 6);
  const rebound = floorRebound(1, 5, .6);
  near(rebound.at(rebound.contact).height, 0);
  near(rebound.at(rebound.contact).velocity, 6);
  near(rebound.at(rebound.end).height, 1.8);
  near(rebound.change, 16);
  assert.throws(() => rebound.at(2));
});

test("successive impacts use exact contact times and stop at unspecified and simultaneous events", () => {
  const seq = collisionSequence([2, 4, 8], [6, 0, 0], [3, 4], .95, false);
  near(seq.frames[1].time, .5);
  assert.match(seq.frames[1].label, /A–B/);
  assert.match(seq.frames[2].label, /B–C/);
  assert.match(seq.status, /Further contact A–BC/);
  near(seq.at(seq.end)[0].x, seq.at(seq.end)[1].x);
  assert.throws(() => seq.at(seq.end + 1));
  const merged = collisionSequence([2, 4, 8], [6, 0, 0], [3, 4], .95, true);
  assert.deepEqual(merged.at(merged.end).map(b => b.id), ["ABC"]);
  near(merged.at(merged.end)[0].velocity, 12 / 14);
  const simultaneous = collisionSequence([1, 1, 1], [3, 2, 1], [1, 1], .5, false);
  near(simultaneous.end, 1);
  assert.match(simultaneous.status, /Simultaneous/);
  assert.equal(simultaneous.at(1).length, 3);
  const unresolved = collisionSequence([2, 7, 4], [7, 0, 0], [3, 4], 1, false);
  near(unresolved.end, 3 / 7);
  assert.match(unresolved.status, /Attachment is unspecified/);
});
