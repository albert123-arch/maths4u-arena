import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {contentPackage,packageTopic,bankRevision}from "../src/lib/content-package-content";
import {gradeStudyCheck,studyLayout,studyCheckSolution,studyRevision}from "../src/lib/authored-study";
import {gradeSquare,squarePublicLesson,questionsForTopic,squareHelp,usesWrittenPractice}from "../src/lib/square-content";
import {type ExactField}from "../src/lib/exact-answer";
import {renderContent}from "../src/lib/content";
import study from "../content/original/9231-fp2/hyperbolic-study-v2.json";
import edition from "../content/original/9231-fp2/hyperbolic-learning-v2.json";
const p=contentPackage("9231-fp2-hyperbolic", "1.1.0");
test("owner Hyperbolic v2 retains every source exercise and exact authored bank object",()=>{
 assert.equal(p.version,"1.1.0");assert.equal(p.lessons.length,8);assert.equal(edition.retiredQuestions.length,48);assert(edition.preserveRetiredProgress);
 const previous=contentPackage(p.key,"1.0.1");assert.deepEqual(p.questions.filter(q=>q.collection==="exam"),previous.questions.filter(q=>q.collection==="exam"));assert.equal(p.questions.filter(q=>q.collection==="exam").length,50);assert.equal(bankRevision(p.key,p.version)?.changed.size,48);assert([...bankRevision(p.key,p.version)!.changed.keys()].every(id=>id.startsWith("M4U-9231-HYP-V2-")));
 assert(previous.lessons.every(l=>p.lessons.some(n=>n.id===l.id)));
 assert(p.lessons.at(-1)!.before.includes("first-order differential equations"));
 const all=Object.values(study);assert.equal(all.reduce((n,l)=>n+l.examples.length,0),29);assert.equal(all.reduce((n,l)=>n+l.sections.flatMap(s=>s.blocks).filter(b=>b.kind==="check").length+l.extraPractice.length,0),76);
 for(const l of p.lessons){assert(studyLayout(l.id,"1.0.1")||!previous.lessons.some(x=>x.id===l.id));assert(studyRevision(l.id,p.version));}
});
test("all 76 manuscript checks grade full keys, reject omitted and wrong values, reveal complete solutions separately",()=>{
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
 const fresh=p.questions.filter(q=>q.collection!=="exam").map(q=>({...q,provenance:undefined}));assert.equal(fresh.length,48);assert.equal(new Set(fresh.map(q=>q.id)).size,48);
 for(const q of fresh){const answers=Object.fromEntries(q.fields.map(f=>[f.key,Array.isArray(f.expected)?f.expected.join(";"):f.expected]));assert(gradeSquare(q,answers).correct,q.id);
  for(const f of q.fields){const wrong={...answers,[f.key]:"999"};assert(!gradeSquare(q,wrong).correct,q.id);}
  for(const html of [q.prompt_html,squareHelp(q,"solution"),squareHelp(q,"hint")])assert(!renderContent(html).includes("katex-error"),q.id);
  if(/prove|sketch|justify/i.test(q.prompt_html))assert(usesWrittenPractice(q),q.id);
 }
 for(const l of p.lessons){const dto=squarePublicLesson(packageTopic(l.id)!);assert.equal(dto.questions.filter(q=>q.collection!=="exam").length,6);assert(!JSON.stringify(dto).includes('"expected"'));assert(questionsForTopic(l.id,p.version).some(q=>q.collection==="short"));}
});
test("all source graphs are native safe SVG; compound panels are split without rasterisation",()=>{
 const manifest=JSON.parse(fs.readFileSync("content/original/9231-fp2/hyperbolic-owner-verification-v2.json","utf8"));assert.equal(manifest.illustrations.length,20);
 for(const row of manifest.illustrations)for(const f of row.files){const svg=fs.readFileSync("public"+f.src,"utf8");assert(svg.includes("<svg"));assert(!/<(?:script|image|foreignObject)\b|href=["'](?:https?:|data:|\/\/)/i.test(svg));}
 assert(manifest.illustrations.some((r:{files:unknown[]})=>r.files.length===3));
});
