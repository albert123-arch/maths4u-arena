import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import baseline from "../content/original/9231-fp1/matrices1-v1.json";
import edition from "../content/original/9231-fp1/matrices1-learning-v1.json";
import study from "../content/original/9231-fp1/matrices1-study-v1.json";
import report from "../content/original/9231-fp1/matrices1-learning-v1-verification.json";
import {contentPackage,packageTopic,questionPackageVersion} from "../src/lib/content-package-content";
import {gradeStudyCheck,studyLayout,studyRevision,studyCheckSolution} from "../src/lib/authored-study";
import {checkExact,type ExactField} from "../src/lib/exact-answer";
import {gradeSquare,squarePublicLesson} from "../src/lib/square-content";
import {renderContent} from "../src/lib/content";
const p=contentPackage("9231-fp1-matrices1", "1.1.0");
type SourceCheck={kind:"check";id:string;prompt:string;fields:ExactField[]};
function forms(raw:unknown):SourceCheck[]{const l=raw as {sections:{blocks:{kind:string}[]}[];extraPractice:SourceCheck[]};return [...l.sections.flatMap(s=>s.blocks.filter(b=>b.kind==="check").map(b=>b as SourceCheck)),...l.extraPractice];}
const answer=(f:ExactField)=>Array.isArray(f.expected)?f.expected.join(";"):f.expected;
test("matrices edition retains all authored exams, old lesson IDs, old descriptors and protected version identities",()=>{
 assert.deepEqual(contentPackage(p.key,"1.0.1"),baseline);assert.equal(p.version,edition.version);assert.equal(p.lessons.length,10);
 assert.equal(p.questions.length,120);assert.equal(edition.retiredQuestions.length,40);assert.equal(edition.questions.length,60);
 assert.deepEqual(p.questions.filter(q=>q.collection==="exam"),baseline.questions.filter(q=>q.collection==="exam"));
 for(const l of baseline.lessons){assert(p.lessons.some(v=>v.id===l.id&&v.key===l.key));assert(studyLayout(l.id,"1.0.1"));}
 for(const q of baseline.questions.filter(q=>q.collection==="exam"))assert.equal(questionPackageVersion(p,q.id),"1.0.1");
 assert.equal(createHash("sha256").update(readFileSync("content/original/9231-fp1/matrices1-source-v1.md")).digest("hex"),edition.sourceMarkdownSha256);
});
test("all 96 source checks accept complete results and reject incorrect or missing fields; full help renders without formula errors",()=>{
 let count=0,examples=0;
 for(const [id,l]of Object.entries(study)){
  assert(l.description.length<=160,id);examples+=l.examples.length;assert.equal(studyLayout(id)!.examples.length,l.examples.length);
  const publicJson=JSON.stringify(squarePublicLesson(packageTopic(id)!));assert(!publicJson.includes('"expected"'));assert(!publicJson.includes("katex-error"));
  for(const form of forms(l)){
   count++;const answers=Object.fromEntries(form.fields.map((f:ExactField)=>[f.key,answer(f)]));
   assert.equal(gradeStudyCheck(id,form.id,answers)?.status,"correct",form.id+JSON.stringify(answers));
   for(const f of form.fields){
    const wrong=f.type==="choice"?Object.keys(f.options??{}).find(k=>k!==f.expected):"999";assert(wrong!==undefined);
    assert.notEqual(gradeStudyCheck(id,form.id,{...answers,[f.key]:wrong})?.status,"correct",form.id+"/"+f.key);
    const missing={...answers};delete missing[f.key];assert.equal(gradeStudyCheck(id,form.id,missing)?.status,"format");
   }
   const help=studyCheckSolution(id,form.id,edition.version);assert(help&&!help.includes("katex-error"),form.id);
   assert.equal(studyCheckSolution(id,form.id,"1.0.1"),undefined);
  }
  for(const e of l.examples)for(const raw of[e.question,...e.solution])assert(!renderContent(raw).includes("katex-error"),id+e.title);
  for(const raw of Object.values(studyRevision(id)!))assert(!raw.includes("katex-error"),id+" revision");
 }
 assert.equal(count,96);assert.equal(examples,31);assert.equal(report.coverage.length,86);assert.equal(report.independentPractice,66);
});
test("60 fresh practice tasks are correct, paired for review and accompanied by complete steps",()=>{
 for(const l of p.lessons){
  const qs=edition.questions.filter(q=>q.lesson===l.key);assert.equal(qs.length,6);
  for(const q of qs){
   const answers=Object.fromEntries(q.fields.map(f=>[f.key,answer(f)]));assert(gradeSquare(q,answers).correct,q.id);
   for(const raw of[q.prompt_html,q.answer_html,q.solution_html,q.hint_html])assert(!renderContent(raw).includes("katex-error"),q.id);
   const peer=qs.find(v=>v.id!==q.id&&v.family_uid===q.family_uid)!;assert(peer);assert.notEqual(peer.prompt_html,q.prompt_html);assert.notDeepEqual(peer.fields,q.fields);
   assert(q.solution_html.length>180);
  }
 }
});
test("matrix shape reaches the client without expected values or server-only null-product rules",()=>{
 const p=squarePublicLesson(packageTopic("fp1_matrices_inverses")!);
 assert(p.study);assert(JSON.stringify(p).includes('"rows":3'));assert(!JSON.stringify(p).includes('"expected"'));
 assert(!JSON.stringify(squarePublicLesson(packageTopic("fp1_matrices_operations")!)).includes('"left_zero"'));
});
test("geometric line conditions, source corrections and every recovered vector panel are independently checked",()=>{
 const line=forms(study.fp1_matrices_invariants).find(c=>c.id.endsWith("practice-6"));assert(line);
 const slopes=line.fields.find(f=>f.key==="slopes");assert(slopes);
 assert(checkExact(slopes,"1/2"));
 assert(!checkExact(slopes,"-1/2,1/2"));
 assert(report.sourceErrata.length>=4);
 for(const item of report.diagrams.illustrations)for(const f of item.files){
  const path="public"+f.src,raw=readFileSync(path,"utf8");assert.equal(createHash("sha256").update(raw).digest("hex"),f.sha256);
  assert(!/<(?:image|script|foreignObject)\\b/.test(raw));
  assert(f.plotFrame[0]>=f.viewBox[0]&&f.plotFrame[2]<=f.viewBox[0]+f.viewBox[2]);assert(f.plotFrame[3]<=f.viewBox[3]);
  assert(renderContent('<p><img src="'+f.src+'" alt="Reviewed geometry" width="500" height="300"></p>').includes(f.src));
 }
});
test("all mixed worked-example question parts are visible before revealing solution steps",()=>{
 const l=study.fp1_matrices_mixed;
 for(const e of l.examples){assert.match(e.question,/\(a\)|\(b\)|\(c\)/);assert(!e.question.includes("Solution ("));assert(e.solution.length>=3);}
});
test("revision retains both essential nonzero conditions, not a corrupted TeX command",()=>{
 assert(study.fp1_matrices_inverses.revision.body.includes("\\ne0"));
 assert(study.fp1_matrices_invariants.revision.body.includes("\\ne0"));
});
