import assert from "node:assert/strict";
import { test } from "node:test";
import { studyLayout, studyRevision } from "../src/lib/authored-study";
import { contentPackage, packageQuestions, packageTopic } from "../src/lib/content-package-content";
import { checkRatesPrediction, ratesPrediction } from "../src/lib/igcse-rates-model";
import { gradeSquare, squarePublicLesson, squarePublicQuestion } from "../src/lib/square-content";

const key = "0580-number-rates";
const previous = contentPackage(key,"1.0.0"), current = contentPackage(key,"1.1.0");
const topic = (lesson: string) => packageTopic("igcse-0580-rates-"+lesson,current.version)!;
const id = (number: string) => "ig0580-new-ch12-v1-"+number;

test("the Rates revision retains five lesson identities and all 150 older tasks", () => {
  assert.deepEqual(current.lessons,previous.lessons);
  assert.deepEqual(current.questions.slice(0,150),previous.questions);
  const additions = current.questions.slice(150);
  assert.deepEqual(additions.reduce((counts,q) => {
    counts[q.fields[0]?.type==="choice" ? 0 : q.fields.length ? 1 : 2]++;
    return counts;
  },[0,0,0]),[24,31,31]);
  assert.ok(["042","069","074","096"].every(number=>!additions.some(q=>q.id===id(number))));
  assert.ok(["080","053"].every(number=>additions.some(q=>q.id===id(number))));
  for (const question of additions) {
    const dto = squarePublicQuestion(topic(question.lesson),question.id);
    assert.ok(dto && !JSON.stringify(dto).includes("katex-error"),question.id);
    if (question.fields.length) {
      const imported = packageQuestions(topic(question.lesson).key,current.version)!.find(q=>q.id===question.id)!;
      assert.equal(gradeSquare(imported,{answer:String(question.fields[0].expected)}).correct,true,question.id);
    }
  }
});

test("conversion, fractional hours and total elapsed time are graded in Arena's question bank", () => {
  for (const [lesson,number,valid,invalid] of [
    ["pay-exchange","039","270/2","126"],
    ["flow-fuel","076","176/5","35.19"],
    ["compound-measures","047","120.0","1920"],
    ["speed-units","035","72.0","50/9"],
    ["average-journeys","036","56","67.2"],
    ["average-journeys","053","32","36"],
  ]) {
    const question = packageQuestions(topic(lesson).key,current.version)!.find(q=>q.id===id(number))!;
    assert.equal(gradeSquare(question,{answer:valid}).correct,true,number);
    assert.equal(gradeSquare(question,{answer:invalid}).correct,false,number);
  }
});

test("all 11 models and 20 new examples are present and both papers keep their written solutions gated", () => {
  const visible = new Map(current.questions.map(q=>[q.id,q.id]));
  for (const paper of [1,2,3,4]) {
    const calculator = paper>=3;
    const lesson = squarePublicLesson(topic("average-journeys"),visible,{paper});
    assert.equal(lesson.questions.some(q=>q.uid===id("091")),calculator);
    const sections = lesson.study!.sections.filter(s=>s.id.startsWith("0580-rates-test-"));
    assert.equal(sections.length,1);
    const [section] = sections;
    assert.deepEqual(section.paperNumbers,calculator ? [3,4] : [1,2]);
    assert.equal(section.minutes,40);
    const assessment = section.blocks.find(block=>block.kind==="paperTest")!;
    assert.equal(assessment.questions.length,10);
    assert.equal(assessment.questions.reduce((marks,q)=>marks+q.marks,0),30);
    assert.ok(assessment.gated && assessment.questions.every(q=>!q.solution));
  }
  const labs = new Set<string>();
  let addedExamples = 0;
  for (const lesson of current.lessons) {
    const layout = studyLayout(lesson.id,current.version)!;
    const earlier = studyLayout(lesson.id,previous.version)!.examples;
    assert.deepEqual(layout.examples.slice(0,earlier.length),earlier);
    addedExamples += layout.examples.length-earlier.length;
    for (const section of layout.study.sections) {
      for (const block of section.blocks) if (block.kind==="ratesLab") labs.add(block.lab);
    }
    assert.ok(!JSON.stringify(layout).includes("katex-error"));
    assert.ok(!JSON.stringify(studyRevision(lesson.id,current.version)).includes("katex-error"));
  }
  assert.equal(addedExamples,20);
  assert.equal(labs.size,11);
});

test("models use exact inverse conversions and handle no net flow, equal fuel use and stops", () => {
  const currency = ratesPrediction("currency",{a:50,r:15,dir:"b"},[]);
  assert.ok(checkRatesPrediction(currency,"100/3"));
  assert.ok(!checkRatesPrediction(currency,"33.33"));
  assert.equal(ratesPrediction("flow",{s:25,in:5,out:5,t:5},[]).answer,"25");
  assert.equal(ratesPrediction("fuel",{a:5,b:20,d:400},[]).answer,"Equal");
  const stop = {d1:36,t1:45,stop:15,d2:24,t2:30};
  assert.equal(ratesPrediction("journey",stop,[]).answer,"40");
  assert.equal(ratesPrediction("journey",{...stop,stop:0},[]).answer,"48");
  assert.equal(ratesPrediction("avg",{a:24,b:48,d:48},[]).answer,"32");
  const pressure = ratesPrediction("compound",{kind:"p",a:96,b:12,task:"b"},[]);
  assert.equal(pressure.hiddenControl,"b");
  assert.equal(pressure.answer,"12");
});
