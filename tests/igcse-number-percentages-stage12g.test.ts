import assert from "node:assert/strict";
import { test } from "node:test";
import { studyLayout, studyRevision } from "../src/lib/authored-study";
import { contentPackage, packageAncestors, packageQuestions, packageTopic } from "../src/lib/content-package-content";
import { checkPercentagesPrediction, percentagesPrediction } from "../src/lib/igcse-percentages-model";
import { gradeSquare, squarePublicLesson, squarePublicQuestion } from "../src/lib/square-content";
import { paperPracticePath } from "../src/lib/square-model";

const key = "0580-number-percentages";
const previous = contentPackage(key,"1.0.1"), current = contentPackage(key,"1.1.0");
const topic = (lesson: string) => packageTopic("igcse-0580-percentages-"+lesson,current.version)!;
const id = (number: string) => "ig0580-new-ch13-v1-"+number;

test("the additive revision preserves the five existing lessons and both historic editions", () => {
  assert.deepEqual(packageAncestors(current).map(pack=>pack.version),["1.0.1","1.0.0"]);
  assert.deepEqual(current.lessons,previous.lessons);
  assert.deepEqual(current.questions.slice(0,150),previous.questions);
  const additions = current.questions.slice(150);
  assert.deepEqual(additions.reduce((counts,q) => {
    counts[q.fields[0]?.type==="choice" ? 0 : q.fields.length ? 1 : 2]++;
    return counts;
  },[0,0,0]),[23,41,23]);
  assert.ok(["033","049","091"].every(number=>!additions.some(q=>q.id===id(number))));
  for (const item of additions) {
    const dto = squarePublicQuestion(topic(item.lesson),item.id);
    assert.ok(dto && !JSON.stringify(dto).includes("katex-error"),item.id);
    if (item.fields.length) {
      const question = packageQuestions(topic(item.lesson).key,current.version)!.find(q=>q.id===item.id)!;
      assert.equal(gradeSquare(question,{answer:String(item.fields[0].expected)}).correct,true,item.id);
    }
  }
  const written = additions.find(item=>item.id===id("096"))!;
  assert.equal(written.fields.length,0);
  assert.deepEqual(written.parts.map(part=>[part.label,part.marking_criteria.length]),[["a",4],["b",2]]);
  assert.match(JSON.stringify(written.parts),/award accuracy for the correctly rounded follow-through result/);
});

test("bank grading checks exact percentages, signed changes and stated decimal places", () => {
  for (const [lesson,number,valid,invalid] of [
    ["amounts","035",["24","48/2"],["24%","23.9"]],
    ["change-and-points","042",["26.25","26.25%","105/4 %"],["0.2625","26.25%%","2%6.25"]],
    ["increase-decrease","059",["842.70"],["842.7","842.700","84270/100"]],
    ["reverse","065",["120","240/2"],["117.3","120%"]],
    ["successive","070",["2","2%"],["-2","70"]],
  ] as const) {
    const question = packageQuestions(topic(lesson).key,current.version)!.find(q=>q.id===id(number))!;
    for (const answer of valid) assert.equal(gradeSquare(question,{answer}).correct,true,number+"/"+answer);
    for (const answer of invalid) assert.equal(gradeSquare(question,{answer}).correct,false,number+"/"+answer);
  }
});

test("Core paper selection redirects Extended lessons and keeps both full tests calculator-only", () => {
  const visible = new Map(current.questions.map(q=>[q.id,q.id]));
  const core = topic("change-and-points"), extension = topic("successive");
  assert.equal(paperPracticePath(topic("reverse"),1),core.path);
  assert.equal(paperPracticePath(extension,3),core.path);
  assert.equal(paperPracticePath(extension,2),extension.path);
  assert.equal(squarePublicLesson(extension,visible,{paper:3}).questions.length,0);
  assert.ok(squarePublicLesson(extension,visible,{paper:2}).questions.length>0);
  for (const [number,target,name] of [[3,core,"A"],[4,extension,"B"]] as const) {
    const sheet = squarePublicLesson(target,visible,{paper:number}).study!.sections.find(s=>s.id==="0580-percentages-test-"+name)!;
    assert.deepEqual(sheet.paperNumbers,[number]);
    assert.equal(sheet.minutes,40);
    const test = sheet.blocks.find(b=>b.kind==="paperTest")!;
    assert.equal(test.questions.length,10);
    assert.equal(test.questions.reduce((sum,q)=>sum+q.marks,0),30);
    assert.ok(test.gated && test.questions.every(q=>!q.solution));
    assert.ok(!squarePublicLesson(target,visible,{paper:2}).study!.sections.some(s=>s.id===sheet.id));
  }
  const labs = new Set<string>();
  let addedExamples = 0;
  for (const lesson of current.lessons) {
    const layout = studyLayout(lesson.id,current.version)!;
    const earlier = studyLayout(lesson.id,previous.version)!.examples;
    assert.deepEqual(layout.examples.slice(0,earlier.length),earlier);
    addedExamples += layout.examples.length-earlier.length;
    for (const section of layout.study.sections) {
      for (const block of section.blocks) if (block.kind==="percentagesLab") labs.add(block.lab);
    }
    assert.ok(!JSON.stringify(layout).includes("katex-error"));
    assert.ok(!JSON.stringify(studyRevision(lesson.id,current.version)).includes("katex-error"));
  }
  assert.equal(addedExamples,20);
  assert.equal(labs.size,6);
});

test("models preserve exact fractions, equality and the requested interest precision", () => {
  const reverse = percentagesPrediction("reverse",{final:160,r:-5});
  assert.equal(reverse.answer,"3200/19");
  assert.ok(checkPercentagesPrediction(reverse,"6400/38"));
  assert.ok(!checkPercentagesPrediction(reverse,"168.42"));
  assert.equal(percentagesPrediction("reference",{a:13,b:26}).answer,"equal");
  const change = percentagesPrediction("repeated",{a:20,b:-20});
  assert.ok(checkPercentagesPrediction(change,"-4%"));
  assert.ok(!checkPercentagesPrediction(change,"0"));
  const interest = percentagesPrediction("interest",{p:1000,r:6,n:1});
  assert.ok(checkPercentagesPrediction(interest,"60.00"));
  assert.ok(!checkPercentagesPrediction(interest,"60"));
});
