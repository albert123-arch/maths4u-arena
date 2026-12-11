import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import baseline from "../content/original/9231-fp1/summation-v1.json";
import edition from "../content/original/9231-fp1/summation-learning-v2.json";
import study from "../content/original/9231-fp1/summation-study-v2.json";
import report from "../content/original/9231-fp1/summation-learning-v2-verification.json";
import {contentPackage,packageTopic,questionPackageVersion} from "../src/lib/content-package-content";
import {gradeStudyCheck,studyLayout,studyRevision,studyCheckSolution} from "../src/lib/authored-study";
import {checkExact,type ExactField} from "../src/lib/exact-answer";
import {gradeSquare,squarePublicLesson} from "../src/lib/square-content";
import {renderContent} from "../src/lib/content";
const p=contentPackage("9231-fp1-summation", "1.1.0");
type SourceCheck={kind:"check";id:string;prompt:string;fields:ExactField[]};
function forms(raw:unknown):SourceCheck[]{const l=raw as {sections:{blocks:{kind:string}[]}[];extraPractice:SourceCheck[]};return [...l.sections.flatMap(s=>s.blocks.filter(b=>b.kind==="check").map(b=>b as SourceCheck)),...l.extraPractice];}
const answer=(f:ExactField)=>Array.isArray(f.expected)?f.expected.join(";"):f.expected;
test("series edition retains all authored exams, old lesson IDs, old descriptors and protected version identities",()=>{
 assert.deepEqual(contentPackage(p.key,"1.0.0"),baseline);assert.equal(p.version,edition.version);assert.equal(p.lessons.length,7);
 assert.equal(p.questions.length,110);assert.equal(edition.retiredQuestions.length,32);assert.equal(edition.questions.length,42);
 assert.deepEqual(p.questions.filter(q=>q.collection==="exam"),baseline.questions.filter(q=>q.collection==="exam"));
 for(const l of baseline.lessons){assert(p.lessons.some(v=>v.id===l.id&&v.key===l.key));assert(studyLayout(l.id,"1.0.0"));}
 for(const q of baseline.questions.filter(q=>q.collection==="exam"))assert.equal(questionPackageVersion(p,q.id),"1.0.0");
 assert.equal(createHash("sha256").update(readFileSync("content/original/9231-fp1/summation-source-v2.md")).digest("hex"),edition.sourceMarkdownSha256);
});
test("all 71 source checks accept complete results and reject incorrect or missing fields; full help renders without formula errors",()=>{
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
   assert.equal(studyCheckSolution(id,form.id,"1.0.0"),undefined);
  }
  for(const e of l.examples)for(const raw of[e.question,...e.solution])assert(!renderContent(raw).includes("katex-error"),id+e.title);
  for(const raw of Object.values(studyRevision(id)!))assert(!raw.includes("katex-error"),id+" revision");
 }
 assert.equal(count,71);assert.equal(examples,21);assert.equal(report.coverage.length,64);assert.equal(report.independentPractice,50);
});
test("42 fresh practice tasks are correct, paired for review and accompanied by complete steps",()=>{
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
test("natural split fractions and explicit proof checkpoints work without pretending to assess a full proof",()=>{
 const id="fp1_series_differences",l=study[id];const c=forms(l).find(q=>q.id.endsWith("your-turn-2"));assert(c);
 assert.equal(gradeStudyCheck(id,c.id,{sn:"S_n = 9/2-3/(n+1)-3/(n+2)"})?.status,"correct");
 assert.match(c.prompt,/correct final value alone does not establish a proof/);
 assert(checkExact({key:"sn",label:"Partial sum S_n",type:"expression",variables:["n"],expected:"1/2-3/(2(2n+3))"},"n/(2n+3)"));
 const radical=forms(study.fp1_series_advanced_differences).find(c=>c.id.endsWith("practice-5"));assert(radical);
 assert.deepEqual(radical.fields.map(f=>f.key),["upper","lower"]);assert.match(radical.prompt,/sqrt/);
});
