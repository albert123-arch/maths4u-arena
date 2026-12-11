import assert from "node:assert/strict";
import { test } from "node:test";
import papers from "../content/original/0580/coordinate-geometry-stage12g-assessments.json";
import { studyLayout, studyPaperSolutions } from "../src/lib/authored-study";
import { classroomLessonSlides } from "../src/lib/classroom-presentation";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { contentPackage, packageQuestions, packageTopic } from "../src/lib/content-package-content";
import { packageTask } from "../src/lib/content-packages";
import { checkExact } from "../src/lib/exact-answer";
import { coordinatesModel, coordinatesControls, type CoordinatesLab } from "../src/lib/igcse-coordinates-model";
import { gradeSquare, squareHelp, squarePublicLesson, squarePublicQuestion } from "../src/lib/square-content";
import { paperPracticePath } from "../src/lib/square-model";

const before=contentPackage("0580-coordinate-geometry","1.1.0");
const current=contentPackage(before.key,"1.2.0");
const topic=(key:string)=>packageTopic("igcse-0580-coordinate-"+key,current.version)!;
const id=(suffix:string)=>"M4U-0580-PKG32-"+suffix;
const item=(key:string,suffix:string)=>packageQuestions(topic(key).key,current.version)!.find(q=>q.id===id(suffix))!;

test("Coordinate geometry retains 300 tasks and all 10 lessons and imports safe graphics and graded fields",async()=>{
  assert.deepEqual(current.lessons,before.lessons);
  assert.deepEqual(current.questions.slice(0,300),before.questions);
  assert.equal((await readPackageAssets(current)).length,118);
  const added=current.questions.slice(300);
  assert.equal(added.length,168);
  assert.equal(added.filter(q=>q.collection==="short").length,144);
  for(const row of added){
    const t=topic(row.lesson), q=packageQuestions(t.key,current.version)!.find(q=>q.id===row.id)!;
    assert.doesNotMatch(JSON.stringify([squarePublicQuestion(t,q.id),squareHelp(q,"solution")]),/katex-error/);
    const task=packageTask(current,row);
    assert.equal(task.parts.reduce((sum,p)=>sum+p.maxPoints,0),row.marks);
    if(row.collection==="exam"){
      assert.deepEqual(task.parts.map(p=>p.kind),["MANUAL"]);
      assert.equal(gradeSquare(q,{}).correct,false);
    }else{
      const answers=Object.fromEntries(row.fields.map(field=>[field.key,field.igcse_format?.kind==="exact-coordinate-pair"
        ? `(${JSON.parse(String(field.expected)).join(",")})` : String(field.expected)]));
      assert.ok(gradeSquare(q,answers).correct,q.id);
      assert.match(row.solution_html,/Suggested marks for written working/);
    }
  }
});

test("ordered points, scaled signed gradients, exact lengths and the requested equation forms grade correctly",()=>{
  const grade=(chapter:string,suffix:string,answer1:string)=>gradeSquare(item(chapter,suffix),{answer1}).correct;
  assert.ok(grade("coordinates","01-Q001","(0, 6)"));
  assert.equal(grade("coordinates","01-Q001","(6, 0)"),false);
  assert.ok(grade("grid-gradients","03-Q001","10/8"));
  assert.ok(grade("grid-gradients","03-Q003","not defined"));
  assert.equal(grade("grid-gradients","03-Q003","0"),false);
  assert.ok(grade("midpoint-length","05-Q001","sqrt(104)/2"));
  assert.equal(grade("midpoint-length","05-Q001","5.10"),false);
  assert.ok(grade("midpoint-length","05-Q002","8.06"));
  assert.equal(grade("midpoint-length","05-Q002","8.060"),false);
  assert.equal(grade("midpoint-length","05-Q002","sqrt(65)"),false);
  assert.ok(grade("general-form-lines","07-Q003","y+x=2"));
  assert.equal(grade("general-form-lines","07-Q003","2x+2y=4"),false);
  assert.equal(grade("general-form-lines","07-Q003","-x-y=-2"),false);
  assert.equal(grade("general-form-lines","07-Q003","y=2-x"),false);
  assert.ok(grade("general-form-lines","07-Q004","y=4+(3/2)x"));
  assert.equal(grade("general-form-lines","07-Q004","2y=3x+8"),false);
  assert.ok(grade("parallel","08-Q001","x=1"));
  assert.equal(grade("parallel","08-Q001","y=1"),false);
  assert.equal(grade("parallel","08-Q001","2x=2"),false);
  assert.ok(grade("perpendicular","09-Q001","y=0"));
  assert.ok(grade("perpendicular-bisectors","10-Q001","y=-8"));
});

test("Core paper routes preserve access to the correct lessons and both staff papers stay out of learner data",()=>{
  const bank=new Map(current.questions.map(q=>[q.id,q.id]));
  const expectedPairs: Record<string,string>={"coordinate-gradients":"grid-gradients","midpoint-length":"coordinates",
    "general-form-lines":"equations",perpendicular:"parallel","perpendicular-bisectors":"parallel"};
  for(const lesson of current.lessons){
    const t=topic(lesson.key), previous=studyLayout(lesson.id,before.version)!, layout=studyLayout(lesson.id,current.version)!;
    assert.deepEqual(layout.study.sections.slice(0,-1).map(s=>s.id),previous.study.sections.map(s=>s.id));
    assert.equal(layout.examples.length,previous.examples.length+2);
    assert.ok(classroomLessonSlides(t.summary,layout,undefined,t.path).some(s=>s.kind==="explorer"&&s.block.kind==="igcseCoordinatesLab"));
    assert.equal(paperPracticePath(t,1),expectedPairs[lesson.key]?topic(expectedPairs[lesson.key]).path:t.path);
    for(const paper of [1,2,3,4]){
      const visible=squarePublicLesson(t,bank,{paper});
      const items=visible.questions.filter(q=>q.uid.startsWith(id("")));
      assert.equal(items.length,current.questions.filter(q=>q.id.startsWith(id(""))&&q.lesson===lesson.key&&q.paper_numbers?.includes(paper)).length);
      assert.doesNotMatch(JSON.stringify(visible),/M4U-0580-PKG32-\d{2}-[AB]\d{3}/);
    }
    assert.ok(papers.every(p=>studyPaperSolutions(lesson.id,p.id,current.version)===undefined));
  }
  assert.deepEqual(papers.map(p=>[p.questions.length,p.marks,p.coreMarks]),[[13,33,12],[13,33,12]]);
});

test("the coordinate models handle different axis scales, coincident geometry and axis-aligned perpendiculars",()=>{
  const defaults=(lab:CoordinatesLab)=>Object.fromEntries(coordinatesControls[lab].map(c=>[c.key,c.initial]));
  const gradient=coordinatesModel("grid-gradients",defaults("grid-gradients"),true);
  assert.equal(gradient.yLimit,16);
  assert.ok(checkExact(gradient.expected,"-1/2"));
  assert.ok(checkExact(coordinatesModel("coordinate-gradients",{a:0,b:0,c:0,d:2}).expected,"undefined"));
  assert.ok(checkExact(coordinatesModel("coordinate-gradients",{a:0,b:0,c:2,d:0}).expected,"0"));
  assert.ok(checkExact(coordinatesModel("coordinate-gradients",{a:0,b:0,c:0,d:0}).expected,"no"));
  assert.match(coordinatesModel("parallel",{a:1,b:1,c:2,d:2}).reasoning,/same line/);
  assert.equal(coordinatesModel("perpendicular",{a:1,b:0,c:2,d:2}).result,"x=2");
  assert.equal(coordinatesModel("perpendicular",{a:0,b:1,c:2,d:2}).result,"y=2");
  assert.equal(coordinatesModel("perpendicular-bisectors",{a:2,b:1,c:2,d:5}).result,"y=3");
  assert.equal(coordinatesModel("perpendicular-bisectors",{a:1,b:2,c:5,d:2}).result,"x=3");
  assert.equal(coordinatesModel("general-form-lines",{a:-2,b:0}).result,"x=-3");
});
