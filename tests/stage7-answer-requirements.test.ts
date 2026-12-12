import assert from "node:assert/strict";
import test from "node:test";
import { gradeRequiredAnswer, readAnswerRequirement } from "../src/lib/answer-requirement";
import { gradeStudyCheck, studyLayout } from "../src/lib/authored-study";
import { contentPackage, packageTopic } from "../src/lib/content-package-content";
import { packageTask } from "../src/lib/content-packages";
import { gradeSquare, squarePublicQuestion, squareQuestion } from "../src/lib/square-content";
import { stage7AnswerEditions } from "../src/lib/stage7-answer-editions";
import { automaticPoints } from "../src/lib/works";

function question(lesson: string, name: string, version?: string) {
  const id = "lower-0862-s7-" + lesson;
  const topic = packageTopic(id, version)!;
  const pack = contentPackage(topic.packageKey!, topic.version);
  const uid = id + "-" + name;
  const source = squareQuestion(uid, topic.key, topic.version);
  const part = packageTask(pack, pack.questions.find(q => q.id === uid)!).parts[0];
  const field = source.fields[0].key;
  const key = part.acceptedAnswers[0];
  return {
    publicField: squarePublicQuestion(topic, uid)!.fields[0],
    check: (value: string) => gradeSquare(source, { [field]: value }),
    points: (value: string) => automaticPoints({
      kind: part.kind, maxPoints: part.maxPoints, caseSensitive: part.caseSensitive, numericAnswer: null, tolerance: part.tolerance,
      options: [], acceptedAnswers: [{ value: key }],
    }, { value }, uid),
    requirement: readAnswerRequirement(key),
  };
}

test("pinned editions reproduce the four audited responses and both historical scoring differences", () => {
  for (const [lesson, id, version, answer, points] of [
    ["place-value", "P02-0", "1.1.1", "88", 0],
    ["place-value", "P03-0", "1.1.1", "453/10", 1],
    ["ratio-proportion", "P01-0", "1.3.1", "110:25", 1],
    ["probability-language", "P02-0", "1.1.1", "43%", 0],
  ] as const) {
    const q = question(lesson, id, version);
    assert.equal(q.check(answer).correct, true);
    assert.equal(q.points(answer), points);
    assert.equal(q.requirement, undefined);
  }
});

test("practice and new assignments distinguish exact values, format and wrong answers", () => {
  const cases = [
    ["place-value", "P02-0", ["88.00088", "88,00088", "1100011/12500"], [], ["88", "88.0", "880.0088"], ["bad"]],
    ["place-value", "P03-0", ["45.3", "45,3"], ["453/10", "45.30"], ["45.4", "45.349"], ["45..3"]],
    ["probability-language", "P02-0", ["301/700", "43/100", "43 ⁄ 100"], ["0.43", "43%", "0,43"], ["0.34", "44%"], ["43/0"]],
    ["ratio-proportion", "P01-0", ["22:5", "22 : 5"], ["110:25", "44:10", "22.0:5"], ["5:22", "23:5"], ["22:0"]],
    ["ratio-proportion", "wall-0", ["3:2"], ["12:8"], ["2:3"], ["3:"]],
    ["ratio-proportion", "wall-1", ["2:3"], ["14:21"], ["3:2"], ["2"]],
  ] as const;
  for (const [lesson, id, correct, notation, wrong, invalid] of cases) {
    const q = question(lesson, id);
    assert.deepEqual(q.publicField.answerRequirement, q.requirement);
    assert(!("expected" in q.publicField));
    for (const value of correct) {
      assert(q.check(value).correct, value);
      assert.equal(q.points(value), 1, value);
    }
    for (const value of [...notation, ...invalid]) {
      assert(!q.check(value).valid, value);
      assert(Object.values(q.check(value).fields)[0].formatError, value);
      assert.equal(q.points(value), 0, value);
    }
    for (const value of wrong) {
      const checked = q.check(value);
      assert(checked.valid && !checked.correct, value);
      assert.equal(q.points(value), 0, value);
    }
  }
  assert.match(question("ratio-proportion", "P01-0").check("5:22").fields.answer.message, /order/);
  assert.match(question("probability-language", "P02-0").check("43%").fields.answer.message, /value is right/);
});

test("only the intended question versions change and all new keys satisfy their requirements", () => {
  for (const edition of stage7AnswerEditions) {
    const previous = contentPackage(edition.key, edition.previousVersion);
    const current = contentPackage(edition.key, edition.version);
    assert.deepEqual(current.assets, previous.assets);
    assert.deepEqual(current.lessons, previous.lessons);
    assert.deepEqual(current.questions.map(q => q.id), previous.questions.map(q => q.id));
    assert.equal(current.questions.filter((item, index) => JSON.stringify(item) !== JSON.stringify(previous.questions[index])).length, edition.questions.size);
    for (const [index, item] of current.questions.entries()) {
      if (!edition.questions.has(item.id)) {
        assert.deepEqual(packageTask(current, item), packageTask(previous, previous.questions[index]));
        continue;
      }
      const { answer_requirement, expected } = item.fields[0];
      assert(answer_requirement && typeof expected === "string");
      assert.equal(expected, previous.questions[index].fields[0].expected);
      assert.equal(item.marks, previous.questions[index].marks);
      const written = answer_requirement.kind === "decimal-places"
        ? item.answer_html.match(/\d+\.\d+/)?.[0]
        : expected.replace(";", ":");
      assert(written, item.id);
      assert.equal(gradeRequiredAnswer(answer_requirement, expected, written).status, "correct", item.id);
    }
  }
});

test("Your turn and extra practice inherit the same format, including a final zero", () => {
  for (const edition of stage7AnswerEditions) {
    const id = "lower-0862-s7-" + edition.focus;
    const study = studyLayout(id, edition.version)!.study;
    const checks = [...study.sections.flatMap(section => section.blocks.filter(block => block.kind === "check")), ...(study.extraPractice ?? [])];
    for (const [checkId, requirement] of edition.checks) {
      assert.deepEqual(checks.find(check => check.id === checkId)?.fields[0].answerRequirement, requirement, checkId);
    }
  }
  const zero = (value: string) => gradeStudyCheck("lower-0862-s7-place-value", "rounding-keep-tenths-zero", value, "1.1.2")?.status;
  assert.equal(zero("3.0"), "correct");
  assert.equal(zero("3,0"), "correct");
  assert.equal(zero("3"), "format");
  assert.equal(zero("3.00"), "format");
  assert.equal(zero("3.1"), "retry");
  assert.equal(gradeStudyCheck("lower-0862-s7-place-value", "rounding-keep-tenths-zero", "3.0", "1.1.1"), undefined);
  assert.equal(gradeStudyCheck("lower-0862-s7-ratio-proportion", "s1-try-1", "100:8", "1.3.2")?.status, "format");
  assert.equal(gradeStudyCheck("lower-0862-s7-probability-language", "s2-try-1", "37%", "1.1.2")?.status, "format");
  assert.equal(gradeStudyCheck("lower-0862-s7-probability-language", "s2-try-1", "111/300", "1.1.2")?.status, "correct");
  assert.equal(gradeRequiredAnswer({ kind: "decimal-places", places: 2 }, "3", "3.00").status, "correct");
});
