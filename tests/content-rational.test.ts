import test from "node:test";
import assert from "node:assert/strict";
import { contentPackage, packageTopic } from "../src/lib/content-package-content";
import { contentPackageSchema } from "../src/lib/content-package-schema";
import { gradeSquare, squarePublicLesson, squareHelp, squareMarkingRows, questionsForTopic } from "../src/lib/square-content";
import { packageTask } from "../src/lib/content-packages";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { squareSnapshot, nextSquareReview } from "../src/lib/square-model";
import { automaticPoints } from "../src/lib/works";
// The 1.0.1 release remains immutable; current owner teaching is tested separately.
const p=contentPackage("9231-fp1-rational", "1.0.1");
test("Rational package: all 53 supplied identities, five lessons and solution-only diagrams",async()=>{
 assert.equal(p.questions.filter(q=>q.collection==="exam").length,53);
 assert.equal(p.questions.filter(q=>q.collection!=="exam").length,40);
 assert.equal(p.lessons.length,5);assert.equal(p.assets?.length,81);assert.equal(p.source.held.length,0);
 const files=await readPackageAssets(p);assert.equal(files.length,81);
 for(const asset of p.assets!){assert.equal(asset.role,"SOLUTION");assert(p.questions.some(q=>q.id===asset.question_uid));}
 const tampered=structuredClone(p);tampered.assets![0].path="../outside.png";assert(!contentPackageSchema.safeParse(tampered).success);
 const mismatch=structuredClone(p);mismatch.assets![0].question_uid="missing_question";assert(!contentPackageSchema.safeParse(mismatch).success);
});
test("Rational complete answers, fresh variants, notes and guidance have valid mathematics rendering",()=>{
 for(const lesson of p.lessons){
  const topic=packageTopic(lesson.id,p.version)!,dto=squarePublicLesson(topic);
  assert.equal(dto.examples.length,7);assert(dto.study);assert.equal(dto.questions.filter(q=>q.collection!=="exam").length,8);
  assert(dto.questions.filter(q=>q.collection==="exam").length>=6);
  const raw=JSON.stringify(dto);
  for(const hidden of ['"expected"','"ownerProvenance"','source_uid','source_title','source_exam','teacher_note','"verification"','Maths4U Original'])assert(!raw.includes(hidden),hidden);
  for(const text of [dto.notes,...dto.examples.flatMap(e=>[e.question,e.solution]),...dto.questions.map(q=>q.prompt)])assert(!text.includes("katex-error"),lesson.id);
  for(const q of questionsForTopic(lesson.id,p.version)){
   assert.equal(squareMarkingRows(q).reduce((sum,r)=>sum+r.marks,0),q.marks);
   for(const text of [squareHelp(q,"hint"),squareHelp(q,"solution"),...squareMarkingRows(q).map(r=>r.html)])assert(!text.includes("katex-error"),q.id);
   assert(!q.prompt_html.includes("/api/files/"),"Solution figure leaked into question");
   if(!q.fields.length){assert.equal(gradeSquare(q,{}).valid,false);continue;}
   const answers=Object.fromEntries(q.fields.map(f=>[f.key,Array.isArray(f.expected)?f.expected.join(";"):f.expected]));
   assert(gradeSquare(q,answers).correct,q.id+" rejects its complete key");
   for(const field of q.fields){
    const missing={...answers};delete missing[field.key];assert(!gradeSquare(q,missing).correct,q.id+" accepts a missing field");
    const bad={...answers,[field.key]:field.type==="choice"?Object.keys(field.options!).find(k=>k!==field.expected)!:"999"};
    assert(!gradeSquare(q,bad).correct,q.id+" accepts a wrong field");
   }
  }
  const first=dto.questions.find(q=>q.collection==="short")!,state=squareSnapshot([{eventKey:"review",uid:first.uid,family:first.family,correct:false,helpUsed:false,at:1000}]);
  assert.equal(nextSquareReview(dto.questions,state,1000)[0].collection,"variant");
 }
});
test("Rational images are immutable TaskVersion assets and interval boundaries matter",()=>{
 for(const q of p.questions.filter(q=>q.collection==="exam")){
  const task=packageTask(p,q),images=p.assets!.filter(a=>a.question_uid===q.id);
  assert.equal(task.assets.length,images.length);
  assert(task.assets.every(a=>a.role==="SOLUTION"));
  for(const asset of images)assert(task.texts[0].solution?.includes("/api/files/"+asset.file_id));
 }
 const q=questionsForTopic("fp1_rational_modulus",p.version).find(q=>q.id==="M4U-9231-RF-M11")!;
 assert(gradeSquare(q,{inputs:"[2,inf) U (-inf,-1)"}).correct);
 assert(!gradeSquare(q,{inputs:"(-inf,-1] U [2,inf)"}).correct);
 assert(!gradeSquare(q,{inputs:"[2,inf)"}).correct);
 const ratio=p.questions.find(q=>q.id==="M4U-9231-RF-R11")!,part=packageTask(p,ratio).parts[0];
 const frozen={...part,acceptedAnswers:part.acceptedAnswers.map(value=>({value})),numericAnswer:null,options:[]};
 assert.equal(automaticPoints(frozen as never,{value:"x+2 ; x-1"},ratio.id),1);
 assert.equal(automaticPoints(frozen as never,{value:"2x+4 ; 2x-2"},ratio.id),1);
 assert.equal(automaticPoints(frozen as never,{value:"x+2 ; x+1"},ratio.id),0);
});
