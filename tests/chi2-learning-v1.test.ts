import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import {contentPackage,packageTopic,bankRevision,packageAncestors} from "../src/lib/content-package-content";
import {gradeStudyCheck,studyLayout,studyCheckSolution,studyRevision} from "../src/lib/authored-study";
import {gradeSquare,squarePublicLesson,squareHelp} from "../src/lib/square-content";
import {squareSnapshot,nextSquareReview} from "../src/lib/square-model";
import {renderContent} from "../src/lib/content";
import {type ExactField} from "../src/lib/exact-answer";
import studySource from "../content/original/9231-statistics/chi2-study-v1.json";
import edition from "../content/original/9231-statistics/chi2-learning-v1.json";
import report from "../content/original/9231-statistics/chi2-learning-v1-verification.json";
type ReaderBlock={kind:string;html?:string;title?:string};
type ReaderLesson={sections:{blocks:ReaderBlock[]}[];extraPractice:ReaderBlock[];glossary:unknown[];examples:{solution:string[];title:string}[];revision:{body:string;checks:string};description:string};
const study:Record<keyof typeof studySource,ReaderLesson>=studySource;
const p=contentPackage("9231-stats-chi2", "1.1.0");
const answers=(fs:ExactField[])=>Object.fromEntries(fs.map(f=>[f.key,Array.isArray(f.expected)?f.expected.join(";"):f.expected]));

test("owner Chi-squared tests preserves all 35 authored questions, four routes and the corrected historical version",()=>{
 const old=contentPackage(p.key,"1.0.1");assert.equal(p.version,"1.1.0");assert.equal(p.lessons.length,10);assert.equal(p.questions.length,95);
 assert.deepEqual(p.questions.filter(q=>q.collection==="exam"),old.questions.filter(q=>q.collection==="exam"));assert.deepEqual(p.assets,old.assets);assert.equal(edition.retiredQuestions.length,32);assert(edition.preserveRetiredProgress);
 assert.equal(bankRevision(p.key,p.version)!.changed.size,60);assert.equal(bankRevision(p.key,p.version)!.retired!.size,32);assert(packageAncestors(p).some(q=>q.version==="1.0.1"));
 for(const l of old.lessons){assert(p.lessons.some(q=>q.id===l.id&&q.key===l.key));assert(studyLayout(l.id,"1.0.1"));}
 assert.equal(report.workedExamples,39);assert.equal(report.independentlyVerifiedWorkedExamples.length,39);assert.equal(report.independentlyVerifiedSourceExercises.length,86);assert.equal(report.independentFreshChecks.length,60);assert(report.independentFreshChecks.every(q=>q.verified.length));
 assert.equal(createHash("sha256").update(readFileSync("content/original/9231-statistics/chi2-source-v1.md")).digest("hex"),edition.sourceMarkdownSha256);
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
  for(const f of q.fields){const missing={...good};delete missing[f.key];assert(!gradeSquare(task,missing).correct,q.id);assert(!gradeSquare(task,{...good,[f.key]:"999"}).correct,q.id);}
  for(const kind of ["hint","solution"] as const)assert(squareHelp(task,kind).length>30,q.id);
 }
 for(const l of p.lessons){const dto=squarePublicLesson(packageTopic(l.id,p.version)!);assert.equal(dto.questions.filter(q=>q.collection!=="exam").length,6);
  const first=dto.questions.find(q=>q.collection==="short")!,snapshot=squareSnapshot([{eventKey:"weak",uid:first.uid,family:first.family,correct:false,helpUsed:false,at:1000}]);assert.equal(nextSquareReview(dto.questions,snapshot,1000)[0].collection,"variant");
 }
});

test("every formula/table/graph renders without bitmap formulae, unsafe SVG or corrupted escapes",()=>{
 function strings(v:unknown):string[]{if(typeof v==="string")return[v];if(Array.isArray(v))return v.flatMap(strings);if(v&&typeof v==="object")return Object.values(v).flatMap(strings);return[];}
 const all=[...strings(study),...edition.questions.flatMap(q=>[q.prompt_html,q.answer_html,q.solution_html,q.hint_html])];
 for(const s of all){assert(!/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(s),s.slice(0,180));if(s.includes("<"))assert(!renderContent(s).includes("katex-error"),s.slice(0,250));}
 const text=JSON.stringify(study);assert(text.includes("<table>"));assert(!text.includes("OWNERMATH"));assert(!text.includes("{width="));
 const media=JSON.parse(readFileSync("content/original/9231-statistics/chi2-owner-verification-v1.json","utf8"));assert.equal(media.illustrations.length,33);assert.equal(media.illustrations.flatMap((r:{files:unknown[]})=>r.files).length,33);
 for(const row of media.illustrations)for(const f of row.files){const raw=readFileSync("public"+f.src,"utf8");assert.equal(createHash("sha256").update(raw).digest("hex"),f.sha256);assert(!/<(?:image|script|foreignObject)\b/i.test(raw));assert(text.includes(f.src));assert(renderContent('<img src="'+f.src+'" alt="Graph">').includes(f.src));}
 for(const url of ["/assets/study/9231/fs-chi2-v1/../secret.svg","/assets/study/9231/fs-chi2-v1/example.svg?private=1","https://example.test/graph.svg"])assert(!renderContent('<img src="'+url+'" alt="Invalid">').includes('<img'));
});


test("all ten lessons retain visible geometry, complete solutions, a single Stop and Think and A4",()=>{
 for(const[lid,l]of Object.entries(study)){
  const blocks=l.sections.flatMap(s=>s.blocks);assert.equal(blocks.filter(b=>b.kind==="check"&&b.title==="Stop and Think").length,1);assert(!blocks.some(b=>b.kind==="text"&&b.title==="Stop and Think"));
  assert(blocks.some(b=>b.kind==="text"&&b.html?.includes("<img")),lid);assert(l.revision.body.includes("<img"),lid);assert(l.description.length<=160);
  assert(!l.examples.some(e=>e.solution.some(s=>s.includes("<img"))));
 }
 assert(studySource.stats_chi2_normal.revision.examTip.includes("Specified parameters cost none"));
 assert(!studySource.stats_chi2_normal.revision.examTip.includes("both estimates"));
 assert(study.stats_chi2_normal.examples.some(e=>e.solution.some(s=>s.includes("4.968")||s.includes("4.97"))));
 assert.equal(packageAncestors(p).map(p=>p.version).join(","),"1.0.1");
 const previous=contentPackage(p.key,"1.0.1");for(const q of previous.questions.filter(q=>q.collection==="exam"))assert.equal(p.questions.find(t=>t.id===q.id)?.solution_html,q.solution_html);
});


const checkBlock=(lesson:string,id:string)=>{const l=study[lesson as keyof typeof study];return [...l.sections.flatMap(s=>s.blocks),...l.extraPractice].find(b=>b.kind==="check"&&"id"in b&&b.id===id) as unknown as {id:string;fields:ExactField[];solution:string};};
test("pooling alternatives, tied contributions, count conditions and upper-tail ranges remain explicit",()=>{
 const pooling=checkBlock("stats_chi2_pooling","fs-chi2-v1-l02-your-turn-1");
 assert(pooling.solution.includes("6, 35, 31, 8"));assert(pooling.solution.includes("6, 35, 28, 11"));
 const grouping=pooling.fields.find(f=>f.key==="grouping")!;assert(grouping.options![String(grouping.expected)].includes("Both"));
 const tied=checkBlock("stats_chi2_contingency","fs-chi2-v1-l07-practice-5");assert(tied.solution.includes("tied"));
 for(const key of["cell","direction"]){const f=tied.fields.find(f=>f.key===key)!;assert(f.options![String(f.expected)].includes(key==="cell"?"Both":"deficit"));}
 const five=checkBlock("stats_chi2_pooling","fs-chi2-v1-l02-your-turn-2");const f=five.fields.find(f=>f.key==="five")!;assert(f.options![String(f.expected)].includes("at least"));
 const range=checkBlock("stats_chi2_interpretation","fs-chi2-v1-l09-your-turn-2");
 for(const answer of["0.025 < p < 0.05","1/40 < p < 1/20","(0.025,0.05)"])assert.equal(gradeStudyCheck("stats_chi2_interpretation",range.id,{p:answer},p.version)?.status,"correct");
 assert.notEqual(gradeStudyCheck("stats_chi2_interpretation",range.id,{p:"0.95 < p < 0.975"},p.version)?.status,"correct");
 for(const id of["stats_chi2_specified","stats_chi2_estimated","stats_chi2_continuous","stats_chi2_contingency"])assert(packageTopic(id)!.compatibleVersions?.includes("1.0.1"));
});
test("three significant figures and consistent MF19 normal calculations are accepted without accepting wrong df or conclusions",()=>{
 for(const[lid,l]of Object.entries(study))for(const b of[...l.sections.flatMap(s=>s.blocks),...l.extraPractice]){
  if(b.kind!=="check")continue;const check=b as unknown as {id:string;fields:ExactField[]};const a=answers(check.fields);
  for(const f of check.fields)if(f.type==="approximate")a[f.key]=Number(f.expected).toPrecision(3);
  assert.equal(gradeStudyCheck(lid,check.id,a,p.version)?.status,"correct",check.id);
 }
 const b=checkBlock("stats_chi2_normal","fs-chi2-v1-l06-practice-3"),a=answers(b.fields);
 // Printed normal table: z=-1.62,-0.86,-0.09,0.67,1.43, four-decimal Phi.
 Object.assign(a,{mean:"18.2",variance:"6.90",e1:"6.838",e2:"18.499",e3:"34.996",e4:"36.985",e6:"9.932",statistic:"0.5495391191842576",critical:"7.815"});
 assert.equal(gradeStudyCheck("stats_chi2_normal",b.id,a,p.version)?.status,"correct");
 assert.notEqual(gradeStudyCheck("stats_chi2_normal",b.id,{...a,df:"5"},p.version)?.status,"correct");
 const decision=b.fields.find(f=>f.key==="decision")!;assert.notEqual(gradeStudyCheck("stats_chi2_normal",b.id,{...a,decision:Object.keys(decision.options!).find(v=>v!==decision.expected)!},p.version)?.status,"correct");
 const manifest=JSON.parse(readFileSync("content/original/9231-statistics/chi2-owner-verification-v1.json","utf8"));assert.equal(manifest.illustrations.filter((r:{vectorisedEmbeddedImages?:number})=>r.vectorisedEmbeddedImages===1).length,7);
 assert(!JSON.stringify(studySource).includes("Teacher and implementation notes"));
});
