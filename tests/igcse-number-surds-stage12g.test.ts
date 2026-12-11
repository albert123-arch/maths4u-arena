import assert from "node:assert/strict";
import { test } from "node:test";
import { gradeStudyCheck, studyLayout, studyRevision } from "../src/lib/authored-study";
import { classroomLessonSlides } from "../src/lib/classroom-presentation";
import { contentPackage, packageQuestions, packageTopic } from "../src/lib/content-package-content";
import { checkExact, sameSimplifiedSurd } from "../src/lib/exact-answer";
import { surdsPrediction } from "../src/lib/igcse-surds-model";
import { gradeSquare, squareHelp, squareMarkingRows, squarePublicLesson, squarePublicQuestion } from "../src/lib/square-content";
import { igcsePaperOptions, igcsePaperPracticeNumber } from "../src/lib/square-model";

const key = "0580-number-surds";
const previous = contentPackage(key,"1.0.0"), current = contentPackage(key,"1.1.0");
const topic = (lesson: string) => packageTopic("igcse-0580-surds-"+lesson,current.version)!;
const id = (number: string) => "ig0580-new-ch18-v1-"+number;

test("five Surds lessons retain all 150 existing tasks and add 88 distinct tasks", () => {
  assert.deepEqual(current.lessons,previous.lessons);
  assert.deepEqual(current.questions.slice(0,150),previous.questions);
  const additions = current.questions.slice(150);
  assert.deepEqual(additions.reduce((counts,item)=>{
    counts[item.fields[0]?.type==="choice" ? 0 : item.fields.length ? 1 : 2]++;
    return counts;
  },[0,0,0]),[24,41,23]);
  assert.ok(additions.every(q=>q.id!==id("038") && q.id!==id("077")));
  for (const item of additions) {
    assert.deepEqual(item.paper_numbers,[2,4]);
    const lesson = topic(item.lesson);
    const source = packageQuestions(lesson.key,current.version)!.find(q=>q.id===item.id)!;
    const dto = squarePublicQuestion(lesson,item.id);
    assert.ok(dto);
    assert.ok(!JSON.stringify([dto,squareHelp(source,"solution"),squareMarkingRows(source)]).includes("katex-error"),item.id);
    if (item.fields.length) assert.equal(gradeSquare(source,{answer:String(item.fields[0].expected)}).correct,true,item.id);
  }
  const product = squarePublicQuestion(topic("surds-operations"),id("044"))!;
  assert.match(product.prompt,/\\times/);
  for (const number of ["097","098","099","100"]) {
    const item = additions.find(q=>q.id===id(number))!;
    assert.equal(item.fields.length,0);
    assert.deepEqual(item.parts.map(part=>part.label),["(a)","(b)"]);
    assert.equal(item.parts.flatMap(part=>part.marking_criteria).reduce((sum,c)=>sum+c.marks,0),item.marks);
  }
});

test("practice and lesson checks require exact simplified surds with rational denominators", () => {
  for (const [lesson,number,valid,invalid] of [
    ["exact-roots","035",["6sqrt(3)","6√3","12√3/2",String.raw`6\sqrt{3}`],["sqrt(108)","10.3923","6sqrt(-3)","6sqrt(6/2)"]],
    ["surds-operations","044",["12√15","sqrt(15)*12"],["6sqrt(60)","3sqrt(6)*2sqrt(10)"]],
    ["single-denominators","053",["13√3/6","(13/6)sqrt(3)",String.raw`\frac{13\sqrt{3}}{6}`],["13/(2sqrt(3))","13/(2*sqrt(3))","13sqrt(3)/0"]],
    ["conjugates","057",["(15-5√2)/7","15/7-5√2/7"],["5/(3+√2)","1.1327","(15-5√2)/(7+√2)"]],
  ] as const) {
    const t = topic(lesson);
    const question = packageQuestions(t.key,current.version)!.find(item=>item.id===id(number))!;
    for (const answer of valid) assert.equal(gradeSquare(question,{answer}).correct,true,number+"/"+answer);
    for (const answer of invalid) assert.equal(gradeSquare(question,{answer}).correct,false,number+"/"+answer);
  }
  const lessonId = topic("exact-roots").lessonId;
  assert.equal(gradeStudyCheck(lessonId,lessonId+"-extract-check",{answer:"6√3"},current.version)?.status,"correct");
  assert.equal(gradeStudyCheck(lessonId,lessonId+"-extract-check",{answer:"√108"},current.version)?.status,"retry");
  assert.equal(checkExact({key:"legacy",label:"Exact answer",type:"number",expected:"6sqrt(3)"},"sqrt(108)"),true);
  assert.ok(!sameSimplifiedSurd("sqrt(3)+pi-pi","sqrt(3)"));
  assert.ok(!sameSimplifiedSurd("sqrt(3)/(0)","sqrt(3)"));
  assert.ok(!sameSimplifiedSurd("(".repeat(201),"sqrt(3)"));
});

test("both Extended papers retain each non-calculator-ready test and the seven models", () => {
  const visible = new Map(current.questions.map(q=>[q.id,q.id]));
  const labs = new Set<string>();
  let addedExamples = 0;
  for (const lesson of current.lessons) {
    const t = topic(lesson.key);
    assert.deepEqual(igcsePaperOptions(t),[2,4]);
    assert.equal(igcsePaperPracticeNumber(t,1),2);
    assert.equal(igcsePaperPracticeNumber(t,3),4);
    for (const paper of [1,3]) assert.equal(squarePublicLesson(t,visible,{paper}).questions.length,0);
    const layout = studyLayout(lesson.id,current.version)!;
    const earlier = studyLayout(lesson.id,previous.version)!;
    const slides = classroomLessonSlides(t.summary,layout,undefined,t.path+"#practice");
    assert.ok(slides.some(slide=>slide.kind==="explorer" && slide.block.kind==="surdsLab"),lesson.key);
    assert.deepEqual(layout.examples.slice(0,earlier.examples.length),earlier.examples);
    addedExamples += layout.examples.length-earlier.examples.length;
    for (const section of layout.study.sections) {
      for (const block of section.blocks) if (block.kind==="surdsLab") labs.add(block.lab);
    }
    assert.ok(!JSON.stringify(layout).includes("katex-error"),lesson.key);
    assert.ok(!JSON.stringify(studyRevision(lesson.id,current.version)).includes("katex-error"),lesson.key);
  }
  assert.equal(addedExamples,20);
  assert.deepEqual([...labs],["extract","collect","product","grid","conjugate","rationalise","conjfrac"]);
  for (const paper of [2,4]) {
    const page = squarePublicLesson(topic("conjugates"),visible,{paper});
    const tests = page.study!.sections.filter(s=>s.id.startsWith("0580-surds-test-"));
    assert.equal(tests.length,2);
    for (const section of tests) {
      assert.equal(section.minutes,40);
      const block = section.blocks.find(b=>b.kind==="paperTest")!;
      assert.equal(block.questions.length,10);
      assert.equal(block.questions.reduce((sum,q)=>sum+q.marks,0),30);
      assert.ok(block.gated && block.questions.every(q=>!q.solution));
    }
    const mixed = page.study!.sections.find(s=>s.id==="0580-surds-mixed")!.blocks.find(b=>b.kind==="paperTest")!;
    assert.equal(mixed.questions.length,64);
  }
});

test("model boundaries include zero coefficients, equal radicands and negative conjugate products", () => {
  assert.equal(surdsPrediction("collect",{a:7,b:7,d:5,op:"-"}).answer,"0");
  assert.equal(surdsPrediction("product",{a:2,b:3,d:7,e:7}).answer,"42");
  assert.equal(surdsPrediction("grid",{a:4,b:2,c:2,d:3,sign:"-"}).answer,"2");
  assert.equal(surdsPrediction("conjugate",{a:5,b:2,d:7}).answer,"-3");
  const rationalised = surdsPrediction("conjfrac",{a:7,b:1,d:3,sign:"+"});
  assert.ok(sameSimplifiedSurd(rationalised.answer,"(7√3-7)/2"));
  assert.ok(!sameSimplifiedSurd("7/(1+√3)",rationalised.answer));
});
