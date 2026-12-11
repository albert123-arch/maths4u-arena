import assert from "node:assert/strict";
import { test } from "node:test";
import { studyLayout, studyRevision } from "../src/lib/authored-study";
import { contentPackage, packageQuestions, packageTopic } from "../src/lib/content-package-content";
import { checkTimePrediction, timePrediction } from "../src/lib/igcse-time-model";
import { gradeSquare, squarePublicLesson, squarePublicQuestion } from "../src/lib/square-content";

const key = "0580-number-time";
const previous = contentPackage(key,"1.0.0"), current = contentPackage(key,"1.1.0");
const topic = (lesson: string) => packageTopic("igcse-0580-time-"+lesson,current.version)!;
const id = (number: string) => "ig0580-new-ch15-v1-"+number;

test("the time edition preserves the four lessons, 120 older questions and every distinct source clock", () => {
  assert.deepEqual(current.lessons,previous.lessons);
  assert.deepEqual(current.questions.slice(0,120),previous.questions);
  const additions = current.questions.slice(120);
  assert.deepEqual(additions.reduce((counts,item)=>{
    counts[item.fields[0]?.type==="choice" ? 0 : item.fields.length ? 1 : 2]++;
    return counts;
  },[0,0,0]),[24,42,24]);
  for (const item of additions) {
    assert.deepEqual(item.paper_numbers,[1,2,3,4]);
    const dto = squarePublicQuestion(topic(item.lesson),item.id);
    assert.ok(dto && !JSON.stringify(dto).includes("katex-error"),item.id);
    if (item.fields.length) {
      const imported = packageQuestions(topic(item.lesson).key,current.version)!.find(q=>q.id===item.id)!;
      assert.equal(gradeSquare(imported,{answer:String(item.fields[0].expected)}).correct,true,item.id);
    }
  }
  for (const number of ["053","054","055","079","091"]) {
    const clock = squarePublicQuestion(topic("clocks"),id(number))!;
    assert.ok(clock.prompt.includes("/assets/study/0580/time/clock-"+number+".svg"));
    assert.ok(clock.prompt.includes("The short hand"));
    assert.doesNotMatch(clock.prompt,/\[Clock \d+\]/);
  }
  const written = additions.find(item=>item.id===id("081"))!;
  assert.equal(written.fields.length,0);
  assert.deepEqual(written.parts.map(part=>[part.label,part.marking_criteria.length]),[["a",2],["b",2],["c",2]]);
  assert.match(JSON.stringify(written.parts),/allow consistent waiting plus its travel duration/);
  assert.match(squarePublicQuestion(topic("timetables"),written.id)!.prompt,/<th scope="col">Departure \(airport time\)<\/th>/);
});

test("clock grading accepts familiar notation and rejects invalid hours, minutes and half-days", () => {
  for (const [lesson,number,valid,invalid] of [
    ["clocks","047",["19:38","1938","19 38"],["7:38 p.m.","19:83","19:3"]],
    ["clocks","048",["00:14","0014","0:14"],["24:14","12:14"]],
    ["clocks","050",["9:05 p.m.","09:05 PM","9.05 pm"],["9:05","9:05 a.m.","21:05 p.m."]],
    ["clocks","051",["12:36 am"],["12:36 pm","00:36 am"]],
    ["elapsed","058",["01:31","0131"],["25:31","1:31 p.m."]],
    ["timetables","070",["02:40","0240"],["26:40","02:04"]],
    ["units","041",["2.75"],["2.45","11/4"]],
  ] as const) {
    const question = packageQuestions(topic(lesson).key,current.version)!.find(item=>item.id===id(number))!;
    for (const answer of valid) assert.equal(gradeSquare(question,{answer}).correct,true,number+"/"+answer);
    for (const answer of invalid) assert.equal(gradeSquare(question,{answer}).correct,false,number+"/"+answer);
  }
});

test("paper variants preserve full tests and keep clocks and timetables visible during an attempt", () => {
  const visible = new Map(current.questions.map(q=>[q.id,q.id]));
  for (const paper of [1,2,3,4]) {
    const chapter = squarePublicLesson(topic("timetables"),visible,{paper});
    const sections = chapter.study!.sections.filter(s=>s.id.startsWith("0580-time-test-"));
    assert.equal(sections.length,1);
    const section = sections[0];
    assert.deepEqual(section.paperNumbers,paper<=2 ? [1,2] : [3,4]);
    assert.equal(section.minutes,40);
    const block = section.blocks.find(b=>b.kind==="paperTest")!;
    assert.equal(block.questions.length,10);
    assert.equal(block.questions.reduce((marks,q)=>marks+q.marks,0),30);
    assert.ok(block.gated && block.questions.every(q=>!q.solution));
    assert.ok(block.questions.some(q=>q.question.includes("/assets/study/0580/time/clock-")));
    assert.ok(block.questions.some(q=>q.question.includes("<table>")));
  }
  const labs = new Set<string>();
  let addedExamples = 0;
  for (const lesson of current.lessons) {
    const layout = studyLayout(lesson.id,current.version)!;
    const earlier = studyLayout(lesson.id,previous.version)!.examples;
    assert.deepEqual(layout.examples.slice(0,earlier.length),earlier);
    addedExamples += layout.examples.length-earlier.length;
    for (const section of layout.study.sections) {
      for (const block of section.blocks) if (block.kind==="timeLab") labs.add(block.lab);
    }
    assert.ok(!JSON.stringify(layout).includes("katex-error"));
    assert.ok(!JSON.stringify(studyRevision(lesson.id,current.version)).includes("katex-error"));
  }
  assert.equal(addedExamples,16);
  assert.equal(labs.size,6);
});

test("models distinguish exact midnight, feasible transfers, local dates and elapsed flight time", () => {
  assert.equal(timePrediction("twelve",{h:12,m:15,pm:"a.m."}).answer,"00:15");
  assert.equal(timePrediction("twelve",{h:12,m:15,pm:"p.m."}).answer,"12:15");
  assert.equal(timePrediction("timeline",{start:1430,duration:10}).answer,"00:00");
  assert.equal(timePrediction("timetable",{arrival:25,transfer:15}).answer,"08:40");
  assert.equal(timePrediction("timetable",{arrival:25,transfer:20}).answer,"09:00");
  const west = timePrediction("zones",{start:60,a:8,b:-8,dur:120});
  assert.equal(west.answer,"Sunday 11:00");
  assert.ok(checkTimePrediction(west,"sunday, 1100"));
  assert.ok(!checkTimePrediction(west,"Monday 11:00"));
  assert.ok(!checkTimePrediction(west,"11:00"));
  assert.equal(timePrediction("zones",{start:1290,a:-2,b:4,dur:180}).answer,"Tuesday 06:30");
});
