import assert from "node:assert/strict";
import { test } from "node:test";
import { studyLayout, studyRevision } from "../src/lib/authored-study";
import { contentPackage, packageQuestions, packageTopic } from "../src/lib/content-package-content";
import { checkExact } from "../src/lib/exact-answer";
import { estimateExpression, groupQuantities, reasonableMagnitude, roundDecimalPlaces, roundSignificantFigures, roundToMultiple } from "../src/lib/estimation-model";
import { gradeSquare, squarePublicLesson, squarePublicQuestion } from "../src/lib/square-content";

const key = "0580-number-estimation";
const previous = contentPackage(key, "1.0.0");
const current = contentPackage(key, "1.1.0");
const question = (suffix: string) => current.questions.find(q => q.id === "ig0580-new-est-v1-" + suffix)!;
const topic = (suffix: string) => packageTopic("igcse-0580-estimation-" + suffix, current.version)!;

test("the estimation edition keeps the four lesson IDs and all 120 previous records", () => {
  assert.deepEqual(current.lessons, previous.lessons);
  assert.deepEqual(current.questions.slice(0, 120), previous.questions);
  const added = current.questions.slice(120);
  assert.deepEqual([
    added.filter(q => q.fields[0]?.type === "choice").length,
    added.filter(q => q.fields[0]?.type === "number").length,
    added.filter(q => q.collection === "exam").length,
  ], [24,42,24]);
  for (const q of added) {
    const dto = squarePublicQuestion(topic(q.lesson), q.id);
    assert.ok(dto && !JSON.stringify(dto).includes("katex-error"), q.id);
    if (q.fields[0]?.type === "number") {
      const field = q.fields[0];
      assert.ok(checkExact(field, String(field.expected)), q.id);
    }
  }
  assert.ok(question("084").parts[0].marking_criteria.some(c => /Depends on m2/.test(c.description_html)));
});

test("decimal places preserve required zeros, significant figures accept valid ordinary and scientific notation", () => {
  const dp = question("038").fields[0];
  for (const [value, correct] of [["88.00", true], ["88", false], ["88.0", false], ["88.000", false], ["8.800e1", false]] as const) {
    assert.equal(checkExact(dp, value), correct, value);
  }
  const zero = question("040").fields[0];
  assert.ok(checkExact(zero,"0"));
  assert.ok(!checkExact(zero,"0.0"));
  assert.ok(checkExact(question("045").fields[0], "−138"));
  assert.ok(!checkExact(question("045").fields[0], "-138.0"));
  const sf = question("048").fields[0];
  for (const [value, correct] of [["1000", true], ["1 000", true], ["1.0e3", true], ["1.0 × 10³", true],
    ["1.00e3", false], ["1000.0", false], ["1001", false]] as const) {
    assert.equal(checkExact(sf, value), correct, value);
  }
  assert.ok(checkExact(question("058").fields[0], "0.0007600"));
  assert.ok(!checkExact(question("058").fields[0], "0.00076"));
  const source = packageQuestions(topic("estimate-calculations").key, current.version)!.find(q => q.id === question("070").id)!;
  assert.ok(gradeSquare(source, { answer: "20/6" }).correct);
  assert.ok(!gradeSquare(source, { answer: "3.333" }).correct);
});

test("the model handles exact halfway ties, carrying, double rounding and contextual groups", () => {
  assert.equal(roundToMultiple("-25", 10), "-30");
  assert.equal(roundToMultiple("25", 10), "30");
  assert.equal(roundDecimalPlaces("8.995", 2), "9.00");
  assert.equal(roundDecimalPlaces("-8.765", 2), "-8.77");
  assert.equal(roundDecimalPlaces("-0.004", 2), "0.00");
  assert.equal(roundDecimalPlaces("5.449", 1), "5.4");
  assert.equal(roundDecimalPlaces(roundDecimalPlaces("5.449", 2), 1), "5.5");
  assert.equal(roundSignificantFigures("0.09987", 2), "0.10");
  assert.equal(roundSignificantFigures("3.9998", 4), "4.000");
  assert.equal(roundSignificantFigures("99985", 3), "100000");
  assert.equal(roundSignificantFigures("-0.00050786", 3), "-0.000508");
  assert.deepEqual(groupQuantities("18.2","2.5"), { full: "7", remaining: "7/10", needed: "8" });
  assert.deepEqual(groupQuantities("20","2.5"), { full: "8", remaining: "0", needed: "8" });
  const result = estimateExpression(["78.4","0.31","5.92","product_div"]);
  assert.deepEqual(result.inputs, ["80","0.3","6","product_div"]);
  assert.equal(result.estimate, "4");
  assert.equal(result.direction, -1);
  assert.equal(estimateExpression(["62.1","59.7","8.9","difference_product"]).estimate, "0");
  assert.ok(reasonableMagnitude("100","104.082"));
  assert.ok(!reasonableMagnitude("100","10.4082"));
});

test("all nine lesson models and both assessment modes use source paper eligibility", () => {
  const sections = current.lessons.flatMap(l => studyLayout(l.id, current.version)!.study.sections);
  const labs = sections.flatMap(s => s.blocks).filter(b => b.kind === "estimationLab");
  assert.equal(new Set(labs.map(b => b.lab)).size, 9);
  assert.ok(current.lessons.every(l => !JSON.stringify(studyLayout(l.id,current.version)).includes("katex-error")));
  assert.ok(current.lessons.every(l => !JSON.stringify(studyRevision(l.id,current.version)).includes("katex-error")));
  const visible = new Map(current.questions.map(q => [q.id, q.id]));
  for (const paper of [1,2,3,4]) {
    const row = question("099");
    const result = squarePublicLesson(topic(row.lesson), visible, { paper });
    assert.equal(result.questions.some(q => q.uid === row.id), paper >= 3);
    const contextual = squarePublicLesson(topic("appropriate-accuracy"), visible, { paper });
    const test = contextual.study!.sections.find(s => s.id.startsWith("0580-estimation-test-"))!;
    assert.equal(test.id, "0580-estimation-test-" + (paper < 3 ? "A" : "B"));
    const assessment = test.blocks.find(b => b.kind === "paperTest")!;
    assert.equal(assessment.questions.length, 10);
    assert.equal(assessment.questions.reduce((sum, q) => sum + q.marks, 0), 30);
    assert.ok(assessment.gated && assessment.questions.every(q => !q.solution));
  }
});
