import assert from "node:assert/strict";
import { test } from "node:test";
import sourceStudy from "../content/original/0580/sketching-curves-stage12g-study.json";
import { gradeStudyCheck, studyLayout, studyPaperSolutions } from "../src/lib/authored-study";
import { classroomLessonSlides } from "../src/lib/classroom-presentation";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { contentPackage, packageQuestions, packageTopic } from "../src/lib/content-package-content";
import { packageTask } from "../src/lib/content-packages";
import { checkExact, type ExactField } from "../src/lib/exact-answer";
import { gradeSquare, squareHelp, squareMarkingRows, squarePublicLesson, squarePublicQuestion } from "../src/lib/square-content";
import { paperPracticePath } from "../src/lib/square-model";

const before=contentPackage("0580-algebra-sketching-curves","1.0.0");
const current=contentPackage(before.key,"1.1.0");
const topic=(key:string)=>packageTopic("igcse-0580-sketch-"+key,current.version)!;
const id=(number:string)=>"M4U-0580-PKG29-"+number;
const question=(key:string,number:string)=>packageQuestions(topic(key).key,current.version)!.find(q=>q.id===id(number))!;

function exampleAnswer(field:{ expected:string|string[]; igcse_format?:{kind:string} }) {
  if(field.igcse_format?.kind==="exact-coordinate-pair")return `(${JSON.parse(String(field.expected)).join(", ")})`;
  if(field.igcse_format?.kind==="exact-root-set")return `{${JSON.parse(String(field.expected)).join(", ")}}`;
  return String(field.expected);
}

type SourceCheck = { id:string; fields:{ key:string; expected:string; igcse_format?:{kind:string} }[] };

test("six lessons preserve the legacy bank, import separate feature parts and retain sketch rubrics",async()=>{
  assert.deepEqual(current.lessons,before.lessons);
  assert.deepEqual(current.questions.slice(0,180),before.questions);
  const added=current.questions.slice(180), assets=await readPackageAssets(current);
  assert.equal(added.length,120);
  assert.equal(added.filter(q=>q.fields.length).length,44);
  assert.equal(added.filter(q=>!q.fields.length).length,76);
  assert.equal(assets.filter(({asset})=>asset.role==="STATEMENT").length,72);
  assert.equal(assets.filter(({asset})=>asset.role==="SOLUTION").length,96);
  for(const q of added){
    const item=question(q.lesson,q.id.slice(-7));
    const visible=squarePublicQuestion(topic(q.lesson),q.id)!;
    assert.ok(!JSON.stringify([visible,squareHelp(item,"solution"),squareMarkingRows(item)]).includes("katex-error"),q.id);
    assert.equal(q.parts.flatMap(p=>p.marking_criteria).reduce((sum,c)=>sum+c.marks,0),q.marks);
    const task=packageTask(current,q);
    if(q.fields.length){
      assert.equal(task.parts.length,q.fields.length);
      assert.equal(task.parts.reduce((sum,part)=>sum+part.maxPoints,0),q.marks);
      assert.ok(gradeSquare(item,Object.fromEntries(q.fields.map(f=>[f.key,exampleAnswer(f)]))).correct,q.id);
    } else {
      assert.equal(task.parts[0].kind,"MANUAL");
      assert.equal(task.parts[0].maxPoints,q.marks);
    }
  }
});

test("exact features accept equivalent radicals, preserve ordered pairs and require every distinct root",()=>{
  const roots:ExactField={key:"roots",label:"All real roots",type:"number",expected:'["-2","3"]',igcse_format:{kind:"exact-root-set"}};
  for(const input of ["{sqrt(9), -4/2}","x=-2 or x=3","3; -2"])assert.ok(checkExact(roots,input));
  for(const input of ["3", "3,-2,0", "3,sqrt(9)", "(3,0),(-2,0)"])assert.equal(checkExact(roots,input),false);
  const empty=question("parabolas","02-Q005");
  const answer=Object.fromEntries(empty.fields.map(f=>[f.key,exampleAnswer(f)]));
  assert.ok(gradeSquare(empty,{...answer,feature2:"empty"}).correct);
  assert.equal(gradeSquare(empty,{...answer,feature2:"0"}).correct,false);
  const vertex=question("turning-points","03-Q002");
  assert.ok(gradeSquare(vertex,{feature1:"(-sqrt(4), 24/2)",feature2:"option1"}).correct);
  assert.equal(gradeSquare(vertex,{feature1:"(12, -2)",feature2:"option1"}).correct,false);
  const reciprocal=question("reciprocals","05-Q002");
  const asymptotes=Object.fromEntries(reciprocal.fields.map(f=>[f.key,exampleAnswer(f)]));
  assert.ok(gradeSquare(reciprocal,{...asymptotes,feature1:"x=0",feature2:"y=3"}).correct);
  assert.equal(gradeSquare(reciprocal,{...asymptotes,feature1:"y=0"}).correct,false);
});

test("all 60 Classroom variants use server checks with public fields and hidden keys",()=>{
  const editions=Object.entries(sourceStudy);
  let variants=0, features=0;
  for(const [lessonId,authored] of editions){
    const t=packageTopic(lessonId,current.version)!;
    const layout=studyLayout(lessonId,current.version)!;
    assert.equal(layout.examples.length,studyLayout(lessonId,before.version)!.examples.length+2);
    const lab=classroomLessonSlides(t.summary,layout,undefined,t.path+"#practice").find(s=>s.kind==="explorer"&&s.block.kind==="sketchCurvesLab");
    assert.ok(lab?.kind==="explorer"&&lab.block.kind==="sketchCurvesLab");
    const privateLab=authored.sections[0].blocks.find(b=>b.kind==="sketchCurvesLab");
    assert.ok(privateLab && "variants" in privateLab && privateLab.variants);
    assert.equal(lab.block.variants.length,10);
    for(const [i,v] of lab.block.variants.entries()){
      const key:SourceCheck=privateLab.variants[i].check;
      assert.equal(v.check.id,key.id);
      assert.ok(!("solution" in v.check)&&v.check.fields.every(field=>!("expected" in field)));
      assert.ok(!JSON.stringify(v.check).includes("katex-error"));
      assert.match(v.axes,/-axes\.svg$/);
      assert.match(v.reference,/-reference\.svg$/);
      const answers=Object.fromEntries(key.fields.map(f=>[f.key,exampleAnswer(f)]));
      assert.equal(gradeStudyCheck(lessonId,key.id,answers,current.version)?.status,"correct",key.id);
      const omitted={...answers};delete omitted[key.fields[0].key];
      assert.equal(gradeStudyCheck(lessonId,key.id,omitted,current.version)?.status,"format",key.id);
      variants++;
      features+=key.fields.length;
    }
  }
  assert.equal(variants,60);
  assert.equal(features,320);
});

test("Core paper filters omit Extended sketches and chapter drawings wait for the solution response",()=>{
  const known=new Map(current.questions.map(q=>[q.id,q.id]));
  assert.equal(paperPracticePath(topic("turning-points"),1),topic("parabolas").path);
  assert.equal(paperPracticePath(topic("exponentials"),2),topic("exponentials").path);
  const t=topic("lines");
  for(const paper of [1,2,3,4]){
    const tests=squarePublicLesson(t,known,{paper}).study!.sections.filter(s=>s.id.includes("-test-"));
    assert.equal(tests.length,paper%2?1:2);
    for(const section of tests){
      const a=section.id.endsWith("-A"), block=section.blocks.find(b=>b.kind==="paperTest")!;
      assert.equal(block.questions.length,a?6:16);
      assert.equal(block.questions.reduce((sum,q)=>sum+q.marks,0),a?25:79);
      assert.ok(block.gated&&block.questions.every(q=>!q.solution&&!q.marking&&!q.solutionGraphic));
      const released=studyPaperSolutions(t.lessonId,block.id,current.version)!;
      assert.equal(Object.keys(released).length,a?6:16);
      assert.ok(Object.values(released).some(row=>row.solutionGraphic));
    }
  }
});
