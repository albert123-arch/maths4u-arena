import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {contentPackage,packageTopic,bankRevision}from "../src/lib/content-package-content";
import {gradeStudyCheck,studyLayout,studyCheckSolution,studyRevision}from "../src/lib/authored-study";
import {gradeSquare,squarePublicLesson,questionsForTopic,squareHelp,usesWrittenPractice}from "../src/lib/square-content";
import {type ExactField}from "../src/lib/exact-answer";
import {renderContent}from "../src/lib/content";
import study from "../content/original/9231-fp2/matrices2-study-v2.json";
import edition from "../content/original/9231-fp2/matrices2-learning-v2.json";
const p=contentPackage("9231-fp2-matrices2", "1.1.0");
test("owner Matrices 2 v2 retains every source exercise and exact authored bank object",()=>{
 assert.equal(p.version,"1.1.0");assert.equal(p.lessons.length,10);assert.equal(edition.retiredQuestions.length,56);assert(edition.preserveRetiredProgress);
 const previous=contentPackage(p.key,"1.0.2");assert.deepEqual(p.questions.filter(q=>q.collection==="exam"),previous.questions.filter(q=>q.collection==="exam"));assert.equal(p.questions.filter(q=>q.collection==="exam").length,70);assert.equal(bankRevision(p.key,p.version)?.changed.size,60);assert([...bankRevision(p.key,p.version)!.changed.keys()].every(id=>id.startsWith("M4U-9231-MAT2-V2-")));
 assert(previous.lessons.every(l=>p.lessons.some(n=>n.id===l.id)));

 const all=Object.values(study);assert.equal(all.reduce((n,l)=>n+l.examples.length,0),40);assert.equal(all.reduce((n,l)=>n+l.sections.flatMap(s=>s.blocks).filter(b=>b.kind==="check").length+l.extraPractice.length,0),107);
 for(const l of p.lessons){assert(studyLayout(l.id,"1.0.2")||!previous.lessons.some(x=>x.id===l.id));assert(studyRevision(l.id,p.version));}
});
test("all 107 manuscript checks grade full keys, reject omitted and wrong values, reveal complete solutions separately",()=>{
 for(const [lid,l]of Object.entries(study)){
  const blocks=[...l.sections.flatMap(s=>s.blocks),...l.extraPractice].filter(b=>b.kind==="check");
  for(const b of blocks){if(b.kind!=="check")continue;const fields=b.fields as ExactField[],id=b.id!;const answers=Object.fromEntries(fields.map(f=>[f.key,Array.isArray(f.expected)?f.expected.join(";"):f.expected]));
   assert.equal(gradeStudyCheck(lid,id,answers,p.version)?.status,"correct",b.id);
   for(const f of fields){const missing={...answers};delete missing[f.key];assert.equal(gradeStudyCheck(lid,id,missing,p.version)?.status,"format",b.id);assert.notEqual(gradeStudyCheck(lid,id,{...answers,[f.key]:"999"},p.version)?.status,"correct",b.id);}
   const solution=studyCheckSolution(lid,id,p.version);assert(solution,b.id);assert(!solution.includes("katex-error"),b.id);
  }
  const layout=studyLayout(lid,p.version)!;assert(!JSON.stringify(layout).includes('"expected"'));assert(!JSON.stringify(layout).includes('"retry"'));
  for(const e of l.examples){assert(!renderContent(e.question+e.solution.join("")).includes("katex-error"),lid);}
 }
});
test("new-data practice has complete answers, formula rendering and separate variants; proofs retain paper working",()=>{
 const fresh=p.questions.filter(q=>q.collection!=="exam").map(q=>({...q,provenance:undefined}));assert.equal(fresh.length,60);assert.equal(new Set(fresh.map(q=>q.id)).size,60);
 for(const q of fresh){const answers=Object.fromEntries(q.fields.map(f=>[f.key,Array.isArray(f.expected)?f.expected.join(";"):f.expected]));assert(gradeSquare(q,answers).correct,q.id);
  for(const f of q.fields){const wrong={...answers,[f.key]:"999"};assert(!gradeSquare(q,wrong).correct,q.id);}
  for(const html of [q.prompt_html,squareHelp(q,"solution"),squareHelp(q,"hint")])assert(!renderContent(html).includes("katex-error"),q.id);
  if(/prove|sketch|justify/i.test(q.prompt_html))assert(usesWrittenPractice(q),q.id);
 }
 for(const l of p.lessons){const dto=squarePublicLesson(packageTopic(l.id)!);assert.equal(dto.questions.filter(q=>q.collection!=="exam").length,6);assert(!JSON.stringify(dto).includes('"expected"'));assert(questionsForTopic(l.id,p.version).some(q=>q.collection==="short"));}
});
test("source geometry is native SVG and calculation diagrams become KaTeX or HTML",()=>{
 const manifest=JSON.parse(fs.readFileSync("content/original/9231-fp2/matrices2-owner-verification-v2.json","utf8"));assert.equal(manifest.illustrations.length,13);
 let panels=0;for(const row of manifest.illustrations)for(const f of row.files){panels++;const svg=fs.readFileSync("public"+f.src,"utf8");assert(svg.includes("<svg"));assert(!/<(?:script|image|foreignObject)\b|href=["'](?:https?:|data:|\/\/)/i.test(svg));}
 assert.equal(panels,12);assert.equal(manifest.illustrations.filter((r:{presentation:string})=>r.presentation==="html-katex").length,6);
 const html=Object.values(study).flatMap(l=>l.sections.flatMap(s=>s.blocks.map(b=>"html"in b?b.html:""))).join("");assert(html.includes("\\begin{array}"));assert(!html.includes("row_reduction.svg"));
});
test("two-dimensional eigenvectors accept signed nonzero multiples but reject zero and wrong directions",()=>{
 const l=study.fp2_matrices2_eigen as {sections:{blocks:{kind:string;id?:string;fields?:ExactField[]}[]}[]},b=l.sections.flatMap(s=>s.blocks).find(b=>b.kind==="check"&&b.id==="matrices2-v2-l04-your-turn-1")!;const fields=b.fields as ExactField[];
 const good=Object.fromEntries(fields.map(f=>[f.key,Array.isArray(f.expected)?f.expected.join(";"):f.expected]));
 assert.equal(gradeStudyCheck("fp2_matrices2_eigen",b.id!,{...good,vector1:"3;-3",vector2:"-2;-2"},"1.1.0")?.status,"correct");
 assert.notEqual(gradeStudyCheck("fp2_matrices2_eigen",b.id!,{...good,vector1:"0;0"},"1.1.0")?.status,"correct");
 assert.notEqual(gradeStudyCheck("fp2_matrices2_eigen",b.id!,{...good,vector1:"1;2"},"1.1.0")?.status,"correct");
});

test("unknown eigenvalues are not revealed in public input labels before an attempt",()=>{
 const dto=squarePublicLesson(packageTopic("fp2_matrices2_eigen")!);
 const first=dto.questions.find(q=>q.collection==="short")!;for(const f of first.fields.filter(f=>/^vector[123]$/.test(f.key))){assert(f.label.includes("your"));assert(!/for eigenvalue [-\d]/.test(f.label));}
 const layout=studyLayout("fp2_matrices2_eigen",p.version)!.study;const form=layout.sections.flatMap(s=>s.blocks).find(b=>b.kind==="check"&&b.id==="matrices2-v2-l04-your-turn-1")!;assert(form.kind==="check");for(const f of form.fields??[]){if(/^vector[123]$/.test(f.key))assert(f.label.includes("your"));}
});

test("assignment field labels for the new teaching family keep unknown eigenvalues private",async()=>{
 const {publicVersion}=await import("../src/lib/content");
 const fixture={id:"local-version",taskId:"local-task",sourceUid:"M4U-9231-MAT2-V2-L04-P01",source:null,texts:[{locale:"en",title:"Eigenpairs",statement:"<p>Find both eigenpairs.</p>",answer:"",hint:"",solution:"",markScheme:"",markSchemeText:""}],assets:[],parts:[{id:"local-part",kind:"SHORT",maxPoints:1,texts:[{locale:"en",prompt:"<p>Non-zero eigenvector for eigenvalue 5</p>",answer:"",rubric:""}],options:[],acceptedAnswers:[]}]};
 type Version=Parameters<typeof publicVersion>[0];
 const result=publicVersion(fixture as unknown as Version,"en");assert(result.parts[0].prompt.includes("preceding eigenvalue"));assert(!result.parts[0].prompt.includes("eigenvalue 5"));
 const previous=publicVersion({...fixture,sourceUid:"unrelated-existing-task"} as unknown as Version,"en");assert(previous.parts[0].prompt.includes("eigenvalue 5"));
});
