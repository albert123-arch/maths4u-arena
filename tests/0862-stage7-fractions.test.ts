import assert from "node:assert/strict";
import test from "node:test";
import { gradeStudyCheck, studyCheckSolution, studyLayout, studyRevision } from "../src/lib/authored-study";
import { contentPackage } from "../src/lib/content-package-content";

const id = "lower-0862-s7-calculating-fractions";
const version = "1.3.2";
const current = studyLayout(id, version, false)!;
const prior = studyLayout(id, "1.3.1", false)!;
const run = (suffix: string, answer: string | Record<string,string>) =>
  gradeStudyCheck(id,"s7-fraction-" + suffix,answer,version)!;
const blocks = current.study.sections.flatMap(s => s.blocks);
const checks = blocks.filter(b => b.kind === "check" && b.workspace?.kind === "fractions");

test("4.3 retains its legacy checks, eight example questions, revision and lab", () => {
  const models = blocks.filter(b => b.kind === "example" && b.fractionModel && b.tryFirst);
  assert.equal(models.length,8);
  assert.deepEqual(current.examples.map(e => e.question),prior.examples.map(e => e.question));
  assert.deepEqual(studyRevision(id,version),studyRevision(id,"1.3.1"));
  for (const s of prior.study.sections) {
    const now = current.study.sections.find(n => n.id === s.id)!;
    for (const check of s.blocks.filter(b => b.kind === "check" || b.kind === "guidedChecks" || b.kind === "equivalentFormsLab")) {
      assert.ok(now.blocks.some(b => JSON.stringify(b) === JSON.stringify(check)));
    }
  }
  assert.equal(checks.length,8);
  assert.equal(new Set(checks.map(c => "id" in c && c.id)).size,8);
  for (const c of checks) {
    assert.ok(c.kind === "check");
    assert.doesNotMatch(JSON.stringify(c),/"expected"|"solution"|katex-error|Pour juice/);
    assert.equal(studyCheckSolution(id,c.id,version),undefined);
    assert.equal(gradeStudyCheck(id,c.id,"1","1.3.1"),undefined);
  }
});

test("Starting estimates agree with the original practice keys, including common units", () => {
  const bank = contentPackage("0862-s7-fractions-ratio",version);
  const items = bank.questions.filter(q => q.id.startsWith(id+"-"));
  assert.equal(items.length,44);
  assert.deepEqual(items,contentPackage(bank.key,"1.3.1").questions.filter(q => q.id.startsWith(id+"-")));
  for (const [n,expected] of ["347/21","48/143","13/14"].entries()) {
    const link = current.study.sections[n].practiceLinks![0];
    const item = new URL(link.href,"http://localhost").searchParams.get("item");
    assert.equal(items.find(q => q.id===id+"-P0"+(n+1)+"-0")?.fields[0].expected,expected);
    assert.equal(items.find(q => q.id===item)?.fields[0].expected,["347/21","1/5","2/3"][n]);
  }
  assert.equal(gradeStudyCheck(id,"s7-fraction-rope","A",version)?.status,"retry");
  assert.equal(run("rope","C").status,"correct");
  assert.equal(run("part",{estimate:"A",plot:"96/286"}).status,"correct");
  assert.equal(run("part",{estimate:"B",plot:"48/143"}).status,"retry");
  assert.equal(run("measure",{estimate:"B",measures:"13/14"}).status,"correct");
  assert.equal(run("measure",{estimate:"B",measures:"14/13"}).status,"retry");
});

test("A valid explanation choice and an exact number are both required", () => {
  for (const total of ["2.5","5/2"]) assert.equal(run("repair",{reason:"B",total}).status,"correct");
  assert.equal(run("repair",{reason:"A",total:"2.5"}).status,"retry");
  assert.equal(run("repair",{reason:"B",total:"1.25"}).status,"retry");
  assert.equal(run("story","3").status,"correct");
  assert.equal(run("story","10/3").status,"retry");
});

test("Three full cups, three twentieths of a litre and three quarters of a cup are distinct", () => {
  const correct = {cups:"3",left:"3/20",share:"3/4"};
  assert.equal(run("jug",correct).status,"correct");
  assert.equal(run("jug",{cups:"3",left:"0.15",share:"6/8"}).status,"correct");
  for (const wrong of [{cups:"3.75"},{left:"3/4"},{share:"3/20"},{left:"0.14999"}]) {
    assert.equal(run("jug",{...correct,...wrong}).status,"retry");
  }
  assert.equal(run("jug",{cups:"3",share:"3/4"}).status,"format");
  assert.equal(run("jug",{...correct,left:"3/0"}).status,"format");
});

test("Delayed questions accept equivalent exact values without a method hint", () => {
  assert.equal(run("reverse","1.5").status,"correct");
  assert.equal(run("reverse","3/2").status,"correct");
  assert.equal(run("reverse","0.3").status,"retry");
  assert.equal(run("length","6").status,"correct");
  assert.equal(run("length","5").status,"retry");
  for (const b of current.study.sections.at(-1)!.blocks) {
    assert.ok(b.kind === "check");
    assert.doesNotMatch(b.prompt,/multiply|divide|reciprocal|times|<img/);
  }
});
