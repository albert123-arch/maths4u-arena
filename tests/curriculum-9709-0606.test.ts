import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import deBank from "../content/original/9709-p3/differential-equations-v1.json";
import deRevision from "../content/original/9709-p3/differential-equations-revision.json";
import { gradeStudyCheck, studyLayout } from "../src/lib/authored-study";
import { contentPackage, packageTopic, questionPackageVersion } from "../src/lib/content-package-content";
import { reviseQuestionBank } from "../src/lib/content-package-revision";

const deConditions = {
  orig_9709_p3_de_general: [String.raw`n\ne -1`, String.raw`k\ne 0`, String.raw`b\ne 0`, String.raw`a\ne 0`],
  orig_9709_p3_de_separation: [String.raw`g(y)\ne 0`],
  orig_9709_p3_de_particular: [String.raw`y\ne 0`],
  orig_9709_p3_de_interpretation: [String.raw`A\ne 0`],
};

test("9709 differential-equation conditions use rendered not-equal operators", () => {
  for (const [id, conditions] of Object.entries(deConditions)) {
    const text = JSON.stringify(studyLayout(id));
    assert.doesNotMatch(text, /(?<!\\)\\ne(?=[-\d])|katex-error/, id);
    for (const condition of conditions) assert.ok(text.includes(JSON.stringify(condition).slice(1,-1)), condition);
    assert.equal((text.match(/≠/g) ?? []).length, conditions.length, id);
  }
});

test("9709 differential-equation bank revision only repairs malformed TeX", () => {
  const { previous, current, changed } = reviseQuestionBank(deBank, deRevision);
  assert.equal(previous.version, "1.0.1");
  assert.equal(current.version, "1.0.2");
  assert.equal(changed.size, 4);
  assert.deepEqual(
    JSON.parse(JSON.stringify({ ...previous, version: current.version }).replace(/(?<!\\)\\ne(?=[-\d])/g, "\\\\ne ")),
    current,
  );
  assert.deepEqual(contentPackage(previous.key, previous.version), previous);
  assert.deepEqual(contentPackage(current.key, current.version), current);
  const topic = packageTopic("orig_9709_p3_de_particular", current.version);
  assert.ok(topic?.compatibleVersions?.includes("1.0.0"));
  assert.ok(topic?.compatibleVersions?.includes("1.0.1"));
  const unchanged = current.questions.find(question => !changed.has(question.id));
  assert.ok(unchanged);
  assert.equal(questionPackageVersion(current, unchanged.id), previous.version);
});

test("0606 learners find the domain first and the full range second", () => {
  const id = "addmaths-0606-functions-composites";
  const domain = id + "-range-domain-check";
  const turning = id + "-range-turning-point-check";
  assert.equal(gradeStudyCheck(id, domain, { domain: "[0,4]", range: "[0,3]" })?.status, "correct");
  assert.equal(gradeStudyCheck(id, domain, { domain: "0 <= x <= 4", range: "0 <= y <= 3" })?.status, "correct");
  const outsideDomain = gradeStudyCheck(id, domain, { domain: "[-2,4]", range: "[0,3]" });
  assert.equal(outsideDomain?.status, "retry");
  assert.match(outsideDomain?.feedback ?? "", /stated condition/);
  assert.match(gradeStudyCheck(id, domain, { domain: "[0,4]", range: "[0,2sqrt(2)]" })?.feedback ?? "", /turning point/);
  assert.match(gradeStudyCheck(id, turning, "[1,4]")?.feedback ?? "", /come from the endpoints/);
  assert.equal(gradeStudyCheck(id, turning, "0 <= y <= 4")?.status, "correct");
});

test("0606 required techniques preserve difficulty separately and use syllabus codes", () => {
  const requirements = [
    ["lines-parallel-perpendicular", "bisector", "7.3"],
    ["lines-make-model-linear", "exponential", "7.4"],
    ["lines-recover-original-relation", "cube-root", "7.4"],
    ["circles-intersections-with-a-line", "count", "8.2"],
    ["circles-two-circles", "unequal", "8.4"],
    ["logs-log-graphs", "log-direction", "6.1"],
  ];
  for (const [id, sectionId, code] of requirements) {
    const section = studyLayout("addmaths-0606-" + id)?.study.sections.find(section => section.id === sectionId);
    assert.equal(section?.requirementStatus, "required", id);
    assert.deepEqual(section.objectiveCodes, [code], id);
    assert.ok(section.blocks.some(block => block.kind === "check"), id);
  }
});

test("0606 sloping lines, chord endpoints and both tangents require complete answers", () => {
  const secant = "addmaths-0606-circles-intersections-with-a-line";
  const chord = "addmaths-0606-circles-two-circles";
  assert.equal(gradeStudyCheck(secant, secant + "-oblique-secant", "(4,3),(-3,-4)")?.status, "correct");
  assert.equal(gradeStudyCheck(secant, secant + "-tangent-parameter", "{6,-6}")?.status, "correct");
  assert.match(gradeStudyCheck(secant, secant + "-tangent-parameter", "{6}")?.feedback ?? "", /negative square root/);
  assert.equal(gradeStudyCheck(chord, chord + "-sloping-chord", { line: "y=10-3x", points: "(4,-2);(2,4)" })?.status, "correct");
  assert.notEqual(gradeStudyCheck(chord, chord + "-sloping-chord", { line: "3x+y=10", points: "(4,-2)" })?.status, "correct");
  assert.equal(gradeStudyCheck(chord, chord + "-sloping-chord-extra", { line: "7y=x+25", points: "(3,4),(-4,3)" })?.status, "correct");
});

test("9709 inverse tangent by parts accepts the exact definite integral", () => {
  const id = "orig_9709_p3_int_parts";
  const worked = studyLayout(id)?.examples.find(example => example.title.includes("inverse tangent"));
  assert.ok(worked?.steps?.length === 3);
  assert.match(worked.steps[1], /x\^2\}\{1\+x\^2\}=1-/);
  assert.equal(gradeStudyCheck(id, "M4U-9709-P3-INT-NOTE-PARTS-ATAN", "(pi-2)/2")?.status, "correct");
});

test("0606 five linked motion graphs include a worked diagram and pencil-and-paper construction", () => {
  const l = studyLayout("addmaths-0606-kinematic-graphs");
  assert.ok(l);
  const linked = l.study.sections.find(s => s.id === "five-linked-motion-graphs");
  assert.equal(linked?.requirementStatus, "required");
  assert.deepEqual(linked.objectiveCodes, ["14.15"]);
  const diagrams = linked.blocks.filter(b => b.kind === "example");
  assert.equal(diagrams.length, 2);
  assert.match(l.examples[diagrams[0].index].steps!.join(""), /five-linked-motion-graphs\.svg/);
  assert.match(l.examples[diagrams[0].index].steps!.join(""), /D\(5\)=13/);
  assert.equal(diagrams[1].tryFirst, true);
  assert.match(l.examples[diagrams[1].index].question, /On paper, sketch/);
});

test("0606 cubic practice asks students to obtain every root without supplying a factor", () => {
  const id = "addmaths-0606-factors-polynomials-cubic-roots";
  const check = id + "-find-first-root";
  assert.equal(gradeStudyCheck(id, check, "x = 4 or x = -3 or x = 2")?.status, "correct");
  assert.match(gradeStudyCheck(id, check, "{2}")?.feedback ?? "", /trial root is only the start/);
});

test("0606 and 9709 paper sketches and proofs use the local step-by-step model figures", () => {
  const topics = [
    ["addmaths-0606-functions-inverse-graphs", "reflect-quadratic-branch", 2],
    ["addmaths-0606-vectors-ratios", "symbolic-intersection-ratio", 1],
    ["addmaths-0606-vectors-lines", "general-vector-intersection", 0],
    ["orig_differentiation_curve_behaviour", "sketch-a-cubic", 2],
    ["orig_9709_m1_kin_motion", "sketch-position-from-motion", 1],
    ["orig_9709_m1_kin_velocity_graphs", "sketch-velocity-from-motion", 1],
    ["orig_9709_m1_kin_piecewise", "sketch-shared-phase-joins", 2],
  ] as const;
  for (const [id, sectionId, count] of topics) {
    const lesson = studyLayout(id);
    assert.ok(lesson, id);
    const section = lesson.study.sections.find(s => s.id === sectionId);
    assert.ok(section, id);
    assert.ok(section.blocks.some(block => block.kind === "example" && block.tryFirst), id);
    const rendered = section.blocks.filter(block => block.kind === "example").map(block => {
      const { question, steps } = lesson.examples[block.index];
      return question + (steps ?? []).join("");
    }).join("");
    assert.doesNotMatch(rendered, /katex-error/, id);
    const figures = [...rendered.matchAll(/src="(\/assets\/[^"]+\.svg)"/g)].map(match => match[1]);
    assert.equal(figures.length, count, id);
    for (const file of figures) assert.match(readFileSync("public" + file, "utf8"), /<svg[^>]+viewBox="[^"]+"/, file);
  }
});
