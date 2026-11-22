import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { gradeStudyCheck, studyLayout } from "../src/lib/authored-study";
import { contentPackage, questionPackageVersion } from "../src/lib/content-package-content";

const polygon = "igcse-0580-geometry-polygon-angles";
const simultaneous = "igcse-0580-equations-linear-simultaneous";
const primes = "lower-0862-s8-factors-multiples";

test("SC13 and SC16 use corrected rendered formulae and glyphs while keeping earlier editions", () => {
  const percentages = studyLayout("igcse-0580-percentages-successive")!;
  const restored = percentages.examples.find(example => example.title === "Find the increase that restores the original")!;
  assert.match(restored.steps!.join(""), /<mo>×<\/mo>/);
  assert.match(restored.steps!.join(""), /8\.5/);
  const standard = studyLayout("lower-0862-s9-standard-form")!.study.sections.find(section => section.id === "standard-form")!;
  assert.match(JSON.stringify(standard), /<mo>×<\/mo>/);
  assert.match(JSON.stringify(standard), /<mo>≤<\/mo>/);
  const trig = studyLayout("igcse-0580-trigonometry-cosine-rule-and-area")!;
  assert.match(JSON.stringify(trig), /Pythagoras’ theorem/);
  assert.doesNotMatch(JSON.stringify(trig), /вЂ™|В°|katex-error/);
  assert.match(JSON.stringify(contentPackage("0580-trigonometry", "1.0.0")), /PythagorasвЂ™/);
  assert.doesNotMatch(JSON.stringify(contentPackage("0580-trigonometry")), /вЂ™|В°/);
});

test("SC14's current pentagons are strictly convex and immutable historical question data still resolves", () => {
  const previous = contentPackage("0580-geometry", "1.0.1");
  const current = contentPackage("0580-geometry");
  let checked = 0;
  for (const question of current.questions) {
    const caseText = /Four interior angles of an irregular convex pentagon are ([^.]+)\./.exec(question.prompt_html)?.[1];
    if (!caseText) continue;
    const known = [...caseText.matchAll(/\\\((\d+)\^\\circ\\\)/g)].map(match => +match[1]);
    assert.equal(known.length, 4, question.id);
    const fifth = 540 - known.reduce((sum, angle) => sum + angle, 0);
    assert.ok([...known, fifth].every(angle => angle > 0 && angle < 180), question.id);
    assert.ok(question.answer_html.includes(`\\(${fifth}^\\circ\\)`), question.id);
    assert.ok(question.solution_html.includes(`\\(${fifth}^\\circ\\)`), question.id);
    assert.ok(question.parts.some(part => part.marking_criteria.some(mark => mark.description_html.includes(`\\(${fifth}^\\circ\\)`))), question.id);
    if (question.fields.length) assert.equal(question.fields[0].expected, String(fifth), question.id);
    checked++;
  }
  assert.equal(checked, 6);
  const straightAngle = polygon + "-P5-1";
  assert.equal(previous.questions.find(question => question.id === straightAngle)?.fields[0].expected, "180");
  assert.equal(current.questions.find(question => question.id === straightAngle)?.fields[0].expected, "154");
  assert.equal(questionPackageVersion(current, polygon + "-E5-2"), previous.version);
});

test("SC01 and SC08 teach independent prime-factor and equation-scaling decisions", () => {
  const cases: Array<[string, string, string | Record<string, string>, string | Record<string, string>]> = [
    [simultaneous, simultaneous + "-scale-both", "(6,2)", "(2,6)"],
    [simultaneous, simultaneous + "-shop-scale", "(3,2)", "(2,3)"],
    [primes, "s8-prime-powers-180", { a: "2", b: "2", c: "1" }, { a: "1", b: "3", c: "1" }],
    [primes, "s8-prime-powers-hcf-lcm", { hcf: "18", lcm: "360" }, { hcf: "360", lcm: "18" }],
    [polygon, polygon + "-read-6", "166", "192"],
    [polygon, polygon + "-extra-6", "162", "188"],
  ];
  for (const [topic, id, correct, incorrect] of cases) {
    assert.equal(gradeStudyCheck(topic, id, correct)?.status, "correct", id);
    assert.notEqual(gradeStudyCheck(topic, id, incorrect)?.status, "correct", id);
  }
  assert.match(JSON.stringify(studyLayout(simultaneous)), /Scale both equations before adding/);
  assert.match(JSON.stringify(studyLayout(primes)), /Use the least and greatest prime powers/);
});

test("SC12 identifies required Extended sections separately from depth and links to Core topics", () => {
  const topics = [
    "igcse-0580-statistics-quartiles-and-spread",
    "igcse-0580-statistics-cumulative-frequency",
    "igcse-0580-statistics-histograms",
    "igcse-0580-surds-exact-roots",
  ];
  for (const topic of topics) {
    const { study } = studyLayout(topic)!;
    assert.ok(study.sections.every(section => section.syllabusTier === "extended" && section.requirementStatus === "required" && section.level === "core"), topic);
    const link = study.related?.find(item => item.title.startsWith("Core route"));
    assert.ok(link && studyLayout(link.href.split("/").at(-1)!), topic);
  }
});

test("SC07, SC09 and SC11 grade exact signed arithmetic, both roots and grouped mean", () => {
  const cases = [
    ["lower-0862-s7-signed-integers", "s7-estimate-signed-quotient", "-61", "-60"],
    ["lower-0862-s8-integer-calculations", "s8-estimate-negative-product", "-589", "589"],
    ["lower-0862-s8-integer-calculations", "s8-root-power-order", "1", "25"],
    ["igcse-0580-equations-quadratic", "igcse-0580-quadratic-nonmonic-roots", "(-1+sqrt(7))/3 or (-1-sqrt(7))/3", "(-1+sqrt(7))/3"],
    ["igcse-0580-statistics-grouped-data", "igcse-0580-estimate-grouped-discrete", "37/6", "37"],
  ];
  for (const [topic, id, correct, incorrect] of cases) {
    assert.equal(gradeStudyCheck(topic, id, correct)?.status, "correct", id);
    assert.notEqual(gradeStudyCheck(topic, id, incorrect)?.status, "correct", id);
  }
});

test("SC04 models share one scale and keep paper construction arcs in solutions", () => {
  const assets = "public/assets/study/0862/stage-8/";
  const views = studyLayout("lower-0862-s8-solids")!;
  const draw = views.examples.find(example => example.title === "Draw three views to one scale")!;
  assert.match(draw.question!, /curriculum-orthographic-blank/);
  assert.match(draw.steps!.join(""), /curriculum-orthographic-answer/);
  const model = readFileSync(assets + "curriculum-orthographic-model.svg", "utf8");
  assert.match(model, /width="52" height="26"[\s\S]*width="39" height="26"[\s\S]*width="52" height="39"/);
  const answer = readFileSync(assets + "curriculum-orthographic-answer.svg", "utf8");
  assert.match(answer, /width="65" height="39"[\s\S]*width="26" height="39"[\s\S]*width="65" height="26"/);

  const geometry = studyLayout("lower-0862-s8-constructions-midpoints")!;
  const steps = geometry.examples.flatMap(example => example.steps ?? []).join("");
  for (const file of ["triangle", "segment", "angle"] as const) {
    const name = "curriculum-construction-" + file + "-answer.svg";
    assert.ok(steps.includes(name), name);
    const arcs = readFileSync(assets + name, "utf8").match(/stroke-dasharray="4 3"/g);
    assert.equal(arcs?.length, { triangle: 2, segment: 4, angle: 3 }[file], name);
  }
});

test("SC06 and SC10 expose annotated model plots after independent paper work", () => {
  const cases = [
    ["lower-0862-s9-compound-rates", "Compare movement by plotting both sets on one scale", "curriculum-compare-train-rates"],
    ["igcse-0580-sketch-reciprocals", "Sketch a reciprocal with the branches reversed", "curriculum-reciprocal-reversed"],
    ["igcse-0580-sketch-exponentials", "Sketch decay when the base is a fraction", "curriculum-exponential-decay"],
  ];
  for (const [topic, title, asset] of cases) {
    const lesson = studyLayout(topic)!;
    const index = lesson.examples.findIndex(example => example.title === title);
    assert.ok(index >= 0, topic);
    assert.ok(lesson.study.sections.some(section => section.blocks.some(block =>
      block.kind === "example" && block.index === index && block.tryFirst)), topic);
    const steps = lesson.examples[index].steps!.join("");
    assert.ok(steps.includes(asset), topic);
    assert.doesNotMatch(steps, /katex-error/, topic);
  }
});
