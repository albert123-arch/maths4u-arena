import test from "node:test";
import assert from "node:assert/strict";
import { gradeStudyCheck, studyCheckSolution, studyLayout } from "../src/lib/authored-study";
import { contentPackage, packageTopic } from "../src/lib/content-package-content";
import { symmetryLessonId as lesson } from "../src/lib/stage-seven-navigation";

const version = "1.1.4";
const sections = studyLayout(lesson, version, false)!.study.sections;
const checks = sections.slice(-2).flatMap(s => s.blocks).filter(b => b.kind === "check");
const grade = (suffix: string, input: string | Record<string, string>) =>
  gradeStudyCheck(lesson, "s7-symmetry-" + suffix, input, version);

test("Only the current lesson extends the original study path. No worked overlays or keys before a prediction", () => {
  assert.deepEqual(sections.slice(0,-2), studyLayout(lesson,"1.1.3",false)!.study.sections);
  assert.deepEqual(sections.slice(-2).map(s => s.id), ["symmetry-trail","symmetry-week"]);
  assert.equal(new Set(checks.map(c => c.id)).size, 5);
  for (const check of checks) {
    assert.equal(studyCheckSolution(lesson,check.id,version), undefined);
    assert.equal(gradeStudyCheck(lesson,check.id,"1","1.1.3"), undefined);
    assert.doesNotMatch(JSON.stringify(check), /"expected"|"solution"|B′|two squares unmatched|order is 1/);
  }
});

test("Reuse three illustrated questions with their original identifiers and keys", () => {
  const bank = contentPackage(packageTopic(lesson)!.packageKey!);
  assert.equal(bank.version,version);
  const problems = bank.questions.filter(q => q.id.startsWith(lesson + "-"));
  assert.equal(problems.length,44);
  for (const [id,key] of [["P01","3"],["P03","9"]]) {
    const entry = problems.find(q => q.id === lesson + "-" + id + "-0")!;
    assert.match(entry.prompt_html, /<img /);
    assert.equal(entry.fields[0].expected,key);
  }
  const turn = contentPackage(packageTopic("lower-0862-s7-transformations")!.packageKey!);
  const target = new URL(sections.at(-1)!.practiceLinks![0].href,"http://localhost");
  const task = turn.questions.find(q => q.id === target.searchParams.get("item"))!;
  assert.equal(task.id, "s7-rotation-quarter-turn");
  assert.equal(task.fields[0].expected, `(${1 - (4 - (-1))}, ${-1 + (3 - 1)})`);
});

test("Reflection across AC misses D. A half turn around the centre sends B to D", () => {
  const projection = (6*6)/(6*6+4*4);
  assert.ok(Math.abs((2*projection*6-6)-30/13) < 1e-10);
  assert.ok(Math.abs(2*projection*4-72/13) < 1e-10);
  assert.deepEqual([2*3-6,2*2-0],[0,4]);
  assert.equal(grade("fold",{ fold:"B" })?.status,"format");
  for (const fold of ["A","B"]) for (const turn of ["A","B","C","D"]) {
    const result = grade("fold",{fold,turn})!;
    assert.equal(result.status,fold === "B" && turn === "C" ? "correct" : "retry");
    assert.match(result.feedback,/B′/);
  }
});

test("Only the reflected mosaic matches, independent of tap order", () => {
  const source = [2,5,6,7];
  const reflected = source.map(n => 6*Math.floor((n-1)/3)+4-n);
  assert.equal(grade("tiles",reflected.reverse().join(","))?.status,"correct");
  for (const wrong of [source.join(","),"2,4,5","2,4,5,9,8"]) assert.equal(grade("tiles",wrong)?.status,"retry");
});

test("Track both marks, reject the equal-area claim and distinguish a full turn from no matches", () => {
  assert.equal(grade("badges",{move:"B",regular:"A"})?.status,"correct");
  assert.equal(grade("badges",{move:"A",regular:"A"})?.status,"retry");
  assert.equal(grade("badges",{move:"B",regular:"B"})?.status,"retry");
  assert.equal(grade("flag","C")?.status,"correct");
  assert.equal(grade("flag","A")?.status,"retry");
  assert.equal(grade("kite",{lines:"1",order:"1"})?.status,"correct");
  for (const order of ["0","2"]) assert.equal(grade("kite",{lines:"1",order})?.status,"retry");
});
