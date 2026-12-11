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
import study from "../content/original/9231-fp2/integration-study-v1.json";
import edition from "../content/original/9231-fp2/integration-learning-v1.json";
import verification from "../content/original/9231-fp2/integration-learning-v1-verification.json";
const p=contentPackage("9231-fp2-integration", "1.1.0");
const answer=(fields:ExactField[])=>Object.fromEntries(fields.map(f=>[f.key,Array.isArray(f.expected)?f.expected.join(";"):f.expected]));

test("Integration owner edition preserves all authored tasks, assets, historical routes and identities",()=>{
 assert.equal(p.version,"1.1.0");assert.equal(p.lessons.length,12);assert.equal(edition.retiredQuestions.length,48);assert(edition.preserveRetiredProgress);
 const old=contentPackage(p.key,"1.0.1");assert.deepEqual(p.questions.filter(q=>q.collection==="exam"),old.questions.filter(q=>q.collection==="exam"));assert.deepEqual(p.assets,old.assets);assert.equal(p.questions.filter(q=>q.collection==="exam").length,109);
 assert.equal(bankRevision(p.key,p.version)?.changed.size,72);assert([...bankRevision(p.key,p.version)!.changed.keys()].every(id=>id.startsWith("M4U-9231-INT-V2-")));
 for(const l of old.lessons){assert(p.lessons.some(q=>q.id===l.id));assert(studyLayout(l.id,old.version));}
 assert.equal(verification.independentlyCheckedSourceExamples.length,43);assert.equal(verification.workedExamples,43);assert.equal(verification.yourTurn,24);assert.equal(verification.independentPractice,78);assert.equal(verification.stopAndThink,12);
 assert.equal(createHash("sha256").update(readFileSync("content/original/9231-fp2/integration-source-v1.md")).digest("hex"),edition.sourceMarkdownSha256);
});

test("every source checkpoint grades complete results, rejects missing/wrong fields and reveals its own solution",()=>{
 let checks=0;
 for(const[lid,l]of Object.entries(study)){
  const blocks=[...l.sections.flatMap(s=>s.blocks),...l.extraPractice].filter(b=>b.kind==="check");
  for(const b of blocks){if(b.kind!=="check")continue;checks++;const fields=b.fields as ExactField[],good=answer(fields),id=b.id!;
   assert.equal(gradeStudyCheck(lid,id,good,p.version)?.status,"correct",id);
   for(const f of fields){const missing={...good};delete missing[f.key];assert.equal(gradeStudyCheck(lid,id,missing,p.version)?.status,"format",id);assert.notEqual(gradeStudyCheck(lid,id,{...good,[f.key]:"999"},p.version)?.status,"correct",id);}
   const solution=studyCheckSolution(lid,id,p.version);assert(solution,id);assert(!solution.includes("katex-error"),id);
  }
  const dto=studyLayout(lid,p.version)!;assert(!JSON.stringify(dto).includes('"expected"'));assert(!JSON.stringify(dto).includes('"retry"'));assert(studyRevision(lid,p.version));
  for(const e of l.examples)assert(!renderContent(e.question+e.solution.join("")).includes("katex-error"),e.title);
 }
 assert.equal(checks,114);
});

test("72 fresh practice and review tasks have complete keys, matching help and fresh-family selection",()=>{
 const fresh=p.questions.filter(q=>q.collection!=="exam").map(q=>({...q,provenance:undefined}));assert.equal(fresh.length,72);
 for(const q of fresh){const good=answer(q.fields);assert(gradeSquare(q,good).correct,q.id);
  for(const f of q.fields){const missing={...good};delete missing[f.key];assert(!gradeSquare(q,missing).correct,q.id);assert(!gradeSquare(q,{...good,[f.key]:"999"}).correct,q.id);}
  for(const html of[q.prompt_html,squareHelp(q,"solution"),squareHelp(q,"hint")])assert(!renderContent(html).includes("katex-error"),q.id);
  if(/derive|recurrence|by parts/i.test(q.prompt_html))assert(usesWrittenPractice(q),q.id);
 }
 for(const l of p.lessons){const dto=squarePublicLesson(packageTopic(l.id)!);assert.equal(dto.questions.filter(q=>q.collection!=="exam").length,6);assert(!JSON.stringify(dto).includes('"expected"'));const first=dto.questions.find(q=>q.collection==="short")!;const snap=squareSnapshot([{eventKey:"local-check",uid:first.uid,family:first.family,correct:false,helpUsed:false,at:1000}]);assert.equal(nextSquareReview(dto.questions,snap,1000)[0].collection,"variant");}
});

test("all new geometric panels render as native SVG; formula flow and all inline quotients are live typeset text",()=>{
 const manifest=JSON.parse(readFileSync("content/original/9231-fp2/integration-owner-verification-v1.json","utf8"));assert.equal(manifest.illustrations.length,36);let total=0;
 for(const row of manifest.illustrations)for(const f of row.files){total++;const svg=readFileSync("public"+f.src,"utf8");assert(!/<(?:image|script|foreignObject)\b|href=["'](?:https?:|data:|\/\/)/i.test(svg));assert.equal(createHash("sha256").update(svg).digest("hex"),f.sha256);assert(renderContent('<img src="'+f.src+'" alt="Integration diagram">').includes("<img"),f.src);}
 assert.equal(total,45);assert.equal(manifest.illustrations.find((r:{source:string})=>r.source==="diagrams/reduction_tree.svg").presentation,"html-katex");
 const walk=(v:unknown)=>{if(typeof v==="string"){for(const m of v.matchAll(/\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g))assert(!(m[1]??m[2]).includes("/"),m[0]);}else if(Array.isArray(v))v.forEach(walk);else if(v&&typeof v==="object")Object.values(v).forEach(walk);};walk(study);walk(edition);
 for(const src of["/assets/study/9231/fp2-integration-v1/../private.svg","/assets/study/9231/fp2-integration-v1/figure.svg?token=secret","https://example.com/figure.svg"]){assert(!renderContent('<img src="'+src+'" alt="Rejected">').includes("<img"));}
});


test("professional formatting preserves the unit upper integration limit and finite powers",()=>{
 const encoded=JSON.stringify(study)+JSON.stringify(edition);
 assert(!encoded.includes("int_0^x"));
 const q=edition.questions.find(q=>q.id==="M4U-9231-INT-V2-L04-P01")!;
 assert(q.prompt_html.includes("\\int_0^1x^n"));assert(!renderContent(q.prompt_html).includes("katex-error"));
});


test("unequal 3D surface panels include every measured axis and label",()=>{
 const measured=[[34.22898,29.25429,255.88981,155.90322],[424.65298,8.64,101.23972,193.69610]];
 for(const[i,b]of measured.entries()){
  const text=readFileSync("public/assets/study/9231/fp2-integration-v1/surface_axes-panel-"+(i+1)+".svg","utf8");
  const box=text.match(/viewBox="([^"]+)"/)![1].split(/\s+/).map(Number);
  assert(box[0]<=b[0]&&box[1]<=b[1]&&box[0]+box[2]>=b[0]+b[2]&&box[1]+box[3]>=b[1]+b[3]);
 }
});


test("reader method tables retain every source fact in two mobile-sized columns",()=>{
 for(const id of["fp2_integration_hyperbolic","fp2_integration_techniques"]){
  const lesson=study[id as keyof typeof study];
  const table=lesson.sections.flatMap(s=>s.blocks).map(b=>"html"in b?b.html??"":"").find(h=>h.includes("<table>"))!;
  assert(table);assert.equal((table.split("</thead>")[0].match(/<th scope=/g)??[]).length,2);
  assert(table.includes(id.endsWith("hyperbolic")?"Method: MF19":"Root: "));
 }
});
