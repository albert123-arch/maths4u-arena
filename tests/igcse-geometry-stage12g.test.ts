import assert from "node:assert/strict";
import { test } from "node:test";
import papers from "../content/original/0580/geometry-stage12g-assessments.json";
import { studyCheckSolution, studyGeometryConstruction, studyLayout, studyPaperSolutions } from "../src/lib/authored-study";
import { classroomLessonSlides } from "../src/lib/classroom-presentation";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { contentPackage, contentPackageVersions, packageQuestions, packageTopic, questionPackageVersion } from "../src/lib/content-package-content";
import { packageTask } from "../src/lib/content-packages";
import { gradeSquare, squareHelp, squarePublicLesson, squarePublicQuestion } from "../src/lib/square-content";
import { paperPracticePath } from "../src/lib/square-model";

const previous=contentPackage("0580-geometry","1.0.2");
const current=contentPackage(previous.key,"1.1.0");
const id=(suffix:string)=>"M4U-0580-PKG33-"+suffix;
const topic=(key:string)=>packageTopic("igcse-0580-geometry-"+key,current.version)!;
const item=(key:string,suffix:string)=>packageQuestions(topic(key).key,current.version)!.find(q=>q.id===id(suffix))!;

test("Geometry retains both legacy versions and checks every new final field without awarding method marks",async()=>{
  assert.deepEqual(contentPackageVersions(current.key).map(p=>p.version),["1.1.0","1.0.2","1.0.1"]);
  assert.deepEqual(current.lessons,previous.lessons);
  assert.deepEqual(current.questions.slice(0,450),previous.questions);
  assert.equal(questionPackageVersion(current,"igcse-0580-geometry-polygon-angles-P5-0"),"1.0.2");
  assert.equal((await readPackageAssets(current)).length,108);
  const added=current.questions.slice(450);
  assert.equal(added.length,198);
  assert.equal(added.filter(q=>q.collection==="short").length,177);
  assert.equal(added.some(q=>q.id===id("03-Q001")),false);
  for(const row of added){
    const t=topic(row.lesson), q=packageQuestions(t.key,current.version)!.find(q=>q.id===row.id)!;
    assert.doesNotMatch(JSON.stringify([squarePublicQuestion(t,q.id),squareHelp(q,"solution")]),/katex-error/);
    const task=packageTask(current,row);
    assert.equal(task.parts.reduce((sum,p)=>sum+p.maxPoints,0),row.marks);
    if(row.collection==="exam"){
      assert.deepEqual(task.parts.map(p=>p.kind),["MANUAL"]);
      assert.equal(gradeSquare(q,{}).correct,false);
    }else{
      const answers=Object.fromEntries(row.fields.map(field=>[field.key,String(field.expected)]));
      assert.ok(gradeSquare(q,answers).correct,q.id);
      assert.match(row.solution_html,/Suggested marks for written working/);
    }
  }
});

test("Geometry fields accept equivalent fractions and terms while checking leading zeros, units and measurement tolerances",()=>{
  const bearing=item("scale-and-bearings","05-Q010");
  for(const answer1 of ["039","039°","039 °"])assert.ok(gradeSquare(bearing,{answer1}).correct);
  for(const answer1 of ["39","39°","0039","+039","039.0","039° 180°"])assert.equal(gradeSquare(bearing,{answer1}).correct,false);
  const distance=item("scale-and-bearings","05-Q001");
  assert.ok(gradeSquare(distance,{answer1:"3/2 km"}).correct);
  assert.equal(gradeSquare(distance,{answer1:"1.5 cm"}).correct,false);
  assert.equal(gradeSquare(distance,{answer1:"150%"}).correct,false);
  const angle=item("geometrical-constructions","03-Q004");
  for(const answer1 of ["36°","38","40 degrees"])assert.ok(gradeSquare(angle,{answer1}).correct);
  for(const answer1 of ["35.9","40.01","NaN","1/0","38 cm"])assert.equal(gradeSquare(angle,{answer1}).correct,false);
  const line=item("geometrical-constructions","03-Q019");
  assert.ok(gradeSquare(line,{answer1:"3.6 cm"}).correct);
  assert.equal(gradeSquare(line,{answer1:"3.61 cm"}).correct,false);
  const angleType=item("plane-figures","01-Q021");
  assert.ok(gradeSquare(angleType,{answer1:"Right triangle"}).correct);
  const reason=item("circle-angle-theorems","14-Q001");
  assert.equal(reason.fields.length,1);
  assert.match(reason.solution_html,/B1 centre–circumference reason/i);
});

test("Core practice filters both new and historical Extended items and exercises",()=>{
  const bank=new Map(current.questions.map(q=>[q.id,q.id]));
  const redirects:Record<string,string>={"similar-areas-volumes":"similar-lengths","solid-symmetry":"plane-symmetry",
    "circle-angle-theorems":"circle-core-theorems","circle-chords-tangents":"circle-core-theorems"};
  let cases=0;
  for(const lesson of current.lessons){
    const t=topic(lesson.key), prior=studyLayout(lesson.id,previous.version)!, layout=studyLayout(lesson.id,current.version)!;
    assert.deepEqual(layout.study.sections.slice(0,prior.study.sections.length).map(s=>s.id),prior.study.sections.map(s=>s.id));
    assert.equal(layout.examples.length,prior.examples.length+2);
    const slides=classroomLessonSlides(t.summary,layout,undefined,t.path);
    const slide=slides.find(s=>s.kind==="explorer"&&s.block.kind==="igcseGeometryLab");
    assert.ok(slide?.kind==="explorer"&&slide.block.kind==="igcseGeometryLab");
    for(const variant of slide.block.variants){
      assert.ok(variant.figure.src.startsWith("/assets/study/0580/geometry/edition-model-"));
      assert.ok(!("solution" in variant));
      assert.ok(studyCheckSolution(lesson.id,variant.id,current.version));
      cases++;
    }
    assert.equal(paperPracticePath(t,1),redirects[lesson.key]?topic(redirects[lesson.key]).path:t.path);
    for(const paper of [1,2,3,4]){
      const view=squarePublicLesson(t,bank,{paper});
      assert.equal(view.questions.filter(q=>q.uid.startsWith(id(""))).length,
        current.questions.filter(q=>q.id.startsWith(id(""))&&q.lesson===lesson.key&&q.paper_numbers?.includes(paper)).length);
      assert.doesNotMatch(JSON.stringify(view),/M4U-0580-PKG33-\d{2}-[AB]\d{3}/);
    }
    assert.ok(papers.every(p=>studyPaperSolutions(lesson.id,p.id,current.version)===undefined));
  }
  assert.equal(cases,138);
  for(const [key,legacy] of [["solids-circle-terms","P5-1"],["polygon-angles","E5-1"],["plane-figures","E5-2"]]){
    const t=topic(key), uid=t.lessonId+"-"+legacy;
    assert.ok(!squarePublicLesson(t,bank,{paper:1}).questions.some(q=>q.uid===uid));
    assert.ok(squarePublicLesson(t,bank,{paper:2}).questions.some(q=>q.uid===uid));
  }
  assert.doesNotMatch(JSON.stringify(squarePublicLesson(topic("plane-figures"),bank,{paper:1}).examples),/identical shape and size/);
  assert.deepEqual(papers.map(p=>[p.questions.length,p.marks,p.coreMarks]),[[15,35,25],[15,35,25]]);
});

test("printable construction sides are version-pinned and selected by their own lesson and case",()=>{
  const constructions=topic("geometrical-constructions"), first="geometry-model-geometrical-constructions-01";
  assert.deepEqual(studyGeometryConstruction(constructions.lessonId,first,current.version),[5,4,6]);
  assert.equal(studyGeometryConstruction(constructions.lessonId,first,previous.version),undefined);
  assert.equal(studyGeometryConstruction(topic("plane-figures").lessonId,first,current.version),undefined);
  assert.equal(studyGeometryConstruction(constructions.lessonId,"geometry-model-geometrical-constructions-09",current.version),undefined);
});
