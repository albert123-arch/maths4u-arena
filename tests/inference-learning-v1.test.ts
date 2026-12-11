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
import studySource from "../content/original/9231-statistics/inference-study-v1.json";
import edition from "../content/original/9231-statistics/inference-learning-v1.json";
import report from "../content/original/9231-statistics/inference-learning-v1-verification.json";
type ReaderBlock={kind:string;html?:string;title?:string};
type ReaderLesson={sections:{blocks:ReaderBlock[]}[];extraPractice:ReaderBlock[];glossary:unknown[];examples:{solution:unknown[];title:string}[];revision:{body:string};description:string};
const study:Record<keyof typeof studySource,ReaderLesson>=studySource;
const p=contentPackage("9231-stats-inference", "1.1.0");
const answers=(fs:ExactField[])=>Object.fromEntries(fs.map(f=>[f.key,Array.isArray(f.expected)?f.expected.join(";"):f.expected]));

test("owner Inferential statistics preserves all 67 authored questions, six routes and historical versions",()=>{
 const old=contentPackage(p.key,"1.0.0");assert.equal(p.version,"1.1.0");assert.equal(p.lessons.length,12);assert.equal(p.questions.length,139);
 assert.deepEqual(p.questions.filter(q=>q.collection==="exam"),old.questions.filter(q=>q.collection==="exam"));assert.deepEqual(p.assets,old.assets);assert.equal(edition.retiredQuestions.length,48);assert(edition.preserveRetiredProgress);
 assert.equal(bankRevision(p.key,p.version)!.changed.size,72);assert.equal(bankRevision(p.key,p.version)!.retired!.size,48);assert(packageAncestors(p).some(q=>q.version==="1.0.0"));
 for(const l of old.lessons){assert(p.lessons.some(q=>q.id===l.id&&q.key===l.key));assert(studyLayout(l.id,"1.0.0"));}
 assert.equal(report.workedExamples,42);assert.equal(report.independentlyVerifiedWorkedExamples.length,42);assert.equal(report.independentlyVerifiedSourceExercises.length,102);assert.equal(report.independentFreshChecks.length,72);assert(report.independentFreshChecks.every(q=>q.verified.length));
 assert.equal(createHash("sha256").update(readFileSync("content/original/9231-statistics/inference-source-v1.md")).digest("hex"),edition.sourceMarkdownSha256);
});

test("all 114 source checks accept the complete key, reject wrong/omitted data, and load their full solution",()=>{
 let count=0;
 for(const[lid,l]of Object.entries(study)){
  const checks=[...l.sections.flatMap(s=>s.blocks),...l.extraPractice].filter(b=>b.kind==="check");
  assert.equal(checks.length,lid.endsWith("mixed")?15:9,lid);
  for(const raw of checks){if(raw.kind!=="check")continue;count++;const b=raw as unknown as {id:string;fields:ExactField[];hint:string;solution:string},good=answers(b.fields);
   assert.equal(gradeStudyCheck(lid,b.id,good,p.version)?.status,"correct",b.id+" "+JSON.stringify(good));
   for(const f of b.fields){const missing={...good};delete missing[f.key];assert.equal(gradeStudyCheck(lid,b.id,missing,p.version)?.status,"format",b.id+" "+f.key);const wrong=f.type==="choice"?Object.keys(f.options!).find(k=>k!==f.expected)!:"999";assert.notEqual(gradeStudyCheck(lid,b.id,{...good,[f.key]:wrong},p.version)?.status,"correct",b.id);}
   assert(studyCheckSolution(lid,b.id,p.version),b.id);assert(b.hint.length>30&&b.solution.length>30);
  }
  const dto=studyLayout(lid,p.version)!;assert(!JSON.stringify(dto).includes('"expected"'));assert(!JSON.stringify(dto).includes('"retry"'));assert(studyRevision(lid,p.version));assert.equal(l.glossary.length,5);
  for(const e of l.examples)assert(e.solution.length>=1,e.title);
 }
 assert.equal(count,114);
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
 const media=JSON.parse(readFileSync("content/original/9231-statistics/inference-owner-verification-v1.json","utf8"));assert.equal(media.illustrations.length,34);assert.equal(media.illustrations.flatMap((r:{files:unknown[]})=>r.files).length,34);
 for(const row of media.illustrations)for(const f of row.files){const raw=readFileSync("public"+f.src,"utf8");assert.equal(createHash("sha256").update(raw).digest("hex"),f.sha256);assert(!/<(?:image|script|foreignObject)\b/i.test(raw));assert(text.includes(f.src));assert(renderContent('<img src="'+f.src+'" alt="Graph">').includes(f.src));}
 for(const url of ["/assets/study/9231/fs-inference-v1/../secret.svg","/assets/study/9231/fs-inference-v1/example.svg?private=1","https://example.test/graph.svg"])assert(!renderContent('<img src="'+url+'" alt="Invalid">').includes('<img'));
});



test("statistics permit 3 significant figures and consistent MF19 table p-values/intervals",()=>{
 const all=Object.values(study).flatMap(l=>[...l.sections.flatMap(s=>s.blocks),...l.extraPractice]).filter(b=>b.kind==="check") as unknown as {id:string;fields:ExactField[]}[];
 const get=(n:string)=>all.find(q=>q.id===n)!;
 const b=get("fs-inference-v1-l12-practice-7"),good=answers(b.fields);
 assert.equal(gradeStudyCheck("stats_inference_mixed",b.id,{...good,statistic:"1.72",p:"0.0854",boundary:"8.54"},p.version)?.status,"correct");
 assert.notEqual(gradeStudyCheck("stats_inference_mixed",b.id,{...good,p:"0.09"},p.version)?.status,"correct");
 const t=get("fs-inference-v1-l03-your-turn-1"),a=answers(t.fields);
 const decision=t.fields.find(f=>f.key==="decision")!;const wrong=Object.keys(decision.options!).find(k=>k!==decision.expected)!;
 assert.equal(gradeStudyCheck("stats_inference_one_sample",t.id,{...a,statistic:"2.38",critical:"1.943",se:"0.756"},p.version)?.status,"correct");
 assert.equal(gradeStudyCheck("stats_inference_one_sample",t.id,{...a,decision:wrong},p.version)?.status,"retry");
 const ci=get("fs-inference-v1-l09-practice-1"),key=answers(ci.fields);
 const se=1.6748134224444226,centre=3.7,critical=2.086;
 assert.equal(gradeStudyCheck("stats_inference_differences",ci.id,{...key,lower:String(centre-critical*se),upper:String(centre+critical*se)},p.version)?.status,"correct");
});
test("all twelve lessons retain geometry, full source working, one Stop and Think and A4",()=>{
 for(const[lid,l]of Object.entries(study)){
  const blocks=l.sections.flatMap(s=>s.blocks);assert.equal(blocks.filter(b=>b.kind==="check"&&b.title==="Stop and Think").length,1);assert(!blocks.some(b=>b.kind==="text"&&b.title==="Stop and Think"));
  assert(blocks.some(b=>b.kind==="text"&&b.html?.includes("<img")),lid);assert(l.revision.body.includes("<img"),lid);assert(l.description.length<=160);assert.equal(l.glossary.length,5);
 }
 const raw=JSON.stringify(study);assert(!raw.includes("Teacher notes and implementation"));assert(!raw.includes("Corrections to the supplied coursebook"));assert(!raw.includes(String.raw`\n\n`));
 assert.equal(report.mf19ReferenceQuantiles,24);assert(report.numericalSourceExercises.length>75);assert(report.manuallyReviewedReasoning.length>10);
 assert.equal(packageAncestors(p).map(q=>q.version).join(","),"1.0.0");
});
test("each A4 demonstration uses the model represented by its SVG",()=>{
 const pairs=[
  [study.stats_inference_hypotheses,"normal_observed_left.svg","-2.25"],
  [study.stats_inference_one_sample,"t_lower_diameter.svg","19.6"],
  [study.stats_inference_pooling,"pooling_weights.svg",String.raw`\frac{5(4)+15(12)}{20}`],
  [study.stats_inference_pooled,"pooled_raw.svg","3.20130"],
  [study.stats_inference_paired,"paired_training.svg",String.raw`\frac{327}{56}`],
  [study.stats_inference_intervals,"ci_one_raw.svg","12.7143"],
  [study.stats_inference_differences,"ci_pooled_contrast.svg","6.8125"],
  [study.stats_inference_mixed,"mixed_pooled_interval.svg",String.raw`\frac{66}{7}`]
 ] as const;
 for(const[l,figure,text]of pairs){assert(l.revision.body.includes(figure));assert(l.revision.body.includes(text),text);}
});

test("prose and figures following an MF19 box remain visible before the next example",()=>{
 const contents=(lesson:typeof study.stats_inference_sampling)=>lesson.sections.flatMap(s=>s.blocks).filter(b=>b.kind==="text").map(b=>"html"in b?b.html:"").join("");
 assert(contents(study.stats_inference_sampling).includes("The variance estimate is unbiased"));
 assert(contents(study.stats_inference_sampling).includes("sampling_means.svg"));
 assert(contents(study.stats_inference_pooling).includes("A larger sample supplies more degrees of freedom"));
 assert(contents(study.stats_inference_pooling).includes("pooling_weights.svg"));
 assert(contents(study.stats_inference_normal).includes("Reversing the order reverses"));
});


test("A4 self-checks are specific to each statistical method",()=>{
 const checks=Object.values(studySource).map(l=>l.revision.checks);assert.equal(new Set(checks).size,12);
 assert(studySource.stats_inference_sampling.revision.checks.includes("unbiased variance"));
 assert(!studySource.stats_inference_sampling.revision.checks.includes("hypotheses"));
 assert(studySource.stats_inference_paired.revision.checks.includes("signed difference"));
 assert(studySource.stats_inference_intervals.revision.checks.includes("repeated-sampling coverage"));
});


test("source questions retain their condition without repeated generic checking instructions",()=>{
 for(const l of Object.values(studySource))for(const b of [...l.sections.flatMap(s=>s.blocks as {kind:string;prompt?:string}[]),...l.extraPractice])if(b.kind==="check"&&"prompt"in b)assert(!b.prompt?.includes("Check after completing the full solution"));
});
