import assert from "node:assert/strict";
import { test } from "node:test";
import { gradeStudyCheck, studyLayout, studyPaperSolutions, studyRevision } from "../src/lib/authored-study";
import { classroomLessonSlides } from "../src/lib/classroom-presentation";
import { contentPackage, packageQuestions, packageTopic } from "../src/lib/content-package-content";
import { packageTask } from "../src/lib/content-packages";
import { algebraProportionControls, algebraProportionModel, proportionCurve } from "../src/lib/igcse-algebra-proportion-model";
import { gradeSquare, squareHelp, squareMarkingRows, squarePublicLesson, squarePublicQuestion } from "../src/lib/square-content";
import { igcsePaperOptions, igcsePaperPracticeNumber } from "../src/lib/square-model";

const previous=contentPackage("0580-algebra-proportion","1.0.0");
const current=contentPackage(previous.key,"1.1.0");
const topic=(key:string)=>packageTopic("igcse-0580-proportion-"+key,current.version)!;
const id=(number:string)=>"M4U-0580-PKG26-"+number;

test("six stable routes retain 180 tasks and add 120 original questions with their marking criteria",()=>{
  assert.deepEqual(current.lessons,previous.lessons);
  assert.deepEqual(current.questions.slice(0,180),previous.questions);
  const added=current.questions.slice(180);
  assert.equal(added.length,120);
  assert.equal(added.filter(q=>q.fields.length).length,96);
  assert.equal(added.filter(q=>!q.fields.length).length,24);
  assert.equal(added.filter(q=>q.fields[0]?.igcse_format?.kind==="index-monomial").length,24);
  assert.equal(added.filter(q=>q.paper_numbers?.join(",")==="4").length,48);
  assert.equal(added.filter(q=>q.paper_numbers?.join(",")==="2,4").length,72);
  for(const q of added){
    const t=topic(q.lesson);
    const item=packageQuestions(t.key,current.version)!.find(v=>v.id===q.id)!;
    const visible=squarePublicQuestion(t,q.id)!;
    assert.ok(visible,q.id);
    assert.ok(!JSON.stringify([visible,squareHelp(item,"solution"),squareMarkingRows(item)]).includes("katex-error"),q.id);
    assert.equal(q.parts.flatMap(p=>p.marking_criteria).reduce((sum,c)=>sum+c.marks,0),q.marks);
    const f=q.fields[0], task=packageTask(current,q);
    if(f){
      assert.ok(gradeSquare(item,{answer:String(f.expected)}).correct,q.id);
      assert.equal(task.parts[0].maxPoints,1);
    } else {
      assert.equal(task.parts[0].kind,"MANUAL");
      assert.equal(task.parts[0].maxPoints,q.marks);
    }
  }
});

test("formula checks accept exact powers and radicals on the stated positive domain",()=>{
  for(const [key,number,valid,invalid] of [
    ["direct-linear","01-Q001",["y=11*x/2","5.5x","22x/4"],["5.499x","x=11x/2","11x/(2x)"]],
    ["inverse-powers","04-Q001",["2/(3x^3)","(2/3)*x^-3",String.raw`y=\frac{2}{3x^{3}}`],
      ["2/3x^3","(2/3)*x^-2","2/(3x^3)*(x-1)/(x-1)"]],
    ["square-root-proportion","05-Q006",["14/(3sqrt(x))","14sqrt(x)/(3x)","(14/3)*x^(-1/2)"],
      ["14/(3x)","14/(3cbrt(x))","14sqrt(x)/3"]],
    ["cube-root-proportion","06-Q001",["x^(-1/3)","1/cbrt(x)",String.raw`y=\frac{1}{\sqrt[3]{x}}`],
      ["x^(-0.3333)","1/sqrt(x)","cbrt(x)","1/cbrt(-x)"]],
    ["inverse-linear","02-Q002",["8/9","0.(8)"],["0.889","9/8"]],
  ] as const){
    const q=packageQuestions(topic(key).key,current.version)!.find(v=>v.id===id(number))!;
    for(const input of valid)assert.ok(gradeSquare(q,{answer:input}).correct,number+"/"+input);
    for(const input of invalid)assert.equal(gradeSquare(q,{answer:input}).correct,false,number+"/"+input);
  }
  const t=topic("cube-root-proportion"), checkpoint=t.lessonId+"-owner-check";
  assert.equal(gradeStudyCheck(t.lessonId,checkpoint,{answer:"0.5"},current.version)?.status,"correct");
  assert.equal(gradeStudyCheck(t.lessonId,checkpoint,{answer:"2"},current.version)?.status,"retry");
});

test("paper filters preserve the calculator distinction and the two complete 36-mark tests",()=>{
  const visible=new Map(current.questions.map(q=>[q.id,q.id]));
  for(const lesson of current.lessons){
    const t=topic(lesson.key);
    assert.deepEqual(igcsePaperOptions(t),[2,4]);
    assert.equal(igcsePaperPracticeNumber(t,1),2);
    assert.equal(igcsePaperPracticeNumber(t,3),4);
    assert.equal(squarePublicLesson(t,visible,{paper:1}).questions.length,0);
    const paper2=squarePublicLesson(t,visible,{paper:2});
    const paper4=squarePublicLesson(t,visible,{paper:4});
    assert.equal(paper4.questions.length-paper2.questions.length,8);
    assert.ok(!paper2.questions.some(q=>q.title.includes("Calculator")));
  }
  const first=topic("direct-linear");
  for(const paper of [2,4]){
    const book=squarePublicLesson(first,visible,{paper}).study!.sections;
    const tests=book.filter(s=>s.id.startsWith("0580-proportion-test-"));
    assert.equal(tests.length,paper===2?0:2);
    for(const section of tests){
      const block=section.blocks.find(b=>b.kind==="paperTest")!;
      assert.ok(block.gated && block.questions.every(q=>!q.solution && !q.marking));
      assert.equal(block.questions.length,12);
      assert.equal(block.questions.reduce((sum,q)=>sum+q.marks,0),36);
      assert.equal(Object.keys(studyPaperSolutions(first.lessonId,block.id,current.version)!).length,12);
    }
    const mixed=book.find(s=>s.id.endsWith("-mixed"))!.blocks.find(b=>b.kind==="paperTest")!;
    assert.equal(mixed.questions.length,paper===2?18:30);
  }
});

test("the six Classroom models graph the correct positive-domain functions and scaling",()=>{
  let count=0,examples=0;
  for(const lesson of current.lessons){
    const t=topic(lesson.key);
    const layout=studyLayout(lesson.id,current.version)!;
    const before=studyLayout(lesson.id,previous.version)!;
    assert.deepEqual(layout.examples.slice(0,before.examples.length),before.examples);
    examples+=layout.examples.length-before.examples.length;
    for(const slide of classroomLessonSlides(t.summary,layout,undefined,t.path+"#practice")){
      if(slide.kind!=="explorer" || slide.block.kind!=="algebraProportionLab")continue;
      const lab=slide.block.lab;
      const state=Object.fromEntries(algebraProportionControls[lab].map(c=>[c.key,c.value]));
      const model=algebraProportionModel(lab,state);
      assert.deepEqual(model.samples.map(p=>p.x),[3,6]);
      const curve=proportionCurve(model);
      assert.equal(curve[0][0]===0,model.exponent>0);
      if(model.exponent<0)assert.ok(curve[0][1]>curve.at(-1)![1]);
      else assert.ok(curve[0][1]<curve.at(-1)![1]);
      count++;
    }
    assert.ok(!JSON.stringify(layout).includes("katex-error"),lesson.key);
    assert.ok(!JSON.stringify(studyRevision(lesson.id,current.version)).includes("katex-error"),lesson.key);
  }
  assert.equal(count,6);
  assert.equal(examples,12);
  const square=algebraProportionModel("prop-sqrt",{k:4,x:4,s:4,direction:"Inverse"});
  assert.deepEqual(square.samples.map(p=>p.exact),["2","1"]);
  assert.match(square.scaleRule,/\\frac\{1\}\{2\}/);
  const cube=algebraProportionModel("prop-cbrt",{k:3,x:8,s:2,direction:"Direct"});
  assert.deepEqual(cube.samples.map(p=>p.exact),["6",String.raw`3\sqrt[3]{16}`]);
});
