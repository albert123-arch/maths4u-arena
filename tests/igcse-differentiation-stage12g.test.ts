import assert from "node:assert/strict";
import { test } from "node:test";
import assessments from "../content/original/0580/differentiation-stage12g-assessments.json";
import { studyLayout, studyPaperSolutions } from "../src/lib/authored-study";
import { classroomLessonSlides } from "../src/lib/classroom-presentation";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { contentPackage, packageQuestions, packageTopic } from "../src/lib/content-package-content";
import { packageTask } from "../src/lib/content-packages";
import { checkExact } from "../src/lib/exact-answer";
import { differentiationModel, differentiationParameters, type DifferentiationLab } from "../src/lib/igcse-differentiation-model";
import { gradeSquare, squareHelp, squarePublicLesson, squarePublicQuestion } from "../src/lib/square-content";
import { igcsePaperOptions, igcsePaperPracticeNumber } from "../src/lib/square-model";

const before = contentPackage("0580-differentiation", "1.0.0");
const current = contentPackage(before.key, "1.1.0");
const topic = (key: string) => packageTopic("igcse-0580-diff-" + key, current.version)!;
const id = (suffix: string) => "M4U-0580-PKG30-" + suffix;

test("Differentiation preserves 150 task records and grades 54 quick checks by final field only", async () => {
  assert.deepEqual(current.lessons, before.lessons);
  assert.deepEqual(current.questions.slice(0, 150), before.questions);
  assert.equal((await readPackageAssets(current)).length, 138);
  const added = current.questions.slice(150);
  assert.equal(added.length, 120);
  assert.equal(added.filter(q => q.collection === "short").length, 54);
  for (const item of added) {
    const lesson = topic(item.lesson);
    const q = packageQuestions(lesson.key, current.version)!.find(q => q.id === item.id)!;
    const task = packageTask(current, item);
    const publicItem = squarePublicQuestion(lesson, item.id)!;
    assert.ok(!JSON.stringify([publicItem, squareHelp(q, "solution")]).includes("katex-error"), item.id);
    if (item.collection === "exam") {
      assert.deepEqual(task.parts.map(part => [part.kind, part.maxPoints]), [["MANUAL", item.marks]]);
      assert.deepEqual(item.fields, []);
      continue;
    }
    assert.equal(task.parts.length, item.fields.length);
    assert.equal(task.parts.reduce((total, part) => total + part.maxPoints, 0), item.marks);
    const answers = Object.fromEntries(item.fields.map(f => [f.key, f.igcse_format?.kind === "exact-coordinate-pair"
      ? `(${JSON.parse(String(f.expected)).join(", ")})` : String(f.expected)]));
    assert.ok(gradeSquare(q, answers).correct, item.id);
    assert.match(item.solution_html, /Suggested marks for written working/);
    if (item.fields.length > 1) {
      const missing = { ...answers };
      delete missing[item.fields.at(-1)!.key];
      assert.equal(gradeSquare(q, missing).correct, false, item.id);
    }
  }
});

test("equivalent polynomials and exact fractions pass, while wrong powers, signs and incomplete coordinate order fail", () => {
  const questions = packageQuestions(topic("power-rule").key, current.version)!;
  const power = questions.find(q => q.id === id("02-Q001"))!.fields[0];
  for (const answer of [String(power.expected), `(${power.expected})+0`]) assert.ok(checkExact(power, answer));
  for (const answer of ["", "undefined", `(${power.expected})/(x-x)`, `(${power.expected})/x`, `(${power.expected})+1`]) {
    assert.equal(gradeSquare({ ...questions.find(q => q.id === id("02-Q001"))!, fields: [power] }, { [power.key]: answer }).correct, false);
  }
  const turns = packageQuestions(topic("stationary-coordinates").key, current.version)!
    .find(q => q.id.startsWith(id("03-")) && q.fields.length === 5)!;
  const [derivative, leftX, leftY, rightX, rightY] = turns.fields;
  const f = (answer: string | string[]) => String(answer);
  const answers = Object.fromEntries(turns.fields.map(field => [field.key, f(field.expected)]));
  assert.ok(gradeSquare(turns, { ...answers, [leftX.key]: `(${leftX.expected})*2/2` }).correct);
  assert.equal(gradeSquare(turns, { ...answers, [derivative.key]: "x^9" }).correct, false);
  assert.equal(gradeSquare(turns, { ...answers, [leftX.key]: f(rightX.expected), [leftY.key]: f(rightY.expected),
    [rightX.key]: f(leftX.expected), [rightY.key]: f(leftY.expected) }).correct, false);
});

test("five Extended layouts keep prior sections, add Classroom models and exclude both held-out tests", () => {
  const known = new Map(current.questions.map(q => [q.id, q.id]));
  for (const lesson of current.lessons) {
    const t = topic(lesson.key);
    assert.deepEqual(igcsePaperOptions(t), [2, 4]);
    assert.equal(igcsePaperPracticeNumber(t, 1), 2);
    assert.equal(igcsePaperPracticeNumber(t, 3), 4);
    const prior = studyLayout(lesson.id, before.version)!;
    const layout = studyLayout(lesson.id, current.version)!;
    assert.deepEqual(layout.study.sections.slice(0, -1).map(s => s.id), prior.study.sections.map(s => s.id));
    assert.equal(layout.examples.length, prior.examples.length + 2);
    assert.ok(layout.study.sections.every(s => s.syllabusTier === "extended"));
    assert.ok(classroomLessonSlides(t.summary, layout, undefined, t.path).some(s => s.kind === "explorer" && s.block.kind === "igcseDifferentiationLab"));
    assert.ok(!JSON.stringify(layout).includes("katex-error"), lesson.id);
    for (const paper of [2, 4]) {
      const visible = squarePublicLesson(t, known, { paper });
      const newItems = visible.questions.filter(q => q.uid.startsWith(id("")));
      assert.equal(newItems.length, paper === 2 && lesson.key === "tangent-estimates" ? 0 : 24);
      for (const assessment of assessments) {
        assert.equal(studyPaperSolutions(lesson.id, assessment.id, current.version), undefined);
        for (const row of assessment.questions) assert.ok(!JSON.stringify(visible).includes(row.id));
      }
    }
  }
  assert.deepEqual(assessments.map(paper => [paper.questions.length, paper.marks]), [[10, 45], [10, 44]]);
});

test("model gradients converge, polynomial edge cases grade exactly and toggling the leading sign reverses the turns", () => {
  for (const a of [-2, 0, 2]) {
    const wide = differentiationModel("tangent-estimates", a, 1).secant!;
    const near = differentiationModel("tangent-estimates", a, .05).secant!;
    assert.ok(Math.abs(near.slope - near.tangentSlope) < Math.abs(wide.slope - wide.tangentSlope));
    assert.equal(near.tangentSlope, 2 * a);
  }
  assert.ok(checkExact(differentiationModel("power-rule", -1.5, 3).prediction, "-9x^2/2"));
  assert.ok(checkExact(differentiationModel("power-rule", -1.5, 0).prediction, "0"));
  assert.ok(checkExact(differentiationModel("power-rule", -1.5, 1).prediction, "-3/2"));
  assert.equal(differentiationModel("classify-turns", 2, 1).prediction.expected, "maximum");
  assert.equal(differentiationModel("classify-turns", 2, -1).prediction.expected, "minimum");
  for (const lab of Object.keys(differentiationParameters) as DifferentiationLab[]) {
    const [a, b] = differentiationParameters[lab].map(p => p.initial);
    const model = differentiationModel(lab, a, b);
    assert.ok(model.stationary?.every(([x, y]) => model.slopeAt(x) === 0 && model.valueAt(x) === y) ?? true);
  }
  const sketch = differentiationModel("sketching-with-turns", 2, 1);
  assert.equal(sketch.valueAt(6), 0);
  assert.equal(sketch.tangentEquation, "36x-216");
});
