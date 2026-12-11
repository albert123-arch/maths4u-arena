import assert from "node:assert/strict";
import { test } from "node:test";
import { studyLayout, studyRevision } from "../src/lib/authored-study";
import { contentPackage, packageQuestions, packageTopic } from "../src/lib/content-package-content";
import { calculatorPrediction, checkCalculatorPrediction } from "../src/lib/igcse-calculator-model";
import { gradeSquare, squarePublicLesson, squarePublicQuestion } from "../src/lib/square-content";
import { igcsePaperOptions, igcsePaperPracticeNumber } from "../src/lib/square-model";

const key = "0580-number-calculator";
const previous = contentPackage(key,"1.0.0"), current = contentPackage(key,"1.1.0");
const topic = (lesson: string) => packageTopic("igcse-0580-calc-"+lesson,current.version)!;
const id = (number: string) => "ig0580-new-ch14-v1-"+number;

test("the calculator revision retains four lesson identities and all 120 older tasks", () => {
  assert.deepEqual(current.lessons,previous.lessons);
  assert.deepEqual(current.questions.slice(0,120),previous.questions);
  const additions = current.questions.slice(120);
  assert.deepEqual(additions.reduce((counts,q) => {
    counts[q.fields[0]?.type==="choice" ? 0 : q.fields.length ? 1 : 2]++;
    return counts;
  },[0,0,0]),[24,41,23]);
  assert.ok(["076","085"].every(number=>!additions.some(q=>q.id===id(number))));
  assert.ok(["074","097"].every(number=>additions.some(q=>q.id===id(number))));
  for (const item of additions) {
    assert.deepEqual(item.paper_numbers,[3,4]);
    const dto = squarePublicQuestion(topic(item.lesson),item.id);
    assert.ok(dto && !JSON.stringify(dto).includes("katex-error"),item.id);
    if (item.fields.length) {
      const question = packageQuestions(topic(item.lesson).key,current.version)!.find(q=>q.id===item.id)!;
      assert.equal(gradeSquare(question,{answer:String(item.fields[0].expected)}).correct,true,item.id);
    }
  }
  const written = additions.find(item=>item.id===id("081"))!;
  assert.equal(written.fields.length,0);
  assert.deepEqual(written.parts.map(part=>[part.label,part.marking_criteria.length]),[["a",1],["b",2],["c",2]]);
  assert.match(JSON.stringify(written.parts),/Compare their correctly rounded x with the exact fraction/);
});

test("the bank checks ordinary notation, requested precision, full values and time units", () => {
  for (const [lesson,number,valid,invalid] of [
    ["enter-expressions","036",["5.00"],["5","5.0"]],
    ["read-display","047",["20300000000000","20,300,000,000,000"],["2.03e13","2.03 × 10^13"]],
    ["read-display","054",["220"],["2.20e2","221"]],
    ["precision-and-checking","057",["0.00700","7.00e-3"],["0.007","0.0070"]],
    ["precision-and-checking","059",["83.29"],["83.21","83.3"]],
    ["money-and-time-display","065",["8.90"],["8.9","89/10"]],
    ["money-and-time-display","069",["7.15","143/20"],["7.09","7.9"]],
  ] as const) {
    const question = packageQuestions(topic(lesson).key,current.version)!.find(q=>q.id===id(number))!;
    for (const answer of valid) assert.equal(gradeSquare(question,{answer}).correct,true,number+"/"+answer);
    for (const answer of invalid) assert.equal(gradeSquare(question,{answer}).correct,false,number+"/"+answer);
  }
});

test("only Papers 3 and 4 select calculator practice and the full chapter assessments", () => {
  const visible = new Map(current.questions.map(q=>[q.id,q.id]));
  const page = topic("money-and-time-display");
  assert.deepEqual(igcsePaperOptions(page),[3,4]);
  assert.equal(igcsePaperPracticeNumber(page,1),3);
  assert.equal(igcsePaperPracticeNumber(page,2),4);
  for (const paper of [1,2]) {
    const lesson = squarePublicLesson(page,visible,{paper});
    assert.equal(lesson.questions.length,0);
    assert.ok(!lesson.study!.sections.some(s=>s.blocks.some(b=>b.kind==="calculatorLab" || b.kind==="paperTest")));
  }
  for (const paper of [3,4]) {
    const lesson = squarePublicLesson(page,visible,{paper});
    assert.ok(lesson.questions.length>30);
    const tests = lesson.study!.sections.filter(s=>s.id.startsWith("0580-calculator-test-"));
    assert.equal(tests.length,2);
    for (const section of tests) {
      assert.equal(section.minutes,40);
      const assessment = section.blocks.find(block=>block.kind==="paperTest")!;
      assert.equal(assessment.questions.length,10);
      assert.equal(assessment.questions.reduce((marks,q)=>marks+q.marks,0),30);
      assert.ok(assessment.gated && assessment.questions.every(q=>!q.solution));
    }
  }
  const labs = new Set<string>();
  let addedExamples = 0;
  for (const lesson of current.lessons) {
    const layout = studyLayout(lesson.id,current.version)!;
    const earlier = studyLayout(lesson.id,previous.version)!.examples;
    assert.deepEqual(layout.examples.slice(0,earlier.length),earlier);
    addedExamples += layout.examples.length-earlier.length;
    for (const section of layout.study.sections) {
      for (const block of section.blocks) if (block.kind==="calculatorLab") labs.add(block.lab);
    }
    assert.ok(!JSON.stringify(layout).includes("katex-error"));
    assert.ok(!JSON.stringify(studyRevision(lesson.id,current.version)).includes("katex-error"));
  }
  assert.equal(addedExamples,16);
  assert.equal(labs.size,6);
});

test("models handle grouped negatives, exact time, display notation and context-specific rounding", () => {
  const root = calculatorPrediction("signroot",{a:3,b:4,mode:"root of sum of squares"});
  assert.ok(checkCalculatorPrediction(root,"5.000"));
  assert.ok(!checkCalculatorPrediction(root,"5"));
  assert.equal(calculatorPrediction("signroot",{a:3,b:4,mode:"negative square"}).answer,"9");
  const exponent = calculatorPrediction("exp",{c:47,e:-5});
  assert.ok(checkCalculatorPrediction(exponent,"0.000047"));
  assert.ok(!checkCalculatorPrediction(exponent,"4.7e-5"));
  const precision = calculatorPrediction("precision",{a:17,b:13,k:80});
  assert.deepEqual(precision.resultFigure,{kind:"precision",roundedInput:"1.31",unroundedResult:"104.62",roundedResult:"104.80"});
  assert.equal(calculatorPrediction("decimalhours",{h:2,m:48}).answer,"2.8");
  assert.equal(calculatorPrediction("interpret",{a:674,b:38,mode:"all items fit"}).answer,"18");
  assert.equal(calculatorPrediction("interpret",{a:674,b:38,mode:"complete pieces"}).answer,"17");
});
