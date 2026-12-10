import assert from "node:assert/strict";
import { test } from "node:test";
import study from "../content/original/9709-m1/general-motion-stage12b-study.json";
import { gradeStudyCheck, studyLayout, studyRevision } from "../src/lib/authored-study";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { contentPackage, contentPackageVersions, packageTopic } from "../src/lib/content-package-content";
import { packageTask } from "../src/lib/content-packages";
import { factoredVelocity, nonPolynomialMotion, pairedMotion, piecewiseMotion, polynomialMotion, trajectory } from "../src/lib/general-motion-model";
import { checkMechanicsAnswer } from "../src/lib/mechanics-answer";
import { mechanicsAnswerSchema } from "../src/lib/mechanics-answer-spec";
import { answerFormat } from "../src/lib/square-presentation";
import { gradeSquare, squareHelp, squareMarkingRows, squarePublicQuestion, squareQuestion } from "../src/lib/square-content";

const key = "9709-m1-kinematics", previous = "1.1.0", current = "1.2.0";

test("the additive Kinematics edition preserves all historical question material and validates every new task", async () => {
  const before = contentPackage(key, previous), after = contentPackage(key, current);
  assert.deepEqual(contentPackageVersions(key).map(release => release.version), [current, previous, "1.0.1"]);
  assert.deepEqual(before.lessons, after.lessons);
  assert.equal(before.questions.length, 121);
  assert.equal(after.questions.length, 222);
  await readPackageAssets(after);
  for (const [index, original] of before.questions.entries()) {
    assert.deepEqual(packageTask(after, after.questions[index]), packageTask(before, original));
  }
  const counts = { number: 0, choice: 0, written: 0 };
  for (const question of after.questions.slice(121)) {
    const lesson = after.lessons.find(l => l.key === question.lesson)!.id;
    const topic = packageTopic(lesson, current)!;
    assert(topic.compatibleVersions?.includes(previous));
    const view = squarePublicQuestion(topic, question.id)!;
    const source = squareQuestion(question.id, lesson, current);
    const solution = squareHelp(source, "solution");
    assert.doesNotMatch(view.prompt + solution + squareHelp(source, "hint") + JSON.stringify(view.fields), /katex-error/, question.id);
    for (const asset of after.assets?.filter(a => a.question_uid === question.id) ?? []) {
      assert.equal(asset.role, "SOLUTION");
      assert(solution.includes(asset.file_id));
      assert(!JSON.stringify(view).includes(asset.file_id));
    }
    if (question.collection === "exam") {
      counts.written++;
      assert(view.manual);
      assert(packageTask(after, question).parts.every(part => part.kind === "MANUAL"));
      assert.equal(squareMarkingRows(source).reduce((sum, row) => sum + row.marks, 0), question.marks);
    } else {
      const [field] = question.fields;
      assert(field.type === "number" || field.type === "choice");
      counts[field.type]++;
      assert(gradeSquare(source, { answer: String(field.expected) }).correct, question.id);
      assert(!gradeSquare(source, { answer: "12345" }).correct, question.id);
      assert(!gradeSquare(source, {}).correct);
    }
  }
  assert.deepEqual(counts, { number: 22, choice: 18, written: 61 });
});

test("native modules, prerequisite checks and printable revision extend both pinned routes", () => {
  const labs = new Set<string>();
  let modules = 0, checks = 0;
  for (const [id, authored] of Object.entries(study)) {
    const before = studyLayout(id, previous)!, after = studyLayout(id, current)!;
    assert.deepEqual(after.study.sections.slice(0, before.study.sections.length), before.study.sections);
    assert.deepEqual(after.examples.slice(0, before.examples.length), before.examples);
    for (const section of after.study.sections.slice(before.study.sections.length)) {
      modules++;
      const lab = section.blocks.find(b => b.kind === "generalMotionLab");
      assert(lab?.kind === "generalMotionLab");
      labs.add(lab.lab);
      assert.equal(section.requirementStatus === "optional", lab.lab === "variable-force");
    }
    for (const check of [...authored.extraPractice, ...authored.sections.flatMap(s => s.blocks.filter(b => b.kind === "check"))]) {
      assert(check.fields && check.id);
      assert.equal(gradeStudyCheck(id, check.id, check.fields[0].expected, current)?.status, "correct", check.id);
      assert.equal(gradeStudyCheck(id, check.id, check.fields[0].expected, previous), undefined);
      checks++;
    }
    const summary = studyRevision(id, current)!;
    assert.match(summary.body, /<table>/);
    assert.doesNotMatch(JSON.stringify([after, summary]), /katex-error/);
  }
  assert.equal(modules, 12);
  assert.equal(checks, 27);
  assert.equal(labs.size, 9);
  assert.deepEqual(studyLayout("orig_9709_m1_kin_constant", current), studyLayout("orig_9709_m1_kin_constant", previous));
});

test("formula checks compare rational and radical forms exactly and reject holes in the time domain", () => {
  const spec = (expected: string, upper: number | null = 7, lowerOpen = false) =>
    mechanicsAnswerSchema.parse({ kind: "motionFormula", expected, unit: "m/s", lower: 0, upper, lowerOpen });
  const checks = [
    [spec("6*t^2+12*t-2"), "6t(t+2)-2", true],
    [spec("6*t^2+12*t-2"), "(6t(t+2)-2)*(t-2)/(t-2)", false],
    [spec("6*t^2+12*t-2"), "(6t(t+2)-2)*(t+1)/(t+1)", true],
    [spec("6*t^2+12*t-2"), "(6t(t+2)-2)*(t-7)/(t-7)", false],
    [spec("6*t^2+12*t-2"), "6t(t+2)-2+C", false],
    [spec("20/sqrt(8*t+1)"), "20sqrt(8t+1)/(8t+1) m/s", true],
    [spec("20/sqrt(8*t+1)"), "20sqrt(8t+1)/(8t+1) m", false],
    [spec("10*sqrt(t+1)-4"), "5sqrt(4t+4)-4", true],
    [spec("4/(3*t^(2/3))", null, true), "4/(3*\\sqrt[3]{t}^2)", true],
    [spec("4/(3*t^(2/3))", null, true), "4/(3*cbrt(t)^2)", true],
    [spec("3*sqrt(t)", null, true), "3t/sqrt(t)", true],
    [spec("3*sqrt(t)", null), "3t/sqrt(t)", false],
  ] as const;
  for (const [descriptor, input, matches] of checks) {
    let result = false;
    try { result = checkMechanicsAnswer(descriptor, input); } catch {}
    assert.equal(result, matches, input);
  }
  assert.match(answerFormat({ type: "number", key: "answer", label: "Answer", mechanicsInput: { shape: "motionFormula" } }).en, /expression in t/);
});

test("analytic motion distinguishes double rest roots, distance, jump limits, extrema and meetings", () => {
  const near = (a: number, b: number) => assert(Math.abs(a - b) < 1e-8, `${a} ≈ ${b}`);
  const track = trajectory([polynomialMotion(factoredVelocity(1, 2, 4, true), 0, 6)]);
  assert.equal(track.rest.length, 2);
  near(track.rest[0], 2);
  near(track.reversals[0], 4);
  assert.equal(track.reversals.length, 1);
  assert(track.areas(0, 6).distance > Math.abs(track.areas(0, 6).signed));
  const radical = trajectory([nonPolynomialMotion("radical", 2, 4, 9)]);
  const reciprocal = trajectory([nonPolynomialMotion("reciprocal", 9, 1, 6)]);
  near(radical.rest[0], 3);
  near(reciprocal.rest[0], 2);
  assert.throws(() => radical.state(10));
  const piece = piecewiseMotion(3, 2, 3, -3, true);
  const left = piece.motion.state(6, "left"), right = piece.motion.state(6);
  near(left.position, right.position);
  near(left.velocity, 9);
  near(right.velocity, -9);
  assert.equal(right.acceleration, null);
  assert.equal(piece.motion.joins[0].jump, false);
  assert.deepEqual(trajectory([polynomialMotion([0], 0, 3)]).restIntervals, [[0, 3]]);
  assert.equal(trajectory([polynomialMotion([-10, 0, 1], 0, 4)]).speed.time, 0);
  const meets = pairedMotion(1, 3, -4);
  near(meets.meetings[0], 1);
  near(meets.meetings[1], 5);
  near(meets.distance, 0);
  near(pairedMotion(1, 3, 0).meetings[0], 3);
  near(pairedMotion(1, 8, 2).closest, 6);
});
