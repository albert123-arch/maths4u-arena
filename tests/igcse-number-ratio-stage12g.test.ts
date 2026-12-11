import assert from "node:assert/strict";
import { test } from "node:test";
import { studyLayout, studyRevision } from "../src/lib/authored-study";
import { contentPackage, packageQuestions, packageTopic } from "../src/lib/content-package-content";
import { checkRatioPrediction, ratioPrediction } from "../src/lib/ratio-proportion-model";
import { gradeSquare, squarePublicLesson, squarePublicQuestion } from "../src/lib/square-content";

const key = "0580-number-ratio-proportion";
const previous = contentPackage(key, "1.0.1"), current = contentPackage(key, "1.1.0");
const topic = (lesson: string) => packageTopic("igcse-0580-ratio-"+lesson, current.version)!;
const id = (number: string) => "ig0580-new-ch11-v1-"+number;

test("the revision retains the four topics and adds unique original tasks with their supported formats", () => {
  assert.deepEqual(current.lessons, previous.lessons);
  assert.deepEqual(current.questions.slice(0,120), previous.questions);
  const additions = current.questions.slice(120);
  assert.deepEqual(additions.reduce((counts,item) => {
    counts[item.fields[0]?.type === "choice" ? 0 : item.fields.length ? 1 : 2]++;
    return counts;
  },[0,0,0]), [24,21,39]);
  assert.ok(["036","050","060","064","074","094"].every(number => !additions.some(item=>item.id===id(number))));
  assert.ok(["080","090"].every(number => additions.find(item=>item.id===id(number))?.marks===3));
  for (const item of additions) {
    const dto = squarePublicQuestion(topic(item.lesson),item.id);
    assert.ok(dto && !JSON.stringify(dto).includes("katex-error"),item.id);
    if (item.fields.length) {
      const question = packageQuestions(topic(item.lesson).key,current.version)!.find(q=>q.id===item.id)!;
      const field = item.fields[0];
      const answer = field.igcse_format?.kind==="ordered-values" ? JSON.parse(String(field.expected)).join("; ") : field.expected;
      assert.equal(gradeSquare(question,{ [field.key]: answer }).correct,true,item.id);
    }
  }
});

test("ratio form, ordered shares and exact map distances are graded in the actual bank", () => {
  for (const [lesson, number, accepted, rejected] of [
    ["simplifying","057",["70:9","70 ∶ 9"],["140:18","9:70","70/9","70.0:9"]],
    ["scale","051",["3:4:2"],["6:8:4","2:4:3","3:4"]],
    ["sharing","047",["30; 50; 70","30, 50, 70","60/2; 50; 70"],["50; 30; 70","30; 50"]],
    ["scale","041",["80/7","160/14"],["11.4","80/70"]],
  ] as const) {
    const question = packageQuestions(topic(lesson).key,current.version)!.find(q=>q.id===id(number))!;
    for (const value of accepted) assert.equal(gradeSquare(question,{answer:value}).correct,true,value);
    for (const value of rejected) assert.equal(gradeSquare(question,{answer:value}).correct,false,value);
  }
});

test("paper practice preserves eligibility and both thirty-mark assessments", () => {
  const visible = new Map(current.questions.map(q=>[q.id,q.id]));
  for (const [name,key,papers] of [["A","sharing",[1,2]],["B","best-value",[3,4]]] as const) {
    const sheet = (paper: number) => squarePublicLesson(topic(key),visible,{paper});
    const section = sheet(papers[0]).study!.sections.find(s=>s.id==="0580-ratio-test-"+name)!;
    assert.deepEqual(section.paperNumbers,papers);
    assert.equal(section.minutes,40);
    const test = section.blocks.find(block=>block.kind==="paperTest")!;
    assert.equal(test.questions.length,10);
    assert.equal(test.questions.reduce((marks,q)=>marks+q.marks,0),30);
    assert.ok(test.gated && test.questions.every(q=>!q.solution));
    const bestValue = squarePublicLesson(topic("best-value"),visible,{paper:papers[0]}).questions;
    for (const number of ["042","056","070"]) assert.equal(bestValue.some(q=>q.uid===id(number)),name==="B");
  }
  const layouts = current.lessons.map(l=>studyLayout(l.id, current.version)!);
  const sections = layouts.flatMap(layout=>layout.study.sections);
  const labs = sections.flatMap(section=>section.blocks).filter(block=>block.kind==="ratioLab");
  assert.equal(new Set(labs.map(lab=>lab.lab)).size,10);
  let addedExamples = 0;
  for (const [index,layout] of layouts.entries()) {
    const earlier = studyLayout(current.lessons[index].id,previous.version)!.examples;
    assert.deepEqual(layout.examples.slice(0,earlier.length),earlier);
    addedExamples += layout.examples.length-earlier.length;
  }
  assert.equal(addedExamples,16);
  assert.ok(layouts.every(l=>!JSON.stringify(l).includes("katex-error")));
  assert.ok(current.lessons.every(l=>!JSON.stringify(studyRevision(l.id,current.version)).includes("katex-error")));
});

test("model results handle change of scale, reversed order, exact prices and a tie", () => {
  const share = ratioPrediction("difference",{a:1,delta:6,k:15,mode:"known"},[]);
  assert.ok(checkRatioPrediction(share,"15; 105"));
  assert.ok(!checkRatioPrediction(share,"105; 15"));
  const linked = ratioPrediction("linked",{a:3,b:6,c:2,d:4},[]);
  assert.equal(linked.answer,"1:2:4");
  assert.ok(!checkRatioPrediction(linked,"2:4:8"));
  const mixture = ratioPrediction("mixture",{a:10,b:20,m:12},[]);
  assert.equal(mixture.answer,"11:4");
  const scale = ratioPrediction("map",{cm:1.5,s:"125000"},[]);
  assert.ok(checkRatioPrediction(scale,"15/8"));
  const value = ratioPrediction("value",{a:400,pa:250,b:800,pb:500},[]);
  assert.equal(value.answer,"Equal");
  assert.deepEqual(value.figure,{kind:"value",prices:["6.25","6.25"],lengths:[6.25,6.25]});
});
