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
import study from "../content/original/9231-fp2/differentiation-study-v1.json";
import edition from "../content/original/9231-fp2/differentiation-learning-v1.json";
import report from "../content/original/9231-fp2/differentiation-learning-v1-verification.json";
const p=contentPackage("9231-fp2-differentiation", "1.1.0");
const answers=(fs:ExactField[])=>Object.fromEntries(fs.map(f=>[f.key,Array.isArray(f.expected)?f.expected.join(";"):f.expected]));
const check=(lid:string,id:string,a:Record<string,string>)=>gradeStudyCheck("fp2_differentiation_"+lid,"fp2-differentiation-v1-"+id,a,p.version);

test("owner Differentiation preserves all 77 authored questions, six routes and historical versions",()=>{
 const old=contentPackage(p.key,"1.0.1");assert.equal(p.version,"1.1.0");assert.equal(p.lessons.length,9);assert.equal(p.questions.length,131);
 assert.deepEqual(p.questions.filter(q=>q.collection==="exam"),old.questions.filter(q=>q.collection==="exam"));assert.deepEqual(p.assets,old.assets);assert.equal(edition.retiredQuestions.length,48);assert(edition.preserveRetiredProgress);
 assert.equal(bankRevision(p.key,p.version)!.changed.size,54);assert.equal(bankRevision(p.key,p.version)!.retired!.size,48);assert(packageAncestors(p).some(q=>q.version==="1.0.1"));
 for(const l of old.lessons){assert(p.lessons.some(q=>q.id===l.id&&q.key===l.key));assert(studyLayout(l.id,"1.0.1"));}
 assert.equal(report.workedExamples,29);assert.equal(report.independentlyCheckedSourceExamples.length,29);assert.equal(report.independentlyCheckedSourceExercises.length,76);assert.equal(report.independentFreshChecks.length,54);assert(report.independentFreshChecks.every(q=>q.verified.length));
 assert.equal(createHash("sha256").update(readFileSync("content/original/9231-fp2/differentiation-source-v1.md")).digest("hex"),edition.sourceMarkdownSha256);
});

test("all 85 source checks accept the complete key, reject wrong/omitted data, and load their full solution",()=>{
 let count=0;
 for(const[lid,l]of Object.entries(study)){
  const checks=[...l.sections.flatMap(s=>s.blocks),...l.extraPractice].filter(b=>b.kind==="check");
  assert.equal(checks.length,lid.endsWith("mixed")?13:9,lid);
  for(const raw of checks){if(raw.kind!=="check")continue;count++;const b=raw as unknown as {id:string;fields:ExactField[];hint:string;solution:string},good=answers(b.fields);
   assert.equal(gradeStudyCheck(lid,b.id,good,p.version)?.status,"correct",b.id+" "+JSON.stringify(good));
   for(const f of b.fields){const missing={...good};delete missing[f.key];assert.equal(gradeStudyCheck(lid,b.id,missing,p.version)?.status,"format",b.id+" "+f.key);const wrong=f.type==="choice"?Object.keys(f.options!).find(k=>k!==f.expected)!:"999";assert.notEqual(gradeStudyCheck(lid,b.id,{...good,[f.key]:wrong},p.version)?.status,"correct",b.id);}
   assert(studyCheckSolution(lid,b.id,p.version),b.id);assert(b.hint.length>30&&b.solution.length>30);
  }
  const dto=studyLayout(lid,p.version)!;assert(!JSON.stringify(dto).includes('"expected"'));assert(!JSON.stringify(dto).includes('"retry"'));assert(studyRevision(lid,p.version));assert.equal(l.glossary.length,5);
  for(const e of l.examples)assert(e.solution.length>=3,e.title);
 }
 assert.equal(count,85);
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
 const media=JSON.parse(readFileSync("content/original/9231-fp2/differentiation-owner-verification-v1.json","utf8"));assert.equal(media.illustrations.length,18);assert.equal(media.illustrations.flatMap((r:{files:unknown[]})=>r.files).length,20);
 for(const row of media.illustrations)for(const f of row.files){const raw=readFileSync("public"+f.src,"utf8");assert.equal(createHash("sha256").update(raw).digest("hex"),f.sha256);assert(!/<(?:image|script|foreignObject)\b/i.test(raw));assert(text.includes(f.src));assert(renderContent('<img src="'+f.src+'" alt="Graph">').includes(f.src));}
 for(const url of ["/assets/study/9231/fp2-differentiation-v1/../secret.svg","/assets/study/9231/fp2-differentiation-v1/example.svg?private=1","https://example.test/graph.svg"])assert(!renderContent('<img src="'+url+'" alt="Invalid">').includes('<img'));
});

test("natural exact gradients, implicit rational expressions, equations and strict domains work",()=>{
 assert.equal(check("implicit","l01-your-turn-1",{gradient:"-1",tangent:"y = 4 - x"})?.status,"correct");
 assert.equal(check("implicit","l01-your-turn-2",{factor:"-y/(2*y^2+x)",lhs:"4"})?.status,"correct");
 assert.equal(check("implicit","l01-practice-1",{gradient:"-e^2"})?.status,"correct");
 assert.equal(check("implicit","l01-practice-1",{gradient:"-7.39"})?.status,"retry");
 assert.equal(check("inverse_functions","l05-your-turn-2",{first:"1/(2*x*(1-x))",domain:"0 < x < 1"})?.status,"correct");
 assert.notEqual(check("inverse_functions","l05-your-turn-2",{first:"1/(2*x*(1-x))",domain:"0 <= x <= 1"})?.status,"correct");
 assert.equal(check("maclaurin","l06-practice-5",{polynomial:"3*x+9*x^3/2+81*x^5/40",estimate:"0.305"})?.status,"correct");
 assert.notEqual(check("maclaurin","l06-practice-5",{polynomial:"3*x+9*x^3/2+81*x^5/40",estimate:"0.304"})?.status,"correct");
});

test("each lesson keeps full source working, visible geometry, a single interactive Stop and Think and an A4",()=>{
 for(const[lid,l]of Object.entries(study)){
  const blocks=l.sections.flatMap(s=>s.blocks);assert.equal(blocks.filter(b=>b.kind==="check"&&b.title==="Stop and Think").length,1);assert(!blocks.some(b=>b.kind==="text"&&b.title==="Stop and Think"));
  assert(blocks.some(b=>b.kind==="text"&&b.html?.includes("<img")),lid);assert(l.revision.body.includes("<img"),lid);assert(l.description.length<=160);
  assert(!l.examples.some(e=>e.solution.some(s=>s.includes("<img"))));
 }
});


test("five reviewed source graph viewports include the outer annotation strokes",()=>{
 for(const stem of ["implicit_stationary","implicit_tangent","mac_product","mixed_param","param_log"]){
  const svg=readFileSync("public/assets/study/9231/fp2-differentiation-v1/"+stem+".svg","utf8");const box=svg.match(/viewBox="([^"]+)"/)![1].split(/\s+/).map(Number);assert.equal(box[0],-2);assert.equal(box[1],-2);
 }
});


test("A4 worked examples name the same functions as their native graph",()=>{
 const rows=[
  [study.fp2_differentiation_geometry,"x^2+2xy+3y^2=2","implicit_stationary.svg"],
  [study.fp2_differentiation_parametric,String.raw`x=\sin t`,"param_trig.svg"],
  [study.fp2_differentiation_inverse_functions,String.raw`y=\cosh^{-1}x`,"inverse_hyp.svg"],
  [study.fp2_differentiation_maclaurin,String.raw`f=\cosh2x`,"mac_cosh.svg"],
  [study.fp2_differentiation_mixed,"x^2+2xy+4y^2=12","mixed_implicit.svg"],
 ] as const;
 for(const[l,formula,figure]of rows){assert(l.revision.body.includes(formula),formula);assert(l.revision.body.includes(figure),figure);}
});
