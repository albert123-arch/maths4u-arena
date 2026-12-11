import assert from "node:assert/strict";
import { test } from "node:test";
import { studyLayout, studyRevision } from "../src/lib/authored-study";
import { contentPackage, packageQuestions, packageTopic } from "../src/lib/content-package-content";
import { belongsToPositiveInterval, extremeBound, guaranteedNarrower, roundingBounds } from "../src/lib/limits-of-accuracy-model";
import { gradeSquare, squarePublicLesson, squarePublicQuestion } from "../src/lib/square-content";
import { paperPracticePath } from "../src/lib/square-model";

const key = "0580-number-limits-of-accuracy";
const previous = contentPackage(key,"1.0.1"), current = contentPackage(key,"1.1.0");
const topic = (suffix: string) => packageTopic("igcse-0580-bounds-"+suffix,current.version)!;
const question = (suffix: string) => current.questions.find(q=>q.id==="ig0580-new-ch10-v1-"+suffix)!;

test("the chapter retains its four lessons and all 120 previous tasks", () => {
  assert.deepEqual(current.lessons,previous.lessons);
  assert.deepEqual(current.questions.slice(0,120),previous.questions);
  const additions = current.questions.slice(120);
  assert.deepEqual(additions.reduce((counts,q) => {
    counts[q.fields[0]?.type==="choice" ? 0 : q.fields.length ? 1 : 2]++;
    return counts;
  },[0,0,0]),[24,34,31]);
  assert.equal(question("100"),undefined);
  assert.equal(question("088").lesson,"error-intervals");
  assert.ok(additions.every(q=>q.paper_numbers?.includes(1) === !["sums-products","quotients-decisions"].includes(q.lesson)));
  for (const q of additions) {
    const dto = squarePublicQuestion(topic(q.lesson),q.id);
    assert.ok(dto && !JSON.stringify(dto).includes("katex-error"),q.id);
  }
});

test("exact ordered bounds and half-open intervals retain endpoint order and inclusion", () => {
  const ordered = packageQuestions(topic("single-measurements").key,current.version)!.find(q=>q.id===question("035").id)!;
  for (const [answer, correct] of [["4.75;4.85",true],["19/4;97/20",true],["4.85;4.75",false],["4.75001;4.85",false]] as const) {
    assert.equal(gradeSquare(ordered,{answer}).correct,correct,answer);
  }
  const interval = packageQuestions(topic("error-intervals").key,current.version)!.find(q=>q.id===question("044").id)!;
  for (const [answer,correct] of [
    ["255 ≤ x < 265",true], ["265 > x >= 255",true], ["[255,265)",true], ["510/2 <= x < 265.0",true],
    ["255 < x <= 265",false], ["[255,265]",false], ["(255,265)",false], ["255 <= y < 265",false],
  ] as const) assert.equal(gradeSquare(interval,{interval:answer}).correct,correct,answer);
});

test("rounding and operations use exact endpoints including signed products and quotient limits", () => {
  assert.deepEqual(roundingBounds("0.00780","0.0001"),["0.00775","0.00785"]);
  assert.deepEqual(roundingBounds("-7.3","0.1"),["-7.35","-7.25"]);
  const a = roundingBounds("17","1");
  assert.ok(belongsToPositiveInterval(a,"16.50"));
  assert.ok(!belongsToPositiveInterval(a,"17.50"));
  assert.ok(belongsToPositiveInterval(a,"17499/1000"));
  assert.equal(extremeBound(["11.5","12.5"],["4.5","5.5"],"−",false)?.value,"6");
  assert.equal(extremeBound(["-9","2"],["-5","3"],"×",true)?.value,"45");
  assert.equal(extremeBound(roundingBounds("54","1"),roundingBounds("1.8","0.1"),"÷",false)?.value,"1070/37");
  assert.equal(extremeBound(["1","2"],["-1","1"],"÷",true),undefined);
  assert.ok(guaranteedNarrower(roundingBounds("31.9","0.1"),roundingBounds("32.0","0.1")));
  assert.ok(!guaranteedNarrower(roundingBounds("32.0","0.1"),roundingBounds("32.0","0.1")));
});

test("Core papers exclude Extended calculation while the original full lesson remains available", () => {
  const visible = new Map(current.questions.map(q=>[q.id,q.id]));
  const core=topic("error-intervals"), extension=topic("quotients-decisions");
  assert.equal(paperPracticePath(extension,1),core.path);
  assert.equal(paperPracticePath(extension,3),core.path);
  assert.equal(paperPracticePath(extension,4),extension.path);
  assert.ok(squarePublicLesson(extension,visible,{paper:4}).questions.length>30);
  assert.equal(squarePublicLesson(extension,visible,{paper:1}).questions.length,0);
  const paperA = squarePublicLesson(core,visible,{paper:2}).study!.sections.find(s=>s.id==="0580-bounds-test-A")!;
  const paperB = squarePublicLesson(extension,visible,{paper:4}).study!.sections.find(s=>s.id==="0580-bounds-test-B")!;
  assert.deepEqual(paperA.paperNumbers,[1,2]);
  assert.deepEqual(paperB.paperNumbers,[4]);
  for (const section of [paperA,paperB]) {
    assert.equal(section.minutes,40);
    const block=section.blocks.find(b=>b.kind==="paperTest")!;
    assert.equal(block.questions.length,10);
    assert.equal(block.questions.reduce((sum,q)=>sum+q.marks,0),30);
    assert.ok(block.gated && block.questions.every(q=>!q.solution));
  }
  const layouts=current.lessons.map(l=>studyLayout(l.id,current.version)!);
  const labs=layouts.flatMap(l=>l.study.sections.flatMap(s=>s.blocks)).filter(b=>b.kind==="limitsLab");
  assert.equal(new Set(labs.map(b=>b.lab)).size,8);
  assert.ok(layouts.every(l=>!JSON.stringify(l).includes("katex-error")));
  assert.ok(current.lessons.every(l=>!JSON.stringify(studyRevision(l.id,current.version)).includes("katex-error")));
});
