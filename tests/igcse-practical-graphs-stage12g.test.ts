import assert from "node:assert/strict";
import { test } from "node:test";
import { studyLayout, studyPaperSolutions } from "../src/lib/authored-study";
import { classroomLessonSlides } from "../src/lib/classroom-presentation";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { contentPackage, packageQuestions, packageTopic } from "../src/lib/content-package-content";
import { packageTask } from "../src/lib/content-packages";
import { checkExact } from "../src/lib/exact-answer";
import { practicalGraphsControls, practicalGraphsModel, type PracticalGraphsLab } from "../src/lib/igcse-practical-graphs-model";
import { gradeSquare, squareHelp, squareMarkingRows, squarePublicLesson, squarePublicQuestion } from "../src/lib/square-content";
import { paperPracticePath } from "../src/lib/square-model";

const before=contentPackage("0580-algebra-practical-graphs","1.0.0");
const current=contentPackage(before.key,"1.1.0");
const topic=(key:string)=>packageTopic("igcse-0580-practical-graphs-"+key,current.version)!;
const id=(number:string)=>"M4U-0580-PKG27-"+number;
const question=(key:string,number:string)=>packageQuestions(topic(key).key,current.version)!.find(q=>q.id===id(number))!;

test("five stable lessons keep the legacy bank and validate 120 additions with their original rubrics and SVGs",async()=>{
  assert.deepEqual(current.lessons,before.lessons);
  assert.deepEqual(current.questions.slice(0,150),before.questions);
  const added=current.questions.slice(150), assets=await readPackageAssets(current);
  assert.equal(added.length,120);
  assert.equal(added.filter(q=>q.fields.length).length,84);
  assert.equal(added.filter(q=>q.fields[0]?.graph_estimate).length,4);
  assert.equal(added.filter(q=>!q.fields.length).length,36);
  assert.equal(assets.filter(({asset})=>asset.role==="STATEMENT").length,120);
  assert.equal(assets.filter(({asset})=>asset.role==="SOLUTION").length,20);
  for(const q of added){
    const item=question(q.lesson,q.id.slice(-7));
    const visible=squarePublicQuestion(topic(q.lesson),q.id)!;
    assert.match(visible.prompt,/\/api\/files\/pkg_0580_.*alt=".+?axis:/i,q.id);
    assert.ok(!JSON.stringify([visible,squareHelp(item,"solution"),squareMarkingRows(item)]).includes("katex-error"),q.id);
    assert.equal(q.parts.flatMap(p=>p.marking_criteria).reduce((sum,c)=>sum+c.marks,0),q.marks);
    const part=packageTask(current,q).parts[0];
    if(q.fields.length){
      assert.ok(gradeSquare(item,{answer:String(q.fields[0].expected)}).correct,q.id);
      assert.equal(part.maxPoints,1);
    } else {
      assert.equal(part.kind,"MANUAL");
      assert.equal(part.maxPoints,q.marks);
    }
  }
});

test("only graphical tangent readings use their authored tolerance in practice and assigned work",()=>{
  const estimate=question("tangents","05-Q001");
  assert.equal(estimate.fields[0].absolute_tolerance,1.8);
  const assigned=current.questions.find(q=>q.id===estimate.id)!;
  const checker=JSON.parse(packageTask(current,assigned).parts[0].acceptedAnswers![0]);
  for(const value of ["12","69/5","10.2"]){
    assert.ok(gradeSquare(estimate,{answer:value}).correct,value);
    assert.ok(checkExact(checker.field,value),value);
  }
  for(const value of ["13.81","10.19","-12","12 km/h"])assert.equal(gradeSquare(estimate,{answer:value}).correct,false,value);
  assert.throws(()=>checkExact({...checker.field,graph_estimate:undefined},"12"));
  const exact=question("speed","04-Q001");
  assert.ok(gradeSquare(exact,{answer:"8/6"}).correct);
  assert.equal(gradeSquare(exact,{answer:"1.3333"}).correct,false);
  const suppliedCoordinates=question("tangents","05-Q005");
  assert.equal(gradeSquare(suppliedCoordinates,{answer:"18.1"}).correct,false);
});

test("Core and Extended papers retain both nine-question tests and their solution access",()=>{
  const visible=new Map(current.questions.map(q=>[q.id,q.id]));
  assert.equal(paperPracticePath(topic("tangents"),1),topic("distance").path);
  assert.equal(paperPracticePath(topic("speed"),2),topic("speed").path);
  const t=topic("conversion");
  for(const paper of [1,2,3,4]){
    const book=squarePublicLesson(t,visible,{paper}).study!.sections;
    const tests=book.filter(s=>s.id.includes("-test-"));
    assert.equal(tests.length,paper===4?2:1);
    const mixed=book.find(s=>s.id.endsWith("-mixed"))!.blocks.find(b=>b.kind==="paperTest")!;
    assert.equal(mixed.questions.length,[13,22,15,25][paper-1]);
    for(const section of tests){
      const block=section.blocks.find(b=>b.kind==="paperTest")!;
      assert.equal(block.questions.length,9);
      assert.equal(block.questions.reduce((total,q)=>total+q.marks,0),section.id.endsWith("-A")?20:23);
      assert.ok(block.gated&&block.questions.every(q=>q.question.includes("<img")&&!q.solution&&!q.marking&&!q.solutionGraphic));
      const release=studyPaperSolutions(t.lessonId,block.id,current.version)!;
      assert.equal(Object.keys(release).length,9);
      assert.equal(Object.values(release).filter(r=>r.solutionGraphic).length,section.id.endsWith("-A")?1:2);
    }
  }
});

test("Classroom models preserve direction, stops, plan intersections, area and the secant limit",()=>{
  let count=0;
  for(const lesson of current.lessons){
    const t=topic(lesson.key), layout=studyLayout(lesson.id,current.version)!;
    assert.equal(layout.examples.length,studyLayout(lesson.id,before.version)!.examples.length+2);
    for(const slide of classroomLessonSlides(t.summary,layout,undefined,t.path+"#practice")){
      if(slide.kind!=="explorer"||slide.block.kind!=="practicalGraphsLab")continue;
      const lab=slide.block.lab;
      const state=Object.fromEntries(practicalGraphsControls[lab].map(c=>[c.key,c.value]));
      assert.ok(practicalGraphsModel(lab,state).series[0].length>=2);
      count++;
    }
  }
  assert.equal(count,5);
  const run=(lab:PracticalGraphsLab,state:Record<string,number>)=>practicalGraphsModel(lab,state);
  assert.deepEqual(run("conversion",{k:5,x:4,direction:1}).guide,[[0,20],[4,20],[4,0]]);
  assert.match(run("journey",{d:12,t:30,s:0,r:30}).result,/average speed 24 km\/h/);
  assert.match(run("rates",{a:8,b:2,c:2,d:2}).result,/do not meet/);
  assert.match(run("rates",{a:8,b:2,c:8,d:2}).result,/coincide/);
  assert.deepEqual(run("rates",{a:0,b:1,c:15,d:2}).points,[]);
  assert.deepEqual(run("rates",{a:8,b:2,c:2,d:4}).points,[[3,14]]);
  assert.equal(run("speed",{v:12,a:6,b:0,c:4,fill:0}).result,"Distance = 60 m");
  assert.equal(run("speed",{v:12,a:6,b:0,c:4,fill:0}).area,undefined);
  assert.equal(run("tangent",{a:2,t:3,h:0.2}).result,"Tangent gradient ≈ 12 m/s · secant gradient ≈ 12.4 m/s");
});
