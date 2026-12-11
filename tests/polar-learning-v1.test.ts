import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import baseline from "../content/original/9231-fp1/polar-v1.json";
import edition from "../content/original/9231-fp1/polar-learning-v1.json";
import study from "../content/original/9231-fp1/polar-study-v1.json";
import report from "../content/original/9231-fp1/polar-learning-v1-verification.json";
import {contentPackage,packageTopic,questionPackageVersion} from "../src/lib/content-package-content";
import {gradeStudyCheck,studyLayout,studyRevision,studyCheckSolution} from "../src/lib/authored-study";
import {checkExact,type ExactField} from "../src/lib/exact-answer";
import {gradeSquare,squarePublicLesson,squareHelp} from "../src/lib/square-content";
import {renderContent} from "../src/lib/content";
const p=contentPackage("9231-fp1-polar", "1.1.0");
type SourceCheck={kind:"check";id:string;fields:ExactField[]};
function forms(raw:unknown):SourceCheck[]{const l=raw as {sections:{blocks:{kind:string}[]}[];extraPractice:SourceCheck[]};return [...l.sections.flatMap(s=>s.blocks.filter(b=>b.kind==="check").map(b=>b as SourceCheck)),...l.extraPractice];}
const answer=(f:ExactField)=>Array.isArray(f.expected)?f.expected.join(";"):f.expected;
test("polar edition retains all authored exams, old lesson IDs, old descriptors and protected version identities",()=>{
 assert.deepEqual(contentPackage(p.key,"1.0.1"),baseline);assert.equal(p.version,edition.version);assert.equal(p.lessons.length,10);
 assert.equal(p.questions.length,123);assert.equal(edition.retiredQuestions.length,40);assert.equal(edition.questions.length,60);
 assert.deepEqual(p.questions.filter(q=>q.collection==="exam"),baseline.questions.filter(q=>q.collection==="exam"));
 for(const l of baseline.lessons){assert(p.lessons.some(v=>v.id===l.id&&v.key===l.key));assert(studyLayout(l.id,"1.0.1"));}
 for(const q of baseline.questions.filter(q=>q.collection==="exam"))assert.equal(questionPackageVersion(p,q.id),"1.0.1");
 assert.equal(createHash("sha256").update(readFileSync("content/original/9231-fp1/polar-source-v1.md")).digest("hex"),edition.sourceMarkdownSha256);
});
test("all 94 source checks accept complete results and reject incorrect or missing fields; full help renders without formula errors",()=>{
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
 assert.equal(count,94);assert.equal(examples,32);assert.equal(report.coverage.length,84);assert.equal(report.independentPractice,64);
});
test("60 fresh practice tasks are correct, paired for review and accompanied by complete steps",()=>{
 for(const l of p.lessons){
  const qs=p.questions.filter(q=>q.lesson===l.key&&q.collection!=='exam');assert.equal(qs.length,6);
  for(const q of qs){
   const answers=Object.fromEntries(q.fields.map(f=>[f.key,answer(f)]));assert(gradeSquare({...q,provenance:undefined},answers).correct,q.id);
   for(const raw of[q.prompt_html,q.answer_html,q.solution_html,q.hint_html])assert(!renderContent(raw).includes("katex-error"),q.id);
   const peer=qs.find(v=>v.id!==q.id&&v.family_uid===q.family_uid)!;assert(peer);assert.notEqual(peer.prompt_html,q.prompt_html);assert.notDeepEqual(peer.fields,q.fields);
   assert(q.solution_html.length>180);
  }
 }
});
test("all original SVG references are safe, uncut and byte verified",()=>{
 const files=new Set<string>();
 for(const item of report.diagrams.illustrations)for(const f of item.files){
  files.add(f.src);const raw=readFileSync("public"+f.src,"utf8");assert.equal(createHash("sha256").update(raw).digest("hex"),f.sha256);
  assert(!/<(?:image|script|foreignObject)\b/.test(raw));assert(f.plotFrame[0]>=f.viewBox[0]&&f.plotFrame[2]<=f.viewBox[0]+f.viewBox[2]);
  assert(renderContent('<p><img src="'+f.src+'" alt="Polar geometry" width="360" height="300"></p>').includes(f.src));
 }
 assert(files.size>=60);assert.equal(report.diagrams.sourceIllustrations,66);
});
test("mixed examples show all question parts before revealing steps, and pole/area restrictions remain",()=>{
 for(const e of study.fp1_polar_mixed.examples){assert.match(e.question,/\(a\)/);assert.match(e.question,/\(b\)/);assert.match(e.question,/\(c\)/);assert(e.solution.length>=3);}
 const petals=forms(study.fp1_polar_families).find((c)=>c.id.endsWith("practice-3"))!;
 assert(checkExact(petals.fields[0],"[-pi/6,pi/6] U {pi/2}"));
 assert(!checkExact(petals.fields[1],"2"));
 const cubic=forms(study.fp1_polar_advanced_areas).find((c)=>c.id.endsWith("your-turn-1"))!;assert(cubic.fields[0].label.includes("Cube"));
 const constrained=forms(study.fp1_polar_mixed).find((c)=>c.id.endsWith("practice-10"))!;assert(constrained.fields.some((f)=>f.key==="restriction"));
});
test("exact exponential/log constants expose entry guidance but never their units or keys",()=>{
 const publicText=JSON.stringify(squarePublicLesson(packageTopic("fp1_polar_advanced_areas")!));
 assert(publicText.includes('"constantKind":"exp"'));assert(publicText.includes('"constantKind":"log"'));assert(!publicText.includes('"expected"'));assert(!publicText.includes('"argument"'));
});

test("new exact logarithmic practice solutions use natural-log notation",()=>{
 for(const q of p.questions.filter(q=>q.fields.some(f=>f.constant?.kind==="log"))){const help=squareHelp({...q,provenance:undefined},"solution");assert(help.includes("\\ln"));assert(!help.includes("\\log"));}
});
