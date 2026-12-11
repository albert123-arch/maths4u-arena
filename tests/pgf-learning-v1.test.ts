import test from "node:test";
import assert from "node:assert/strict";
import katex from "katex";
import {readFileSync}from"node:fs";
import {createHash}from"node:crypto";
import {contentPackage,packageTopic,bankRevision}from"../src/lib/content-package-content";
import {gradeStudyCheck,studyLayout,studyCheckSolution,studyRevision}from"../src/lib/authored-study";
import {gradeSquare,squarePublicLesson,squareHelp,squareMarkingRows}from"../src/lib/square-content";
import {squareSnapshot,nextSquareReview}from"../src/lib/square-model";
import {contentPackageSchema}from"../src/lib/content-package-schema";
import {reviseLearningChapter}from"../src/lib/content-package-revision";
import {renderContent}from"../src/lib/content";
import type {ExactField}from"../src/lib/exact-answer";
import edition from"../content/original/9231-statistics/pgf-learning-v1.json";
import studySource from"../content/original/9231-statistics/pgf-study-v1.json";
import report from"../content/original/9231-statistics/pgf-learning-v1-verification.json";
import media from"../content/original/9231-statistics/pgf-owner-verification-v1.json";
const p=contentPackage("9231-stats-pgf", "1.1.0"),old=contentPackage(p.key,"1.0.1");
type Check={kind:string;id:string;fields:ExactField[];hint:string;solution:string;prompt:string};
type Lesson={sections:{blocks:{kind:string;id?:string;html?:string}[]}[];extraPractice:Check[];examples:{question:string;solution:string[]}[];description:string;revision:{body:string}};
const study=studySource as unknown as Record<string,Lesson>;
const checks=(l:Lesson)=>[...l.sections.flatMap(s=>s.blocks),...l.extraPractice].filter(b=>b.kind==="check")as Check[];
const answers=(fs:ExactField[])=>Object.fromEntries(fs.map(f=>[f.key,Array.isArray(f.expected)?f.expected.join(";"):f.expected]));

test("PGF additive edition preserves all 90 bank records, the archive boundary and five historical routes",()=>{
 assert.equal(p.version,"1.1.0");assert.equal(p.lessons.length,8);assert.equal(p.questions.length,318);
 assert.equal(edition.questions.length,228);assert(edition.preserveAllQuestions);assert.deepEqual(edition.retiredQuestions,[]);
 for(const q of old.questions)assert.deepEqual(p.questions.find(n=>n.id===q.id),q,q.id);
 assert.deepEqual(p.assets,old.assets);assert.equal(bankRevision(p.key,p.version)!.changed.size,228);assert.equal(bankRevision(p.key,p.version)!.retired!.size,0);
 for(const l of old.lessons){assert(p.lessons.some(n=>n.id===l.id&&n.key===l.key));assert(studyLayout(l.id,old.version));}
 assert.equal(report.autoVerification.length,190);assert.equal(report.writtenVerification.length,38);assert.equal(report.workedVerification.length,30);
 assert.equal(report.sourceForms,55);assert.equal(report.sourceErrata.length,3);
 assert.equal(createHash("sha256").update(readFileSync("content/original/9231-statistics/pgf-source-v1.md")).digest("hex"),edition.sourceMarkdownSha256);
 assert.throws(()=>reviseLearningChapter(old,{...edition,preserveAllQuestions:false}));
 assert.throws(()=>reviseLearningChapter(old,{...edition,retiredQuestions:[old.questions[0].id]}));
 const withoutPool={...p,practice_pool:undefined};assert(!contentPackageSchema.safeParse(withoutPool).success);
});

test("every source checkpoint checks the complete key and exposes its solution only on request",()=>{
 let count=0;
 for(const[lid,l]of Object.entries(study)){
  for(const c of checks(l)){
   count++;const a=answers(c.fields);assert.equal(gradeStudyCheck(lid,c.id,a,p.version)?.status,"correct",c.id+" "+JSON.stringify(a));
   for(const f of c.fields){const missing={...a};delete missing[f.key];assert.equal(gradeStudyCheck(lid,c.id,missing,p.version)?.status,"format",c.id);const wrong=f.type==="choice"?Object.keys(f.options!).find(k=>k!==f.expected)!:"999";assert.notEqual(gradeStudyCheck(lid,c.id,{...a,[f.key]:wrong},p.version)?.status,"correct",c.id);}
   assert(studyCheckSolution(lid,c.id,p.version),c.id);assert(c.solution.length>30&&c.hint.length>20);
  }
  const dto=studyLayout(lid,p.version)!;assert(dto);assert(studyRevision(lid,p.version));assert(!/"(?:expected|retry)"\s*:/.test(JSON.stringify(dto)));assert(l.description.length<=160);
 }
 assert.equal(count,55);
});

test("all owner bank keys grade, written tasks remain manual and Review has new data for every added skill",()=>{
 const ids=new Set(edition.questions.map(q=>q.id));
 for(const raw of p.questions.filter(q=>ids.has(q.id))){
  const q={...raw,provenance:undefined};
  assert.equal(squareMarkingRows(q).reduce((sum,c)=>sum+c.marks,0),q.marks,q.id);
  if(!q.fields.length){assert.equal(q.collection,"exam");assert(!gradeSquare(q,{}).valid);continue;}
  const a=answers(q.fields as ExactField[]);assert(gradeSquare(q,a).correct,q.id+" "+JSON.stringify(a));
  const f=q.fields[0],missing={...a};delete missing[f.key];assert(!gradeSquare(q,missing).correct,q.id);assert(!gradeSquare(q,{...a,[f.key]:f.type==="choice"?Object.keys(f.options!).find(k=>k!==f.expected)!:"999"}).correct,q.id);
  assert(squareHelp(q,"hint").length>15);assert(squareHelp(q,"solution").length>30);
 }
 for(const l of p.lessons){
  const dto=squarePublicLesson(packageTopic(l.id,p.version)!);assert(!JSON.stringify(dto).includes('"expected"'));
  for(const first of dto.questions.filter(q=>q.collection==="short"&&ids.has(q.uid))){
   const snapshot=squareSnapshot([{eventKey:"weak",uid:first.uid,family:first.family,correct:false,helpUsed:false,at:1000}]);
   const next=nextSquareReview(dto.questions,snapshot,1000).find(q=>q.family===first.family);assert(next,first.uid);assert.notEqual(next.uid,first.uid);assert.equal(next.collection,"variant");
   assert.notEqual(next.prompt,first.prompt);
  }
 }
});

test("PGF support, capped attempts, moments and exponential equivalence reject the familiar wrong rules",()=>{
 const q=(id:string)=>p.questions.find(q=>q.id===id)!;
 const poisson=p.questions.find(q=>q.id.startsWith("pgf9231-short")&&q.fields[0]?.pgf&&q.fields[0].expected.toString().includes("exp("))!;
 const f=poisson.fields[0],key=String(f.expected);assert(gradeSquare({...poisson,provenance:undefined},{[f.key]:key.replace(/exp\((.*)\)$/,"e^($1)")}).correct);
 const yt=checks(study.stats_pgf_moments).find(c=>c.id.endsWith("your-turn-1"))!;assert.notEqual(gradeStudyCheck("stats_pgf_moments",yt.id,{mean:"1",variance:"1"},p.version)?.status,"correct");
 const transform=checks(study.stats_pgf_transform).find(c=>c.id.endsWith("your-turn-3"))!;assert.equal(gradeStudyCheck("stats_pgf_transform",transform.id,{g:"(1+t)*(1+1/t^2)/4",prob:"1/4"},p.version)?.status,"correct");
 const cap=checks(study.stats_pgf_modelling).find(c=>c.id.endsWith("your-turn-2"))!;assert.notEqual(gradeStudyCheck("stats_pgf_modelling",cap.id,{g:"t/(2-t)"},p.version)?.status,"correct");
 assert.equal(q("pgf9231-written-035").marks,9);assert(q("pgf9231-written-035").solution_html.includes("36"));
});

test("all generated formulas, tables and safe vector paths render strictly; prototypes never enter the lesson HTML",()=>{
 function strings(v:unknown):string[]{return typeof v==="string"?[v]:Array.isArray(v)?v.flatMap(strings):v&&typeof v==="object"?Object.values(v).flatMap(strings):[];}
 const text=[...strings(study),...strings(edition.questions)];let formulas=0;
 for(const s of text){
  for(const m of s.matchAll(/\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g)){formulas++;assert.doesNotThrow(()=>katex.renderToString(m[1]??m[2],{throwOnError:true,strict:"ignore"}),m[0]);assert(!(m[1]??m[2]).includes("/"),m[0]);}
  assert(!/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(s));assert(!/OWNERMATH|OWNERIMAGE|<iframe|<script/i.test(s));
 }
 assert(formulas>1500);assert.equal(media.assets.length,14);assert.equal(media.illustrations.length,5);
 for(const a of media.assets){const raw=readFileSync("public"+a.src,"utf8");assert.equal(createHash("sha256").update(raw).digest("hex"),a.sha256);assert(!/<(?:image|script|foreignObject)\b/.test(raw));assert(JSON.stringify(study).includes(a.src));assert(renderContent('<img src="'+a.src+'" alt="Diagram">').includes(a.src));}
 for(const src of["/assets/study/9231/fs-pgf-v1/../private.svg","/assets/study/9231/fs-pgf-v1/graph.svg?secret=1","https://example.test/graph.svg"])assert(!renderContent('<img src="'+src+'" alt="Invalid">').includes("<img"));
 assert.equal(Object.values(study).flatMap(l=>l.sections.flatMap(s=>s.blocks)).filter(b=>b.kind==="exploration").length,5);
 for(const l of Object.values(study))assert(l.examples.every(e=>e.solution.every(s=>!s.includes("<img"))));
});
