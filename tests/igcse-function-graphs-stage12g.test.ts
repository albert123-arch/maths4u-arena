import assert from "node:assert/strict";
import { test } from "node:test";
import { studyLayout, studyPaperSolutions } from "../src/lib/authored-study";
import { classroomLessonSlides } from "../src/lib/classroom-presentation";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { contentPackage, packageQuestions, packageTopic } from "../src/lib/content-package-content";
import { packageTask } from "../src/lib/content-packages";
import { checkExact } from "../src/lib/exact-answer";
import { functionGraphsControls, functionGraphsModel, functionGraphPaths, graphTicks, type FunctionGraphsLab } from "../src/lib/igcse-function-graphs-model";
import { gradeSquare, squareHelp, squareMarkingRows, squarePublicLesson, squarePublicQuestion } from "../src/lib/square-content";
import { paperPracticePath } from "../src/lib/square-model";

const before=contentPackage("0580-algebra-graphs-functions","1.0.0");
const current=contentPackage(before.key,"1.1.0");
const topic=(key:string)=>packageTopic("igcse-0580-graphs-functions-"+key,current.version)!;
const id=(number:string)=>"M4U-0580-PKG28-"+number;
const question=(key:string,number:string)=>packageQuestions(topic(key).key,current.version)!.find(q=>q.id===id(number))!;

test("seven lessons keep the old tasks and validate all new questions, equations and SVGs",async()=>{
  assert.deepEqual(current.lessons,before.lessons);
  assert.deepEqual(current.questions.slice(0,210),before.questions);
  const added=current.questions.slice(210), assets=await readPackageAssets(current);
  assert.equal(added.length,140);
  assert.equal(added.filter(q=>q.fields.length).length,83);
  assert.equal(added.filter(q=>!q.fields.length).length,57);
  assert.equal(assets.filter(({asset})=>asset.role==="STATEMENT").length,101);
  assert.equal(assets.filter(({asset})=>asset.role==="SOLUTION").length,56);
  for(const q of added){
    const item=question(q.lesson,q.id.slice(-7));
    const visible=squarePublicQuestion(topic(q.lesson),q.id)!;
    assert.ok(!JSON.stringify([visible,squareHelp(item,"solution"),squareMarkingRows(item)]).includes("katex-error"),q.id);
    assert.equal(q.parts.flatMap(p=>p.marking_criteria).reduce((sum,c)=>sum+c.marks,0),q.marks);
    const [part]=packageTask(current,q).parts;
    if(q.fields.length){
      const field=q.fields[0], descriptor=field.igcse_format;
      const reference=String(field.expected);
      const list=descriptor?.kind==="ordered-values" || descriptor?.kind==="graph-reading"&&descriptor.roots;
      const submitted=list?JSON.parse(reference).join(", "):reference;
      assert.ok(gradeSquare(item,{answer:submitted}).correct,q.id);
      assert.equal(part.maxPoints,1);
    } else {
      assert.equal(part.kind,"MANUAL");
      assert.equal(part.maxPoints,q.marks);
    }
  }
});

test("sloping intersections, bounded root sets and exact table entries grade in the native checker",()=>{
  const roots=question("graphical-equations","04-Q001");
  for(const input of ["2.4, -0.4","{1-sqrt(2); 1+sqrt(2)}","x=-0.4, x=2.4"]){
    assert.ok(gradeSquare(roots,{answer:input}).correct,input);
  }
  for(const input of ["2.4","2.4, 2.4","-0.4, 2.4, 0","{2.4, -0.4", "(-0.4, 0), (2.4, 0)"]){
    assert.equal(gradeSquare(roots,{answer:input}).correct,false,input);
  }
  const boundary=question("quadratic-plots","02-Q004");
  assert.ok(gradeSquare(boundary,{answer:"2.95"}).correct);
  assert.equal(gradeSquare(boundary,{answer:"3.01"}).correct,false);
  const table=question("straight-lines","01-Q001");
  assert.match(squarePublicQuestion(topic("straight-lines"),table.id)!.prompt,/<th scope="row">Output y<\/th>/);
  assert.ok(gradeSquare(table,{answer:"[-10/2,13.0]"}).correct);
  assert.equal(gradeSquare(table,{answer:"13,-5"}).correct,false);
  const amount=current.questions.find(q=>q.id===id("07-Q003"))!;
  const descriptor=JSON.parse(packageTask(current,amount).parts[0].acceptedAnswers![0]);
  assert.ok(checkExact(descriptor.field,"1650"));
  assert.equal(checkExact(descriptor.field,"1650.01"),false);
  const empty={...descriptor.field,expected:"[]",igcse_format:{...descriptor.field.igcse_format,roots:true}};
  assert.ok(checkExact(empty,"none"));
  assert.equal(checkExact(empty,"0"),false);
});

test("calculator tests keep their full papers and return completed drawings only in solutions",()=>{
  const visible=new Map(current.questions.map(q=>[q.id,q.id]));
  const t=topic("straight-lines");
  assert.equal(paperPracticePath(topic("cubic-plots"),1),topic("graphical-equations").path);
  assert.equal(paperPracticePath(topic("cubic-plots"),2),topic("cubic-plots").path);
  for(const paper of [1,2,3,4]){
    const sections=squarePublicLesson(t,visible,{paper}).study!.sections;
    const tests=sections.filter(section=>section.id.includes("-test-"));
    assert.equal(tests.length,Math.max(0,paper-2));
    for(const section of tests){
      const block=section.blocks.find(b=>b.kind==="paperTest")!;
      const testA=section.id.endsWith("-A");
      assert.equal(block.questions.length,testA?12:13);
      assert.equal(block.questions.reduce((total,q)=>total+q.marks,0),testA?29:33);
      assert.ok(block.gated&&block.questions.every(q=>!q.solution&&!q.marking&&!q.solutionGraphic));
      assert.ok(block.questions.some(q=>q.question.includes("/assets/study/0580/graphs-of-functions/edition-")));
      const release=studyPaperSolutions(t.lessonId,block.id,current.version)!;
      assert.equal(Object.keys(release).length,block.questions.length);
      assert.ok(Object.values(release).some(q=>q.solutionGraphic));
    }
  }
});

test("Classroom models preserve domain gaps, visible bounds, and threshold edge cases",()=>{
  let count=0;
  for(const lesson of current.lessons){
    const t=topic(lesson.key), layout=studyLayout(lesson.id,current.version)!;
    assert.equal(layout.examples.length,studyLayout(lesson.id,before.version)!.examples.length+3);
    for(const slide of classroomLessonSlides(t.summary,layout,undefined,t.path+"#practice")){
      if(slide.kind!=="explorer"||slide.block.kind!=="functionGraphsLab")continue;
      const lab=slide.block.lab;
      const state=Object.fromEntries(functionGraphsControls[lab].map(c=>[c.key,c.value]));
      const model=functionGraphsModel(lab,state);
      const [lo,hi,min,max]=model.window;
      assert.ok(graphTicks(lo,hi).length>1 && graphTicks(min,max).length>1);
      for(const segment of functionGraphPaths(model))assert.ok(segment.every(([x,y])=>lo<=x&&x<=hi&&min<=y&&y<=max));
      count++;
    }
  }
  assert.equal(count,7);
  const model=(lab:FunctionGraphsLab,state:Record<string,number>)=>functionGraphsModel(lab,state);
  assert.equal(functionGraphPaths(model("straight-lines",{a:3,c:-2}))[0].length,2);
  for(const [kind,atZero,branches] of [[0,0,1],[1,null,1],[2,null,2],[3,null,2]] as const){
    const m=model("fractional-power-plots",{kind,a:4,c:0});
    assert.equal(m.valueAt(0),atZero);
    assert.equal(functionGraphPaths(m).length,branches);
    if(branches===2)assert.ok(functionGraphPaths(m).every(p=>p.every(([x])=>Math.sign(x)===Math.sign(p[0][0]))));
  }
  const intersection={a:1,b:-3,m:0};
  assert.deepEqual(model("graphical-equations",{...intersection,level:-4}).intersections,[]);
  assert.deepEqual(model("graphical-equations",{...intersection,level:-3}).intersections,[1]);
  assert.deepEqual(model("graphical-equations",{...intersection,level:1}).intersections,[-1,3]);
  assert.match(model("exponential-plots",{a:4,c:1,b:2,kind:1,level:2}).readout!,/Initial value 5.*period meeting the threshold: 2/);
});
