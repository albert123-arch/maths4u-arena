import assert from "node:assert/strict";
import { test } from "node:test";
import { studyLayout, studyRevision } from "../src/lib/authored-study";
import { contentPackage, packageQuestions, packageTopic } from "../src/lib/content-package-content";
import { checkGrowthDecayPrediction, growthDecayPrediction } from "../src/lib/igcse-growth-decay-model";
import { gradeSquare, squarePublicLesson, squarePublicQuestion } from "../src/lib/square-content";
import { igcsePaperOptions, igcsePaperPracticeNumber } from "../src/lib/square-model";

const key = "0580-number-exponential-growth-decay";
const previous = contentPackage(key,"1.0.0"), current = contentPackage(key,"1.1.0");
const topic = (lesson: string) => packageTopic("igcse-0580-exponential-growth-decay-"+lesson,current.version)!;
const id = (number: string) => "ig0580-new-ch17-v1-"+number;

test("the new bank keeps the four legacy lessons, 120 tasks and original marking", () => {
  assert.deepEqual(current.lessons,previous.lessons);
  assert.deepEqual(current.questions.slice(0,120),previous.questions);
  const additions = current.questions.slice(120);
  assert.deepEqual(additions.reduce((counts,item)=>{
    counts[item.fields[0]?.type==="choice" ? 0 : item.fields.length ? 1 : 2]++;
    return counts;
  },[0,0,0]),[24,42,24]);
  for (const item of additions) {
    assert.ok(item.paper_numbers?.every(paper=>paper===2 || paper===4),item.id);
    const lesson = topic(item.lesson);
    const dto = squarePublicQuestion(lesson,item.id);
    assert.ok(dto && !JSON.stringify(dto).includes("katex-error"),item.id);
    if (item.fields.length) {
      const imported = packageQuestions(lesson.key,current.version)!.find(q=>q.id===item.id)!;
      assert.equal(gradeSquare(imported,{answer:String(item.fields[0].expected)}).correct,true,item.id);
    }
  }
  for (const number of ["097","098","099","100"]) {
    const written = additions.find(item=>item.id===id(number))!;
    assert.equal(written.fields.length,0);
    assert.deepEqual(written.parts.map(part=>part.label),["(a)","(b)"]);
    assert.equal(written.parts.flatMap(part=>part.marking_criteria).reduce((sum,c)=>sum+c.marks,0),written.marks);
  }
});

test("short answers distinguish percentage values, complete periods and exact amounts", () => {
  for (const [lesson,number,valid,invalid] of [
    ["growth","035",["1800","3600/2"],["900","1800%"]],
    ["decay","050",["700","1400/2"],["900","7.00"]],
    ["recover-model","059",["20","20%","40/2"],["0.2","1.2","44"]],
    ["thresholds","062",["3","6/2"],["2","4"]],
  ] as const) {
    const question = packageQuestions(topic(lesson).key,current.version)!.find(item=>item.id===id(number))!;
    for (const answer of valid) assert.equal(gradeSquare(question,{answer}).correct,true,number+"/"+answer);
    for (const answer of invalid) assert.equal(gradeSquare(question,{answer}).correct,false,number+"/"+answer);
  }
});

test("Extended paper filters preserve the live lesson IDs and gate both chapter tests", () => {
  const visible = new Map(current.questions.map(q=>[q.id,q.id]));
  const labs = new Set<string>();
  let addedExamples = 0;
  for (const lesson of current.lessons) {
    const t = topic(lesson.key);
    assert.deepEqual(igcsePaperOptions(t),[2,4]);
    assert.equal(igcsePaperPracticeNumber(t,1),2);
    assert.equal(igcsePaperPracticeNumber(t,3),4);
    for (const paper of [1,3]) assert.equal(squarePublicLesson(t,visible,{paper}).questions.length,0);
    for (const [s,n] of [["growth","097"],["decay","098"]]) {
      if (s!==lesson.key) continue;
      assert.ok(!squarePublicLesson(t,visible,{paper:2}).questions.some(q=>q.uid===id(n)));
      assert.ok(squarePublicLesson(t,visible,{paper:4}).questions.some(q=>q.uid===id(n)));
    }
    const layout = studyLayout(lesson.id,current.version)!;
    const earlier = studyLayout(lesson.id,previous.version)!;
    assert.deepEqual(layout.examples.slice(0,earlier.examples.length),earlier.examples);
    addedExamples += layout.examples.length-earlier.examples.length;
    for (const section of layout.study.sections) {
      for (const block of section.blocks) if (block.kind==="growthDecayLab") labs.add(block.lab);
    }
    assert.ok(!JSON.stringify(layout).includes("katex-error"),lesson.key);
    assert.ok(!JSON.stringify(studyRevision(lesson.id,current.version)).includes("katex-error"),lesson.key);
  }
  assert.equal(addedExamples,16);
  assert.deepEqual([...labs],["multiplier","linear-exp","doubling","decay","reverse","threshold"]);
  for (const paper of [2,4]) {
    const page = squarePublicLesson(topic("thresholds"),visible,{paper});
    const sections = page.study!.sections.filter(s=>s.id.startsWith("0580-growth-decay-test-"));
    assert.equal(sections.length,1);
    assert.equal(sections[0].id,"0580-growth-decay-test-"+(paper===2 ? "A" : "B"));
    assert.equal(sections[0].minutes,40);
    const block = sections[0].blocks.find(b=>b.kind==="paperTest")!;
    assert.equal(block.questions.length,10);
    assert.equal(block.questions.reduce((sum,q)=>sum+q.marks,0),30);
    assert.ok(block.gated && block.questions.every(q=>!q.solution));
  }
});

test("models handle exact equality, period zero, repeated percentages and positional rounding", () => {
  const target = {mode:"decay",r:50,target:100};
  assert.equal(growthDecayPrediction("threshold",{...target,strict:"strict"}).answer,"1");
  assert.equal(growthDecayPrediction("threshold",{...target,strict:"inclusive"}).answer,"0");
  const exactHit = growthDecayPrediction("threshold",{mode:"decay",r:20,target:80,strict:"strict"});
  assert.equal(exactHit.answer,"2");
  assert.match(exactHit.explanation,/Period 1 gives 80 and does not qualify\. Period 2 gives 64/);
  assert.equal(growthDecayPrediction("threshold",{mode:"growth",r:20,target:120,strict:"inclusive"}).answer,"1");
  const final = growthDecayPrediction("multiplier",{P:250,p:20,n:3});
  assert.ok(checkGrowthDecayPrediction(final,"432.00"));
  assert.ok(!checkGrowthDecayPrediction(final,"432"));
  assert.equal(growthDecayPrediction("linear-exp",{P:200,r:20,n:4}).answer,"54.72");
  assert.equal(growthDecayPrediction("doubling",{P:50,period:3,n:4}).answer,"800");
  assert.equal(growthDecayPrediction("decay",{P:1200,r:25,n:4}).answer,"820.31");
  assert.equal(growthDecayPrediction("reverse",{scenario:7,r:-20,n:3}).answer,"400");
});
