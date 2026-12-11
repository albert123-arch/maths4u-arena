import assert from "node:assert/strict";
import { test } from "node:test";
import { studyLayout, studyRevision } from "../src/lib/authored-study";
import { contentPackage, packageQuestions, packageTopic } from "../src/lib/content-package-content";
import { contentPackageSchema } from "../src/lib/content-package-schema";
import { checkMoneyPrediction, moneyPrediction } from "../src/lib/igcse-money-model";
import { gradeSquare, squarePublicLesson, squarePublicQuestion } from "../src/lib/square-content";

const key = "0580-number-money";
const previous = contentPackage(key,"1.0.0"), current = contentPackage(key,"1.1.0");
const topic = (lesson: string) => packageTopic("igcse-0580-money-"+lesson,current.version)!;
const id = (number: string) => "ig0580-new-ch16-v1-"+number;

test("the four lessons and 120 existing tasks survive the two expanded practice pools", () => {
  assert.deepEqual(current.lessons,previous.lessons);
  assert.deepEqual(current.questions.slice(0,120),previous.questions);
  const additions = current.questions.slice(120);
  assert.deepEqual(additions.reduce((counts,item)=>{
    counts[item.fields[0]?.type==="choice" ? 0 : item.fields.length ? 1 : 2]++;
    return counts;
  },[0,0,0]),[24,41,24]);
  assert.deepEqual(current.lessons.map(lesson=>current.questions.filter(q=>q.lesson===lesson.key && q.collection!=="exam").length),
    [43,42,10,10]);
  assert.ok(!additions.some(q=>q.id===id("070")));
  assert.ok(additions.some(q=>q.id===id("068")));
  const next = {...additions[0],id:id("901"),family_uid:id("901")};
  assert.throws(()=>contentPackageSchema.parse({...current,questions:[...current.questions,next]}),/6–43 quick checks: totals-and-change/);
  for (const item of additions) {
    const dto = squarePublicQuestion(topic(item.lesson),item.id);
    assert.ok(dto && !JSON.stringify(dto).includes("katex-error"),item.id);
    if (item.fields.length) {
      const imported = packageQuestions(topic(item.lesson).key,current.version)!.find(q=>q.id===item.id)!;
      assert.equal(gradeSquare(imported,{answer:String(item.fields[0].expected)}).correct,true,item.id);
    }
  }
  const written = additions.find(item=>item.id===id("097"))!;
  assert.equal(written.fields.length,0);
  assert.deepEqual(written.parts.map(part=>[part.label,part.marking_criteria.length]),[["(a)",2],["(b)",2]]);
  assert.match(JSON.stringify(written.parts),/Accept their positive remaining balance/);
});

test("the bank keeps exact cents, the applied fee and the correct exchange direction", () => {
  for (const [lesson,number,valid,invalid] of [
    ["totals-and-change","035",["9.40"],["9.4","94/10"]],
    ["totals-and-change","042",["22","44/2"],["37","110"]],
    ["totals-and-change","045",["68.00"],["68","66.40"]],
    ["exchange-rates","050",["76.00"],["118.75","76"]],
    ["exchange-rates","054",["270.00"],["271.00","270"]],
    ["exchange-rates","059",["105.00"],["84.00","105"]],
  ] as const) {
    const question = packageQuestions(topic(lesson).key,current.version)!.find(item=>item.id===id(number))!;
    for (const answer of valid) assert.equal(gradeSquare(question,{answer}).correct,true,number+"/"+answer);
    for (const answer of invalid) assert.equal(gradeSquare(question,{answer}).correct,false,number+"/"+answer);
  }
});

test("paper filtering, lesson materials and the independent interest lessons keep their original scope", () => {
  const visible = new Map(current.questions.map(q=>[q.id,q.id]));
  for (const paper of [1,2,3,4]) {
    const page = squarePublicLesson(topic("exchange-rates"),visible,{paper});
    const calculator = paper>=3;
    for (const number of ["099","100"]) assert.equal(page.questions.some(q=>q.uid===id(number)),calculator);
    const assessments = page.study!.sections.filter(s=>s.id.startsWith("0580-money-test-"));
    assert.equal(assessments.length,1);
    const section = assessments[0];
    assert.deepEqual(section.paperNumbers,calculator ? [3,4] : [1,2]);
    assert.equal(section.minutes,40);
    const block = section.blocks.find(b=>b.kind==="paperTest")!;
    assert.equal(block.questions.length,10);
    assert.equal(block.questions.reduce((sum,q)=>sum+q.marks,0),30);
    assert.ok(block.gated && block.questions.every(q=>!q.solution));
  }
  const labs = new Set<string>();
  let addedExamples = 0;
  for (const lesson of current.lessons) {
    const layout = studyLayout(lesson.id,current.version)!;
    const earlier = studyLayout(lesson.id,previous.version)!;
    assert.deepEqual(layout.examples.slice(0,earlier.examples.length),earlier.examples);
    addedExamples += layout.examples.length-earlier.examples.length;
    for (const section of layout.study.sections) {
      for (const block of section.blocks) if (block.kind==="moneyLab") labs.add(block.lab);
    }
    if (lesson.key.endsWith("interest")) {
      assert.deepEqual(layout,earlier);
      assert.deepEqual(studyRevision(lesson.id,current.version),studyRevision(lesson.id,previous.version));
    }
    assert.ok(!JSON.stringify(layout).includes("katex-error"));
    assert.ok(!JSON.stringify(studyRevision(lesson.id,current.version)).includes("katex-error"));
  }
  assert.equal(addedExamples,16);
  assert.equal(labs.size,6);
});

test("interactive models cover insufficient cash, reversed rates, full spending and equal whole-pack costs", () => {
  const shortfall = moneyPrediction("receipt",{n:5,price:235,cash:5});
  assert.match(shortfall.prompt,/extra amount/);
  assert.equal(shortfall.answer,"6.75");
  assert.equal(moneyPrediction("receipt",{n:4,price:125,cash:5}).answer,"0.00");
  assert.equal(moneyPrediction("bill",{f:0,r:35,n:35}).answer,"12.25");
  assert.ok(checkMoneyPrediction(moneyPrediction("wages",{h:3,m:20,r:18}),"60.00"));
  assert.ok(!checkMoneyPrediction(moneyPrediction("wages",{h:3,m:20,r:18}),"60"));
  assert.equal(moneyPrediction("exchange",{amount:180,rate:125,mode:"EUR to GBP"}).answer,"144.00");
  assert.equal(moneyPrediction("trip",{a:250,r1:6,spend:100,r2:5}).answer,"0.00");
  assert.equal(moneyPrediction("pack",{need:12,a:6,b:12,pa:300,pb:600}).answer,"equal");
});
