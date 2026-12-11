import assert from "node:assert/strict";
import { test } from "node:test";
import { gradeStudyCheck, studyLayout, studyRevision } from "../src/lib/authored-study";
import { classroomLessonSlides } from "../src/lib/classroom-presentation";
import { contentPackage, packageQuestions, packageTopic } from "../src/lib/content-package-content";
import { checkEquationsPrediction, equationsPrediction } from "../src/lib/igcse-equations-model";
import { gradeSquare, squareHelp, squareMarkingRows, squarePublicLesson, squarePublicQuestion } from "../src/lib/square-content";
import { paperPracticePath } from "../src/lib/square-model";

const previous=contentPackage("0580-algebra-equations","1.0.0");
const current=contentPackage(previous.key,"1.1.0");
const topic=(key:string)=>packageTopic("igcse-0580-equations-"+key,current.version)!;
const id=(number:string)=>"ig0580-new-ch23-v1-"+number;

test("the eight routes and old questions remain intact, with all new keys and written criteria usable",()=>{
  assert.deepEqual(current.lessons,previous.lessons);
  assert.deepEqual(current.questions.slice(0,240),previous.questions);
  const added=current.questions.slice(240);
  assert.equal(added.length,88);
  assert.equal(added.filter(q=>q.fields[0]?.type==="choice").length,24);
  assert.equal(added.filter(q=>q.fields.length && q.fields[0].type!=="choice").length,32);
  assert.equal(added.filter(q=>!q.fields.length).length,32);
  assert.equal(added.filter(q=>q.title==="Short answer · written review" && !q.fields.length).length,8);
  assert.ok(!added.some(q=>[id("057"),id("073")].includes(q.id)));
  let multipart=0;
  for(const item of added){
    const t=topic(item.lesson);
    const source=packageQuestions(t.key,current.version)!.find(q=>q.id===item.id)!;
    const dto=squarePublicQuestion(t,item.id)!;
    assert.ok(dto,item.id);
    assert.ok(!JSON.stringify([dto,squareHelp(source,"solution"),squareMarkingRows(source)]).includes("katex-error"),item.id);
    if(item.fields.length)assert.ok(gradeSquare(source,{answer:String(item.fields[0].expected)}).correct,item.id);
    if(item.parts.length>1){
      multipart++;
      assert.match(dto.prompt,/<ol class="parts"/);
      assert.equal(dto.partMarks?.reduce((sum,part)=>sum+part.marks,0),item.marks);
      assert.equal(item.fields.length,0);
    }
  }
  assert.equal(multipart,4);
});

test("exact practice and checkpoints check roots, restrictions, formula equivalence and paired coordinates",()=>{
  for(const [key,number,valid,invalid] of [
    ["formulae","037",["(v-u)/2","0.5v-0.5u"],["(u-v)/2","v-u/2","(v-u)/(2u)"]],
    ["linear-simultaneous","038",["(-1,3)","y=3,x=-1"],["(3,-1)","(-1,2)","(-1,3);(3,-1)"]],
    ["fractional","055",["x=3","{3}"],["3, -4","3, 5","-4","5"]],
    ["quadratic","056",["{3/4,-3}","-3 or 0.75"],["-3","3/4","-3,3/4,0"]],
    ["quadratic","072",["3","x=3"],["3,-3","9"]],
  ] as const){
    const q=packageQuestions(topic(key).key,current.version)!.find(v=>v.id===id(number))!;
    for(const answer of valid)assert.ok(gradeSquare(q,{answer}).correct,number+"/"+answer);
    for(const answer of invalid)assert.equal(gradeSquare(q,{answer}).correct,false,number+"/"+answer);
  }
  const quadratic=topic("quadratic").lessonId, surds=quadratic+"-eq-square-check";
  assert.equal(gradeStudyCheck(quadratic,surds,{answer:"3±sqrt(7)"},current.version)?.status,"correct");
  assert.equal(gradeStudyCheck(quadratic,surds,{answer:"3+sqrt(7)"},current.version)?.status,"retry");
  const fractional=topic("fractional").lessonId, domain=fractional+"-eq-denom-check";
  assert.equal(gradeStudyCheck(fractional,domain,{solutions:"4",excluded:"1"},current.version)?.status,"correct");
  assert.equal(gradeStudyCheck(fractional,domain,{solutions:"1,4",excluded:"1"},current.version)?.status,"retry");
  assert.equal(gradeStudyCheck(fractional,domain,{solutions:"4",excluded:"-1"},current.version)?.status,"retry");
  const nonlinear=topic("nonlinear").lessonId, pairs=nonlinear+"-eq-nonlinear-check";
  assert.equal(gradeStudyCheck(nonlinear,pairs,{answer:"(2,4);(-1,1)"},current.version)?.status,"correct");
  assert.equal(gradeStudyCheck(nonlinear,pairs,{answer:"(2,1);(-1,4)"},current.version)?.status,"retry");
  assert.equal(gradeStudyCheck(nonlinear,pairs,{answer:"(-1,1)"},current.version)?.status,"retry");
});

test("Core practice excludes Extended tasks and Test B while preserving the test solution gate",()=>{
  const visible=new Map(current.questions.map(q=>[q.id,q.id]));
  for(const key of ["fractional","quadratic","nonlinear","advanced-formulae"]){
    const t=topic(key);
    for(const paper of [1,3]){
      assert.notEqual(paperPracticePath(t,paper),t.path);
      assert.equal(squarePublicLesson(t,visible,{paper}).questions.length,0);
    }
  }
  const t=topic("linear-simultaneous"), model=topic("model");
  for(const paper of [1,2,3,4]){
    const isCore=paper%2===1;
    const book=squarePublicLesson(t,visible,{paper}).study!.sections;
    const tests=book.filter(s=>s.id.startsWith("0580-equations-test-"));
    assert.equal(tests.length,isCore?1:2);
    for(const section of tests){
      const block=section.blocks.find(b=>b.kind==="paperTest")!;
      assert.equal(section.minutes,40);
      assert.equal(block.questions.length,10);
      assert.equal(block.questions.reduce((sum,q)=>sum+q.marks,0),30);
      assert.ok(block.gated && block.questions.every(q=>!q.solution));
    }
    const mixed=book.find(s=>s.id.endsWith("-mixed"))!.blocks.find(b=>b.kind==="paperTest")!;
    assert.ok(mixed.questions.every(q=>q.paperNumbers?.includes(paper)));
    const diagnostic=squarePublicLesson(model,visible,{paper}).study!.sections.find(s=>s.id.endsWith("-diagnostic"))!.blocks.find(b=>b.kind==="paperTest")!;
    assert.equal(diagnostic.questions.length,isCore?6:10);
  }
});

test("Classroom includes ten models and their boundary cases remain exact",()=>{
  let models=0,examples=0;
  for(const lesson of current.lessons){
    const t=topic(lesson.key);
    const layout=studyLayout(lesson.id,current.version)!;
    const earlier=studyLayout(lesson.id,previous.version)!;
    assert.deepEqual(layout.examples.slice(0,earlier.examples.length),earlier.examples);
    examples+=layout.examples.length-earlier.examples.length;
    const slides=classroomLessonSlides(t.summary,layout,undefined,t.path+"#practice");
    for(const slide of slides)if(slide.kind==="explorer" && slide.block.kind==="equationsLab"){
      const {lab,controls}=slide.block;
      const prediction=equationsPrediction(lab,Object.fromEntries(controls.map(c=>[c.key,c.value])));
      assert.ok(checkEquationsPrediction(prediction,String(prediction.field.expected)),lab);
      assert.equal(checkEquationsPrediction(prediction,"0/0"),false,lab);
      models++;
    }
    assert.ok(!JSON.stringify(layout).includes("katex-error"),lesson.key);
    assert.ok(!JSON.stringify(studyRevision(lesson.id,current.version)).includes("katex-error"),lesson.key);
  }
  assert.equal(models,10);
  assert.equal(examples,32);
  const repeated=equationsPrediction("eq-repeat",{a:4,b:-4,c:5});
  assert.ok(checkEquationsPrediction(repeated,"0"));
  assert.deepEqual(repeated.steps.at(-1),["No unique value of x","y=5"]);
  const doubleRoot=equationsPrediction("eq-factor",{r:4,s:4});
  assert.ok(checkEquationsPrediction(doubleRoot,"4"));
  assert.equal(checkEquationsPrediction(doubleRoot,"4,-4"),false);
});
