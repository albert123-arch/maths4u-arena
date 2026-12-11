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
import study from "../content/original/9231-statistics/crv-study-v1.json";
import edition from "../content/original/9231-statistics/crv-learning-v1.json";
import report from "../content/original/9231-statistics/crv-learning-v1-verification.json";
const p=contentPackage("9231-stats-crv", "1.1.0");
const answers=(fs:ExactField[])=>Object.fromEntries(fs.map(f=>[f.key,Array.isArray(f.expected)?f.expected.join(";"):f.expected]));
const check=(lid:string,id:string,a:Record<string,string>)=>gradeStudyCheck("stats_crv_"+lid,"fs-crv-v1-"+id,a,p.version);

test("owner Continuous random variables preserves all 38 authored questions, five routes and historical versions",()=>{
 const old=contentPackage(p.key,"1.0.2");assert.equal(p.version,"1.1.0");assert.equal(p.lessons.length,10);assert.equal(p.questions.length,98);
 assert.deepEqual(p.questions.filter(q=>q.collection==="exam"),old.questions.filter(q=>q.collection==="exam"));assert.deepEqual(p.assets,old.assets);assert.equal(edition.retiredQuestions.length,40);assert(edition.preserveRetiredProgress);
 assert.equal(bankRevision(p.key,p.version)!.changed.size,60);assert.equal(bankRevision(p.key,p.version)!.retired!.size,40);assert(packageAncestors(p).some(q=>q.version==="1.0.2"));
 for(const l of old.lessons){assert(p.lessons.some(q=>q.id===l.id&&q.key===l.key));assert(studyLayout(l.id,"1.0.2"));}
 assert.equal(report.workedExamples,39);assert.equal(report.independentlyVerifiedWorkedExamples.length,39);assert.equal(report.independentlyVerifiedSourceExercises.length,86);assert.equal(report.independentFreshChecks.length,60);assert(report.independentFreshChecks.every(q=>q.verified.length));
 assert.equal(createHash("sha256").update(readFileSync("content/original/9231-statistics/crv-source-v1.md")).digest("hex"),edition.sourceMarkdownSha256);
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
  const dto=studyLayout(lid,p.version)!;assert(!JSON.stringify(dto).includes('"expected"'));assert(!JSON.stringify(dto).includes('"retry"'));assert(studyRevision(lid,p.version));assert.equal(l.glossary.length,5);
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
 const media=JSON.parse(readFileSync("content/original/9231-statistics/crv-owner-verification-v1.json","utf8"));assert.equal(media.illustrations.length,41);assert.equal(media.illustrations.flatMap((r:{files:unknown[]})=>r.files).length,46);
 for(const row of media.illustrations)for(const f of row.files){const raw=readFileSync("public"+f.src,"utf8");assert.equal(createHash("sha256").update(raw).digest("hex"),f.sha256);assert(!/<(?:image|script|foreignObject)\b/i.test(raw));assert(text.includes(f.src));assert(renderContent('<img src="'+f.src+'" alt="Graph">').includes(f.src));}
 for(const url of ["/assets/study/9231/fp2-differentiation-v1/../secret.svg","/assets/study/9231/fp2-differentiation-v1/example.svg?private=1","https://example.test/graph.svg"])assert(!renderContent('<img src="'+url+'" alt="Invalid">').includes('<img'));
});


test("exact expressions and 3 significant figures work when permitted, while exact-only demands remain exact",()=>{
 const a=check("infinite","l06-your-turn-1",{k:"2",probability:"1-e^(-1)",median:"ln(2)/2"});assert.equal(a?.status,"correct");
 assert.equal(check("infinite","l06-your-turn-1",{k:"2",probability:"0.632",median:"ln(2)/2"})?.status,"correct");
 assert.notEqual(check("infinite","l06-your-turn-1",{k:"2",probability:"0.631",median:"ln(2)/2"})?.status,"correct");
 assert.notEqual(check("infinite","l06-your-turn-1",{k:"2",probability:"0.632",median:"0.347"})?.status,"correct");
 assert.equal(check("infinite","l06-practice-2",{variance:"2/9",median:"2^(1/4)"})?.status,"correct");
 assert.equal(check("infinite","l06-practice-2",{variance:"0.222",median:"1.19"})?.status,"correct");
 assert.equal(check("decreasing","l08-your-turn-2",{support:"1/3 <= y <= 1",density:"1/(2y^2)"})?.status,"correct");
 assert.notEqual(check("decreasing","l08-your-turn-2",{support:"1/3 <= y <= 1",density:"-1/(2y^2)"})?.status,"correct");
 assert.equal(check("mixed","l10-practice-12",{tail:"0.5625",expectation:"1/3+ln(2)/6",breakpoint:"1/2",first:"(8y^2+2y-1)/(12y^2)",last:"(4y-1)/(3y)"})?.status,"correct");
});
test("all ten lessons retain visible geometry, complete solutions, a single Stop and Think and A4",()=>{
 for(const[lid,l]of Object.entries(study)){
  const blocks=l.sections.flatMap(s=>s.blocks);assert.equal(blocks.filter(b=>b.kind==="check"&&b.title==="Stop and Think").length,1);assert(!blocks.some(b=>b.kind==="text"&&b.title==="Stop and Think"));
  assert(blocks.some(b=>b.kind==="text"&&b.html?.includes("<img")),lid);assert(l.revision.body.includes("<img"),lid);assert(l.description.length<=160);
  assert(!l.examples.some(e=>e.solution.some(s=>s.includes("<img"))));
 }
 assert(study.stats_crv_quantiles.examples.some(e=>e.solution.some(s=>s.includes("1.30"))));
 assert.equal(packageAncestors(p).map(p=>p.version).join(","),"1.0.2,1.0.1");
 const previous=contentPackage(p.key,"1.0.2");for(const q of previous.questions.filter(q=>q.collection==="exam"))assert.equal(p.questions.find(t=>t.id===q.id)?.solution_html,q.solution_html);
});

test("A4 examples identify exactly the probability models in their diagrams",()=>{
 const pairs=[
  [study.stats_crv_density,"normalise_area.svg",String.raw`k(x+2)`],
  [study.stats_crv_piecewise_pdf,"split_probability.svg",String.raw`\frac{2x}{13}`],
  [study.stats_crv_cdf,"cdf_plateau.svg",String.raw`\frac{3x-7}{8}`],
  [study.stats_crv_quantiles,"quantile_branches.svg",String.raw`Q_3=\frac94`],
  [study.stats_crv_moments,"weighted_expectation",String.raw`A=\pi R^2`],
  [study.stats_crv_monotone,"affine_increasing",String.raw`Y=3X-2`],
  [study.stats_crv_decreasing,"reciprocal_event.svg",String.raw`\frac{3x^2}{7}`],
  [study.stats_crv_mixed,"mixed_transformed.svg",String.raw`\frac1{6\sqrt y}`],
 ] as const;
 for(const[l,figure,model]of pairs){assert(l.revision.body.includes(figure),figure);assert(l.revision.body.includes(model),model);}
});
