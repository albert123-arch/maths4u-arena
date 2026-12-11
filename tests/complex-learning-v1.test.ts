import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync}from"node:fs";
import {createHash}from"node:crypto";
import {contentPackage,packageTopic,bankRevision}from"../src/lib/content-package-content";
import {gradeStudyCheck,studyLayout,studyCheckSolution,studyRevision}from"../src/lib/authored-study";
import {gradeSquare,squarePublicLesson,squareHelp,usesWrittenPractice}from"../src/lib/square-content";
import {squareSnapshot,nextSquareReview}from"../src/lib/square-model";
import {renderContent}from"../src/lib/content";
import {type ExactField}from"../src/lib/exact-answer";
import study from"../content/original/9231-fp2/complex-study-v1.json";
import edition from"../content/original/9231-fp2/complex-learning-v1.json";
import report from"../content/original/9231-fp2/complex-learning-v1-verification.json";
const p=contentPackage("9231-fp2-complex", "1.1.0");
const answers=(fields:ExactField[])=>Object.fromEntries(fields.map(f=>[f.key,Array.isArray(f.expected)?f.expected.join(";"):f.expected]));
test("Complex Numbers owner edition preserves the complete authored bank and historical lesson routes",()=>{
 assert.equal(p.version,"1.1.0");assert.equal(p.lessons.length,10);assert.equal(p.questions.length,119);assert.equal(edition.retiredQuestions.length,40);assert(edition.preserveRetiredProgress);
 const old=contentPackage(p.key,"1.0.1"),exams=old.questions.filter(q=>q.collection==="exam");assert.deepEqual(p.questions.filter(q=>q.collection==="exam"),exams);assert.deepEqual(p.assets,old.assets);assert.equal(exams.length,59);assert.equal(exams.reduce((n,q)=>n+q.parts.length,0),146);assert.equal(exams.reduce((n,q)=>n+q.marks,0),551);assert.equal(p.assets?.length,9);
 for(const l of old.lessons){assert(p.lessons.some(q=>q.id===l.id&&q.key===l.key));assert(studyLayout(l.id,old.version));}
 assert.equal(bankRevision(p.key,p.version)?.changed.size,60);assert.equal(report.workedExamples,38);assert.equal(report.independentFreshChecks.length,70);assert.equal(report.independentlyCheckedSourceExamples.length,38);assert.equal(report.yourTurn,20);assert.equal(report.independentPractice,66);assert.equal(report.stopAndThink,10);
 assert.equal(createHash("sha256").update(readFileSync("content/original/9231-fp2/complex-source-v1.md")).digest("hex"),edition.sourceMarkdownSha256);
});
test("all 96 source checkpoints accept complete keys, reject missing/wrong fields and reveal the matching worked solution",()=>{
 let count=0;
 for(const[lid,l]of Object.entries(study)){
  const checks=[...l.sections.flatMap(s=>s.blocks),...l.extraPractice].filter(b=>b.kind==="check");
  for(const b of checks){if(b.kind!=="check")continue;count++;const fs=b.fields as ExactField[],good=answers(fs);
   assert.equal(gradeStudyCheck(lid,b.id!,good,p.version)?.status,"correct",b.id);
   for(const f of fs){const missing={...good};delete missing[f.key];assert.equal(gradeStudyCheck(lid,b.id!,missing,p.version)?.status,"format",b.id);assert.notEqual(gradeStudyCheck(lid,b.id!,{...good,[f.key]:"999"},p.version)?.status,"correct",b.id);}
   const solution=studyCheckSolution(lid,b.id!,p.version);assert(solution,b.id);assert(!solution.includes("katex-error"),b.id);
  }
  const dto=studyLayout(lid,p.version)!;assert(!JSON.stringify(dto).includes('"expected"'));assert(!JSON.stringify(dto).includes('"retry"'));assert(studyRevision(lid,p.version));assert.equal(l.glossary.length,5);
  for(const e of l.examples)assert(!renderContent(e.question+e.solution.join("")).includes("katex-error"),e.title);
 }
 assert.equal(count,96);
});
test("60 fresh practice and review tasks have complete grading, matching help and review-family selection",()=>{
 for(const q of p.questions.filter(q=>q.collection!=="exam")){
  const good=answers(q.fields as ExactField[]),task={...q,provenance:undefined};assert(gradeSquare(task,good).correct,q.id);
  for(const f of q.fields){const missing={...good};delete missing[f.key];assert(!gradeSquare(task,missing).correct,q.id);assert(!gradeSquare(task,{...good,[f.key]:"999"}).correct,q.id);}
  for(const h of[q.prompt_html,q.answer_html,squareHelp(task,"hint"),squareHelp(task,"solution")]){assert(!renderContent(h).includes("katex-error"),q.id);assert(!/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(h),q.id);}
  if(/de Moivre|derive/i.test(q.prompt_html))assert(usesWrittenPractice(q),q.id);
 }
 for(const l of p.lessons){const dto=squarePublicLesson(packageTopic(l.id,p.version)!);assert.equal(dto.questions.filter(q=>q.collection!=="exam").length,6);
  const first=dto.questions.find(q=>q.collection==="short")!,snapshot=squareSnapshot([{eventKey:"weak",uid:first.uid,family:first.family,correct:false,helpUsed:false,at:1000}]);assert.equal(nextSquareReview(dto.questions,snapshot,1000)[0].collection,"variant");
  const complex=dto.questions.flatMap(q=>q.fields).filter(f=>f.complex);if(l.key==="powers")assert(complex.length>0);
 }
});
test("all source geometry is local SVG; every formula and table is accessible HTML and KaTeX",()=>{
 const media=JSON.parse(readFileSync("content/original/9231-fp2/complex-owner-verification-v1.json","utf8"));assert.equal(media.illustrations.length,29);assert.equal(media.illustrations.filter((x:{presentation:string})=>x.presentation==="html-katex").length,2);
 const text=JSON.stringify(study);assert(text.includes("<table>"));assert(!text.includes("binomial4.svg"));assert(!text.includes("pairing6.svg"));assert(!text.includes("{width="));assert(!text.includes("OWNERMATH"));
 for(const row of media.illustrations)for(const f of row.files){const raw=readFileSync("public"+f.src,"utf8");assert.equal(createHash("sha256").update(raw).digest("hex"),f.sha256);assert(!/<(?:image|script|foreignObject)\b/i.test(raw));assert(renderContent('<img src="'+f.src+'" alt="Geometry">').includes(f.src));assert(text.includes(f.src),f.src);if(f.src.includes("unity_three_five")){assert(raw.includes("3rd roots of unity"));assert(!raw.includes("3th roots"));}}
 for(const[index,b]of[[12.50125,11.52,204.34134,204.17321],[259.0358,11.52,204.34134,204.17321]].entries()){
  const svg=readFileSync("public/assets/study/9231/fp2-complex-v1/unity_three_five-panel-"+(index+1)+".svg","utf8"),box=svg.match(/viewBox="([^"]+)"/)![1].split(/\s+/).map(Number);
  assert(box[0]<=b[0]&&box[1]<=b[1]&&box[0]+box[2]>=b[0]+b[2]&&box[1]+box[3]>=b[1]+b[3]);
 }
 for(const url of["/assets/study/9231/fp2-complex-v1/../secret.svg","/assets/study/9231/fp2-complex-v1/graph.svg?private=1","https://elsewhere.example/figure.svg"]){assert(!renderContent('<img src="'+url+'" alt="Invalid">').includes('<img'),url);}
});
