import test from "node:test";
import assert from "node:assert/strict";
import katex from "katex";
import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import {contentPackage,packageTopic,bankRevision,packageAncestors} from "../src/lib/content-package-content";
import {gradeStudyCheck,studyLayout,studyCheckSolution,studyRevision} from "../src/lib/authored-study";
import {gradeSquare,squarePublicLesson,squareHelp} from "../src/lib/square-content";
import {squareSnapshot,nextSquareReview} from "../src/lib/square-model";
import {renderContent} from "../src/lib/content";
import {type ExactField} from "../src/lib/exact-answer";
import studySource from "../content/original/9231-statistics/nonparam-study-v1.json";
import edition from "../content/original/9231-statistics/nonparam-learning-v1.json";
import report from "../content/original/9231-statistics/nonparam-learning-v1-verification.json";
type ReaderBlock={kind:string;html?:string;title?:string};
type ReaderLesson={sections:{blocks:ReaderBlock[]}[];extraPractice:ReaderBlock[];glossary:unknown[];examples:{solution:string[];title:string}[];revision:{body:string;checks:string};description:string};
const study:Record<keyof typeof studySource,ReaderLesson>=studySource;
const p=contentPackage("9231-stats-nonparam", "1.1.0");
const answers=(fs:ExactField[])=>Object.fromEntries(fs.map(f=>[f.key,Array.isArray(f.expected)?f.expected.join(";"):f.expected]));

test("owner Non-parametric tests preserves all 27 authored questions, four routes and the historical version",()=>{
 const old=contentPackage(p.key,"1.0.0");assert.equal(p.version,"1.1.0");assert.equal(p.lessons.length,10);assert.equal(p.questions.length,87);
 assert.deepEqual(p.questions.filter(q=>q.collection==="exam"),old.questions.filter(q=>q.collection==="exam"));assert.deepEqual(p.assets,old.assets);assert.equal(edition.retiredQuestions.length,32);assert(edition.preserveRetiredProgress);
 assert.equal(bankRevision(p.key,p.version)!.changed.size,60);assert.equal(bankRevision(p.key,p.version)!.retired!.size,32);assert(packageAncestors(p).some(q=>q.version==="1.0.0"));
 for(const l of old.lessons){assert(p.lessons.some(q=>q.id===l.id&&q.key===l.key));assert(studyLayout(l.id,"1.0.0"));}
 assert.equal(report.workedExamples,39);assert.equal(report.independentlyVerifiedWorkedExamples.length,39);assert.equal(report.independentlyVerifiedSourceExercises.length,86);assert.equal(report.independentFreshChecks.length,60);assert(report.independentFreshChecks.every(q=>q.verified.length));
 assert.equal(createHash("sha256").update(readFileSync("content/original/9231-statistics/nonparam-source-v1.md")).digest("hex"),edition.sourceMarkdownSha256);
});

test("all 96 source checks accept the complete key, reject wrong/omitted data, and load their full solution",()=>{
 let count=0;
 for(const[lid,l]of Object.entries(study)){
  const checks=[...l.sections.flatMap(s=>s.blocks),...l.extraPractice].filter(b=>b.kind==="check");
  assert.equal(checks.length,lid.endsWith("mixed")?15:9,lid);
  for(const raw of checks){if(raw.kind!=="check")continue;count++;const b=raw as unknown as {id:string;fields:ExactField[];hint:string;solution:string},good=answers(b.fields);
   assert.equal(gradeStudyCheck(lid,b.id,good,p.version)?.status,"correct",b.id+" "+JSON.stringify(good));
   for(const f of b.fields){const missing={...good};delete missing[f.key];assert.equal(gradeStudyCheck(lid,b.id,missing,p.version)?.status,"format",b.id+" "+f.key);const wrong=f.type==="choice"?Object.keys(f.options!).find(k=>k!==f.expected)!:"999";assert.notEqual(gradeStudyCheck(lid,b.id,{...good,[f.key]:wrong},p.version)?.status,"correct",b.id);}
   assert(studyCheckSolution(lid,b.id,p.version),b.id);assert(b.hint.length>30&&b.solution.length>30);
  }
  const dto=studyLayout(lid,p.version)!;assert(!/"expected"\s*:/.test(JSON.stringify(dto)));assert(!JSON.stringify(dto).includes('"retry"'));assert(studyRevision(lid,p.version));assert.equal(l.glossary.length,5);
  for(const e of l.examples)assert(e.solution.length>=1,e.title);
 }
 assert.equal(count,96);
});

test("all fresh practice families grade correctly and Review selects the unseen partner",()=>{
 for(const q of p.questions.filter(q=>q.collection!=="exam")){
  const good=answers(q.fields as ExactField[]),task={...q,provenance:undefined};assert(gradeSquare(task,good).correct,q.id);
  for(const f of q.fields){const missing={...good};delete missing[f.key];assert(!gradeSquare(task,missing).correct,q.id);assert(!gradeSquare(task,{...good,[f.key]:"999999999"}).correct,q.id);}
  for(const kind of ["hint","solution"] as const)assert(squareHelp(task,kind).length>30,q.id);
 }
 for(const l of p.lessons){const dto=squarePublicLesson(packageTopic(l.id,p.version)!);assert.equal(dto.questions.filter(q=>q.collection!=="exam").length,6);
  const first=dto.questions.find(q=>q.collection==="short")!,snapshot=squareSnapshot([{eventKey:"weak",uid:first.uid,family:first.family,correct:false,helpUsed:false,at:1000}]);assert.equal(nextSquareReview(dto.questions,snapshot,1000)[0].collection,"variant");
 }
});

test("every formula/table/graph renders without bitmap formulae, unsafe SVG or corrupted escapes",()=>{
 function strings(v:unknown):string[]{if(typeof v==="string")return[v];if(Array.isArray(v))return v.flatMap(strings);if(v&&typeof v==="object")return Object.values(v).flatMap(strings);return[];}
 const all=[...strings(study),...edition.questions.flatMap(q=>[q.prompt_html,q.answer_html,q.solution_html,q.hint_html])];
 for(const s of all){for(const m of s.matchAll(/\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g))assert.doesNotThrow(()=>katex.renderToString(m[1]??m[2],{throwOnError:true,strict:"ignore"}),m[0]);assert(!/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(s),s.slice(0,180));if(s.includes("<"))assert(!renderContent(s).includes("katex-error"),s.slice(0,250));}
 const text=JSON.stringify(study);assert(text.includes("<table>"));assert(!text.includes("OWNERMATH"));assert(!text.includes("{width="));
 const media=JSON.parse(readFileSync("content/original/9231-statistics/nonparam-owner-verification-v1.json","utf8"));assert.equal(media.illustrations.length,30);assert.equal(media.illustrations.flatMap((r:{files:unknown[]})=>r.files).length,30);
 for(const row of media.illustrations)for(const f of row.files){const raw=readFileSync("public"+f.src,"utf8");assert.equal(createHash("sha256").update(raw).digest("hex"),f.sha256);assert(!/<(?:image|script|foreignObject)\b/i.test(raw));assert(text.includes(f.src));assert(renderContent('<img src="'+f.src+'" alt="Graph">').includes(f.src));}
 for(const url of ["/assets/study/9231/fs-nonparam-v1/../secret.svg","/assets/study/9231/fs-nonparam-v1/example.svg?private=1","https://example.test/graph.svg"])assert(!renderContent('<img src="'+url+'" alt="Invalid">').includes('<img'));
});


test("all ten lessons retain visible geometry, complete solutions, a single Stop and Think and A4",()=>{
 for(const[lid,l]of Object.entries(study)){
  const blocks=l.sections.flatMap(s=>s.blocks);assert.equal(blocks.filter(b=>b.kind==="check"&&b.title==="Stop and Think").length,1);assert(!blocks.some(b=>b.kind==="text"&&b.title==="Stop and Think"));
  assert(blocks.some(b=>b.kind==="text"&&b.html?.includes("<img")),lid);assert(l.revision.body.includes("<img"),lid);assert(l.description.length<=160);
  assert(!l.examples.some(e=>e.solution.some(s=>s.includes("<img"))));
 }
 assert(study.stats_nonparam_signed_normal.revision.body.includes("individual"));
 assert.equal(packageAncestors(p).map(p=>p.version).join(","),"1.0.0");
 const previous=contentPackage(p.key,"1.0.0");for(const q of previous.questions.filter(q=>q.collection==="exam"))assert.equal(p.questions.find(t=>t.id===q.id)?.solution_html,q.solution_html);
});



const checkBlock=(lesson:string,id:string)=>{const l=study[lesson as keyof typeof study];return [...l.sections.flatMap(s=>s.blocks),...l.extraPractice].find(b=>b.kind==="check"&&"id"in b&&b.id===id) as unknown as {id:string;prompt:string;fields:ExactField[];solution:string};};
test("MF19 equality, wrong-direction sums and selected smaller B are checked explicitly",()=>{
 const equality=checkBlock("stats_nonparam_signed","fs-nonparam-v1-l04-practice-4"),a=answers(equality.fields);assert.equal(a.critical,"9");assert.equal(a.relevant,"9");assert.equal(gradeStudyCheck("stats_nonparam_signed",equality.id,a,p.version)?.status,"correct");
 const wrongDirection=checkBlock("stats_nonparam_paired","fs-nonparam-v1-l05-practice-5"),b=answers(wrongDirection.fields);assert.equal(b.T,"43");assert.equal(b.critical,"47");assert.equal(b.relevant,"128");assert.notEqual(gradeStudyCheck("stats_nonparam_paired",wrongDirection.id,{...b,relevant:b.T},p.version)?.status,"correct");
 const smaller=checkBlock("stats_nonparam_rank_sum","fs-nonparam-v1-l07-practice-2"),c=answers(smaller.fields);assert.equal(c.rm,"25");assert.equal(c.reflected,"35");assert.equal(c.relevant,"35");assert.notEqual(gradeStudyCheck("stats_nonparam_rank_sum",smaller.id,{...c,relevant:c.W},p.version)?.status,"correct");
 const reverse=checkBlock("stats_nonparam_rank_sum","fs-nonparam-v1-l07-practice-6"),d=answers(reverse.fields);assert.equal(d.other,"58");assert.equal(d.reflected,"41");assert.notEqual(gradeStudyCheck("stats_nonparam_rank_sum",reverse.id,{...d,reflected:d.other},p.version)?.status,"correct");
 const upper=checkBlock("stats_nonparam_rank_normal","fs-nonparam-v1-l08-practice-4");assert(Number(upper.fields.find(f=>f.key==="p")!.expected)>.99);
});
test("all approximate fields accept 3 significant figures, including rounded integer variances",()=>{
 for(const[lid,l]of Object.entries(study))for(const raw of[...l.sections.flatMap(s=>s.blocks),...l.extraPractice]){
  if(raw.kind!=="check")continue;const b=raw as unknown as {id:string;fields:ExactField[]};const a=answers(b.fields);for(const f of b.fields)if(f.type==="approximate")a[f.key]=Number(f.expected).toPrecision(3);assert.equal(gradeStudyCheck(lid,b.id,a,p.version)?.status,"correct",b.id+" "+JSON.stringify(a));
 }
 for(const q of p.questions.filter(q=>q.collection!=="exam")){const a=answers(q.fields as ExactField[]);for(const f of q.fields)if(f.type==="approximate")a[f.key]=Number(f.expected).toPrecision(3);assert(gradeSquare({...q,provenance:undefined},a).correct,q.id);}
 const n=checkBlock("stats_nonparam_signed_normal","fs-nonparam-v1-l06-practice-1"),a=answers(n.fields);assert.equal(a.variance,"4051.5");assert.equal(gradeStudyCheck("stats_nonparam_signed_normal",n.id,{...a,variance:"4050"},p.version)?.status,"correct");
 // MF19 Phi(1.59)=0.9441; P is the named individual sum, with boundary 434.5.
 assert.equal(gradeStudyCheck("stats_nonparam_signed_normal",n.id,{...a,z:"1.59",p:"0.0559"},p.version)?.status,"correct");
 const two=checkBlock("stats_nonparam_signed_normal","fs-nonparam-v1-l06-practice-3"),b=answers(two.fields);assert.equal(gradeStudyCheck("stats_nonparam_signed_normal",two.id,{...b,variance:"7850",z:"2.05",p:"0.0404"},p.version)?.status,"correct");
 assert(!study.stats_nonparam_signed_normal.revision.body.includes("Approximate the minimum"));
});
test("source Stop and Think choices appear once, conceptual schemes are HTML and no private notes leak",()=>{
 let stops=0;for(const[lid,l]of Object.entries(study))for(const raw of l.sections.flatMap(s=>s.blocks)){if(raw.kind!=="check")continue;const b=raw as unknown as {id:string;prompt:string;fields:ExactField[]};if(!b.id.endsWith("-stop"))continue;stops++;assert(!b.prompt.includes("<table"));assert.equal(b.fields.length,1);assert.equal(Object.keys(b.fields[0].options!).length,4,lid);}
 assert(JSON.stringify(study.stats_nonparam_sign).includes("gathered"));
 assert.equal(stops,10);assert(study.stats_nonparam_introduction.sections.some(s=>s.blocks.some(b=>b.kind==="text"&&b.html?.includes("Direction only"))));
 const manifest=JSON.parse(readFileSync("content/original/9231-statistics/nonparam-owner-verification-v1.json","utf8"));assert.equal(manifest.illustrations.filter((r:{presentation:string})=>r.presentation==="html-katex").length,1);
 const outlier=manifest.illustrations.find((r:{source:string})=>r.source.endsWith("sign_outlier.svg"));assert.equal(outlier.files.length,1);assert(outlier.files[0].width>outlier.files[0].height);
 assert(!JSON.stringify(study).includes("Teacher and implementation notes"));
});
