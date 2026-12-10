import assert from "node:assert/strict";
import { test } from "node:test";
import { gradeStudyCheck, studyLayout } from "../src/lib/authored-study";
import { isExplorerBlock } from "../src/lib/classroom-presentation-model";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { contentPackage, packageTopic } from "../src/lib/content-package-content";
import { packageTask } from "../src/lib/content-packages";
import { checkForceDiagram, components, driveAndCoast, forceScenarios, horizontalMotion, inclineForces,
  liftForces, resultantFromBearings, supportTensions, triangleForces, verticalMotion } from "../src/lib/force-lab-model";
import { usesExamQuestionViewer } from "../src/lib/question-viewer-model";
import { gradeSquare, squareHelp, squareMarkingRows, squarePublicQuestion, squareQuestion } from "../src/lib/square-content";

const editions = [["forces-and-equilibrium", "1.0.2", 56], ["newtons-laws", "1.0.1", 42]] as const;
const version = "1.1.0";

for (const [name, previousVersion, additions] of editions) {
  const key = "9709-m1-" + name;
  const previous = contentPackage(key, previousVersion);
  const current = contentPackage(key, version);
  const added = current.questions.slice(previous.questions.length);

  test(`${name} keeps 55 existing tasks and all five lesson identities`, () => {
    assert.equal(previous.questions.length, 55);
    assert.equal(added.length, additions);
    assert.deepEqual(current.lessons, previous.lessons);
    for (const [index, old] of previous.questions.entries()) {
      assert.deepEqual(packageTask(current, current.questions[index]), packageTask(previous, old));
    }
    assert.equal(new Set(current.questions.map(q => q.id)).size, current.questions.length);
    assert(!added.some(question => /rough_equilibrium|equilibrium_ranges|connections|pulleys/.test(question.lesson)));
  });

  test(`${name} renders questions and applies the supplied answer and marking contracts`, async () => {
    await readPackageAssets(current);
    for (const q of added) {
      const lesson = current.lessons.find(l => l.key === q.lesson)!;
      const topic = packageTopic(lesson.id, version)!;
      const question = squareQuestion(q.id, lesson.id, version);
      const displayed = squarePublicQuestion(topic, q.id)!;
      assert(usesExamQuestionViewer(topic));
      for (const value of [displayed.prompt, JSON.stringify(displayed.fields), squareHelp(question, "hint"), squareHelp(question, "solution")]) {
        assert.doesNotMatch(value, /katex-error/, q.id);
      }
      if (q.collection === "exam") {
        assert(displayed.manual);
        assert(packageTask(current, q).parts.every(part => part.kind === "MANUAL"));
        assert.equal(squareMarkingRows(question).reduce((sum, rule) => sum + rule.marks, 0), q.marks);
        for (const asset of current.assets?.filter(asset => asset.question_uid === q.id) ?? []) {
          assert(squareHelp(question, "solution").includes(asset.file_id));
          assert(!displayed.prompt.includes(asset.file_id));
        }
      } else {
        const [field] = q.fields;
        assert(gradeSquare(question, { answer: String(field.expected) }).correct, q.id);
        assert(!gradeSquare(question, { answer: "99999" }).correct, q.id);
        assert(!gradeSquare(question, {}).correct, q.id);
      }
    }
  });
}

test("all six intended lessons get version-scoped teaching and all eleven labs", () => {
  const ids = ["forces_force_models", "forces_resolving_forces", "forces_smooth_equilibrium", "dyn_resultant", "dyn_vertical", "dyn_incline"];
  const labs = new Set<string>();
  let modules = 0;
  for (const id of ids) {
    const lessonId = "orig_9709_m1_" + id;
    const result = studyLayout(lessonId, version)!;
    for (const section of result.study.sections.filter(s => s.id.startsWith("arena9709m1-"))) {
      modules++;
      assert.doesNotMatch(section.intro + JSON.stringify(section.blocks), /katex-error/, section.id);
      const lab = section.blocks.find(b => b.kind === "forceLab");
      assert(lab && lab.kind === "forceLab" && isExplorerBlock(lab));
      labs.add(lab.lab);
      const check = section.blocks.find(b => b.kind === "check");
      assert(check?.kind === "check" && check.fields.length === 1 && check.fields[0].mechanicsInput);
      assert.equal(gradeStudyCheck(lessonId, check.id, "99999", version)?.status, "retry");
      assert.equal(gradeStudyCheck(lessonId, check.id, {}, version)?.status, "format");
      assert.equal(gradeStudyCheck(lessonId, check.id, "0", id.startsWith("forces") ? "1.0.2" : "1.0.1"), undefined);
      if (lab.lab === "triangle") assert.equal(section.requirementStatus, "optional");
    }
    assert.doesNotMatch(JSON.stringify(result.examples), /katex-error/, id);
  }
  assert.equal(modules, 18);
  assert.equal(labs.size, 11);
  const checkBearing = (value: string) => gradeStudyCheck("orig_9709_m1_forces_resolving_forces",
    "arena9709m1-ch03-short-054", value, version)?.status;
  assert.equal(checkBearing("323.1°"), "correct");
  assert.equal(checkBearing("360-atan(3/4)*180/pi"), "correct");
  assert.equal(checkBearing("323"), "retry");
  assert.equal(checkBearing("216.9"), "retry");
});

test("force models handle direction, contact, and phase boundaries", () => {
  assert.deepEqual(components(60, 90), [0, 60]);
  assert.deepEqual(resultantFromBearings([[30, 0], [30, 180]]), { east: 0, north: 0, magnitude: 0, bearing: null });
  assert.equal(resultantFromBearings([[40, 0], [30, 270]]).bearing?.toFixed(1), "323.1");
  assert.equal(liftForces(70, -10).reaction, 0);
  assert.equal(liftForces(70, -14).contact, false);
  assert.equal(inclineForces(2, 60, 60, 220).acceleration, null);
  assert.equal(inclineForces(2, 0, 90, 20).reaction, 0);
  assert.deepEqual(supportTensions(40, 4, 3, 3), { left: 25, right: 25 });
  assert.equal(triangleForces(3, 4, 90, 8).possible, false);
  assert.equal(triangleForces(3, 4, 90, 5).required, 5);
  const horizontal = horizontalMotion(10, 0, 100, 5);
  assert.equal(horizontal.duration, 0.5);
  assert.equal(horizontal.at(horizontal.duration).velocity, 0);
  const stages = driveAndCoast(5, 20, 5, 3);
  assert.equal(stages.at(3).velocity, 12);
  assert(Math.abs(stages.at(3 - 1e-8).position - stages.at(3).position) < 1e-6);
  assert.equal(stages.at(stages.duration).velocity, 0);
  const drag = verticalMotion(12, 4, 0.2);
  assert.equal(drag.at(drag.turn).velocity, 0);
  assert.equal(drag.at(drag.turn - 1e-6).acceleration, -12);
  assert.equal(drag.at(drag.turn + 1e-6).acceleration, -8);
  assert(Math.abs(drag.at(drag.duration).position) < 1e-9);
  for (const { forces } of Object.values(forceScenarios)) {
    assert.deepEqual(checkForceDiagram(forces, forces), { missing: [], wrong: [], extra: [] });
    assert.deepEqual(checkForceDiagram(forces, { ...forces, resultant: 0 }).extra, ["resultant"]);
  }
});
