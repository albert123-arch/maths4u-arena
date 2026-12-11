import assert from "node:assert/strict";
import { test } from "node:test";
import katex from "katex";
import { DomUtils, parseDocument } from "htmlparser2";
import papers from "../content/original/0580/transformations-vectors-stage12g-assessments.json";
import study from "../content/original/0580/transformations-vectors-stage12g-study.json";
import { studyLayout } from "../src/lib/authored-study";
import { classroomLessonSlides } from "../src/lib/classroom-presentation";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { contentPackage, contentPackageVersions, packageQuestions, packageTopic } from "../src/lib/content-package-content";
import { packageTask } from "../src/lib/content-packages";
import { checkExact } from "../src/lib/exact-answer";
import { demoTriangle, exampleOperations, transformPoint, transformationStages } from "../src/lib/igcse-transformations-model";
import { gradeSquare, squareHelp, squarePublicLesson, squarePublicQuestion } from "../src/lib/square-content";
import { paperPracticePath } from "../src/lib/square-model";
import { gradeTransformationDrawing, samePolygonBoundary, type GridPoint } from "../src/lib/transformation-drawing";
import { automaticPoints } from "../src/lib/works";

const previous=contentPackage("0580-transformations-vectors","1.0.0"), current=contentPackage(previous.key,"1.1.0");
const uid="M4U-0580-PKG36-", prefix="igcse-0580-tv-";
const topic=(key:string)=>packageTopic(prefix+key,current.version)!;
const polygonDraft=(vertices:GridPoint[],closed=true,stage?:GridPoint[])=>JSON.stringify({vertices,closed,stage});

test("every new question uses the production grader and legacy identities and assets stay intact",async()=>{
  assert.deepEqual(contentPackageVersions(current.key).map(p=>p.version),["1.1.0","1.0.0"]);
  assert.deepEqual(current.lessons,previous.lessons);
  assert.deepEqual(current.questions.slice(0,300),previous.questions);
  assert.deepEqual(current.assets?.slice(0,426),previous.assets);
  assert.equal((await readPackageAssets(current)).length,672);
  const added=current.questions.slice(300);
  assert.equal(added.length,244);
  assert.equal(added.filter(q=>q.collection==="short").length,222);
  let drawings=0;
  for(const row of added) {
    const t=topic(row.lesson), q=packageQuestions(t.key,current.version)!.find(x=>x.id===row.id)!;
    const visible=squarePublicQuestion(t,q.id)!;
    assert.doesNotMatch(JSON.stringify([visible,squareHelp(q,"solution")]),/katex-error/);
    const task=packageTask(current,row);
    assert.equal(task.parts.reduce((n,p)=>n+p.maxPoints,0),row.marks);
    const draw=q.fields[0]?.igcse_format;
    if(draw?.kind==="transformation-drawing") {
      drawings++;
      assert.deepEqual(task.parts.map(p=>p.kind),["SHORT","MANUAL"]);
      const key=JSON.parse(q.fields[0].expected as string);
      assert.deepEqual(visible.fields[0].drawing,draw.grid);
      assert.ok(!JSON.stringify(visible).includes('"final":'));
      assert.ok(!JSON.stringify(visible).includes('"expected":'));
      assert.ok(gradeSquare(q,{image:polygonDraft(key.final,true,key.stage)}).correct,q.id);
      assert.equal(gradeSquare(q,{image:polygonDraft(key.final,false,key.stage)}).correct,false);
    } else if(row.collection==="exam") {
      assert.deepEqual(task.parts.map(p=>p.kind),["MANUAL"]);
      assert.equal(gradeSquare(q,{}).correct,false);
    } else {
      const answers=Object.fromEntries(q.fields.map(f=>{
        const expected=String(f.expected), kind=f.igcse_format?.kind;
        return [f.key,kind==="transformation-pair" ? "("+JSON.parse(expected).join(",")+")" : kind==="exact-root-set"
          ? JSON.parse(expected).join(",") : kind==="transformation-turn" ? ["","90° anticlockwise","180°","90° clockwise"][Number(expected)] : expected];
      }));
      assert.ok(gradeSquare(q,answers).correct,q.id+" "+JSON.stringify(answers));
    }
  }
  assert.equal(drawings,101);
});

test("bounded drawing input preserves ordered edges, stage feedback and source assignment marking",()=>{
  const row=current.questions.find(q=>q.id===uid+"06-Q001")!, field=row.fields[0];
  assert.ok(field.igcse_format?.kind==="transformation-drawing");
  const {grid}=field.igcse_format, expected=String(field.expected), {final,stage}=JSON.parse(expected);
  const A=final as GridPoint[], q=packageQuestions(topic(row.lesson).key,current.version)!.find(q=>q.id===row.id)!;
  assert.ok(samePolygonBoundary([...A.slice(1),A[0]],A,true));
  assert.ok(samePolygonBoundary([...A].reverse(),A,true));
  assert.equal(samePolygonBoundary([A[0],A[2],A[1],A[3]],A,true),false);
  assert.equal(samePolygonBoundary([A[0],A[1],A[1],A[3]],A,true),false);
  assert.equal(samePolygonBoundary(A.slice(1),A,true),false);
  assert.equal(samePolygonBoundary([...A,A[0]],A,true),false);
  assert.equal(samePolygonBoundary(A,A,false),false);
  const offGrid:GridPoint[]=[[.2,1],...A.slice(1)];
  assert.equal(gradeTransformationDrawing(grid,expected,polygonDraft(offGrid)),undefined);
  assert.equal(gradeSquare(q,{image:polygonDraft(A,true,[...stage].reverse())}).fields.image.intermediateCorrect,true);
  assert.equal(gradeSquare(q,{image:polygonDraft(A,true,[...A])}).fields.image.intermediateCorrect,false);
  const task=packageTask(current,row);
  const part=task.parts[0], auto={...part,numericAnswer:null,options:[],acceptedAnswers:part.acceptedAnswers.map(value=>({value}))};
  assert.equal(automaticPoints(auto,{value:polygonDraft(A,true,stage)},row.id),2);
  assert.equal(automaticPoints(auto,{value:polygonDraft(A,false,stage)},row.id),1);
  assert.equal(automaticPoints(auto,{value:polygonDraft([A[0],A[2],A[1],A[3]],true,stage)},row.id),1);
  assert.equal(automaticPoints(auto,{value:polygonDraft(A.slice(1),true,stage)},row.id),0);
  const method=task.parts[1];
  assert.equal(automaticPoints({...method,numericAnswer:null,options:[],acceptedAnswers:[]},{value:"Written reasoning"},row.id),null);
});

test("equivalent descriptions and vector answers require all exact parameters",()=>{
  const standalone={key:"answer",label:"Answer",type:"number"};
  assert.ok(checkExact({...standalone,expected:"3",igcse_format:{kind:"transformation-turn"}},"270° anticlockwise"));
  assert.equal(checkExact({...standalone,expected:"3",igcse_format:{kind:"transformation-turn"}},"90°"),false);
  assert.ok(checkExact({...standalone,expected:"2",igcse_format:{kind:"transformation-turn"}},"180 clockwise"));
  assert.ok(checkExact({...standalone,expected:"x-y=0",type:"equation",variables:["x","y"]},"2y=2x"));
  assert.ok(checkExact({...standalone,expected:'["4","-3/2"]',igcse_format:{kind:"transformation-pair"}},"\\begin{pmatrix}4\\\\-3/2\\end{pmatrix}"));
  assert.ok(checkExact({...standalone,expected:"(-1/3)a+2b",igcse_format:{kind:"transformation-basis"}},"2b-a/3"));
  assert.ok(checkExact({...standalone,expected:"(-1/3)a+2b",igcse_format:{kind:"transformation-basis"}},"(2b-a/3)"));
  assert.ok(checkExact({...standalone,expected:"(-1/3)a+2b",igcse_format:{kind:"transformation-basis"}},"(-1/3, 2)"));
  assert.equal(checkExact({...standalone,expected:"(-1/3)a+2b",igcse_format:{kind:"transformation-basis"}},"-0.333a+2b"),false);
  const describe=packageQuestions(topic("rotations").key,current.version)!.find(q=>q.fields.some(f=>f.igcse_format?.kind==="transformation-turn"))!;
  assert.equal(gradeSquare(describe,{answer1:"Rotation"}).valid,false);
});

test("live transformations respect pivots, signed scale, diagonal mirrors and operation order",()=>{
  assert.deepEqual(transformPoint([2,3],{kind:"reflect",line:[-1,1,0]}),[3,2]);
  assert.deepEqual(transformPoint([2,3],{kind:"reflect",line:[1,1,1]}),[-2,-1]);
  assert.deepEqual(transformPoint([4,5],{kind:"rotate",centre:[2,3],turns:3}),[4,1]);
  assert.deepEqual(transformPoint([4,5],{kind:"enlarge",centre:[2,3],factor:-.5}),[1,2]);
  assert.deepEqual(transformationStages(exampleOperations("rotations",{turn:1,mode:1})).image[0],demoTriangle[0]);
  const forward=transformationStages(exampleOperations("combined-transformations",{u:3,v:2,mode:0}));
  const backward=transformationStages(exampleOperations("combined-transformations",{u:3,v:2,mode:1}));
  assert.notDeepEqual(forward.stages[0],backward.stages[0]);
  assert.notDeepEqual(forward.image,backward.image);
});

test("Core routes four topics, ten models enter Classroom, and both papers stay private",()=>{
  const visible=new Map(current.questions.map(q=>[q.id,q.id]));
  let labs=0;
  for(const lesson of current.lessons){
    const t=topic(lesson.key), prior=studyLayout(lesson.id,previous.version)!, latest=studyLayout(lesson.id,current.version)!;
    const core=/^(translations|reflections|rotations|positive-enlargements)$/.test(lesson.key);
    assert.equal(paperPracticePath(t,3)===t.path,core);
    assert.equal(latest.examples.length,prior.examples.length+2);
    labs+=classroomLessonSlides(t.summary,latest,undefined,t.path).filter(slide=>slide.kind==="explorer"&&slide.block.kind==="igcseTransformationsLab").length;
    for(const paper of [1,2,3,4]){
      const view=squarePublicLesson(t,visible,{paper});
      assert.equal(view.questions.filter(x=>x.uid.startsWith(uid)).length,current.questions.filter(x=>
        x.id.startsWith(uid)&&x.lesson===lesson.key&&x.paper_numbers?.includes(paper)).length);
      assert.doesNotMatch(JSON.stringify(view),/M4U-0580-PKG36-\d{2}-[AB]\d{3}/);
    }
  }
  assert.equal(labs,10);
  assert.deepEqual(papers.map(p=>[p.questions.length,p.marks,p.coreMarks]),[[16,40,18],[16,40,18]]);
});

test("worked examples, prompts and keys render the source formulae in strict KaTeX",()=>{
  let count=0;
  function check(value:unknown){
    if(typeof value==="string"){
      for(const item of DomUtils.textContent(parseDocument(value)).matchAll(/\\\(([\s\S]+?)\\\)|\\\[([\s\S]+?)\\\]/g)){
        assert.doesNotThrow(()=>katex.renderToString(item[1]??item[2],{throwOnError:true,strict:"error"}),item[0]);
        count++;
      }
    }else if(value&&typeof value==="object") for(const part of Object.values(value)) check(part);
  }
  check([study,papers,current.questions.slice(300)]);
  assert.ok(count>400);
});
