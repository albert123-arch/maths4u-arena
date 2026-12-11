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
import study from"../content/original/9231-fp2/ode-study-v1.json";
import edition from"../content/original/9231-fp2/ode-learning-v1.json";
import report from"../content/original/9231-fp2/ode-learning-v1-verification.json";
const p=contentPackage("9231-fp2-ode", "1.1.0");
const answers=(fields:ExactField[])=>Object.fromEntries(fields.map(f=>[f.key,Array.isArray(f.expected)?f.expected.join(";"):f.expected]));
test("Differential Equations owner edition preserves the complete authored bank and historical lesson routes",()=>{
 assert.equal(p.version,"1.1.0");assert.equal(p.lessons.length,12);assert.equal(p.questions.length,141);assert.equal(edition.retiredQuestions.length,40);assert(edition.preserveRetiredProgress);
 const old=contentPackage(p.key,"1.0.1"),exams=old.questions.filter(q=>q.collection==="exam");assert.deepEqual(p.questions.filter(q=>q.collection==="exam"),exams);assert.deepEqual(p.assets,old.assets);assert.equal(exams.length,69);assert.equal(exams.reduce((n,q)=>n+q.parts.length,0),135);assert.equal(exams.reduce((n,q)=>n+q.marks,0),655);assert.equal(p.assets?.length??0,0);
 for(const l of old.lessons){assert(p.lessons.some(q=>q.id===l.id&&q.key===l.key));assert(studyLayout(l.id,old.version));}
 assert.equal(bankRevision(p.key,p.version)?.changed.size,72);assert.equal(report.workedExamples,40);assert.equal(report.independentFreshChecks.length,72);assert.equal(report.independentlyCheckedSourceExamples.length,40);assert.equal(report.yourTurn,24);assert.equal(report.independentPractice,78);assert.equal(report.stopAndThink,12);assert.equal(report.sourceErrata.length,5);assert(report.independentlyCheckedSourceExercises.length>=102);
 assert.equal(createHash("sha256").update(readFileSync("content/original/9231-fp2/ode-source-v1.md")).digest("hex"),edition.sourceMarkdownSha256);
});
test("all 114 source checkpoints accept complete keys, reject missing/wrong fields and reveal the matching worked solution",()=>{
 let count=0;
 for(const[lid,l]of Object.entries(study)){
  const checks=[...l.sections.flatMap(s=>s.blocks),...l.extraPractice].filter(b=>b.kind==="check");
  for(const b of checks){if(b.kind!=="check")continue;count++;const fs=b.fields as ExactField[],good=answers(fs);
   assert.equal(gradeStudyCheck(lid,b.id!,good,p.version)?.status,"correct",b.id);
   for(const f of fs){const missing={...good};delete missing[f.key];assert.equal(gradeStudyCheck(lid,b.id!,missing,p.version)?.status,"format",b.id);assert.notEqual(gradeStudyCheck(lid,b.id!,{...good,[f.key]:"999"},p.version)?.status,"correct",b.id);}
   const solution=studyCheckSolution(lid,b.id!,p.version);assert(solution,b.id);assert(!solution.includes("katex-error"),b.id);
  }
  const dto=studyLayout(lid,p.version)!;assert(!JSON.stringify(dto).includes('"expected"'));assert(!JSON.stringify(dto).includes('"retry"'));assert(studyRevision(lid,p.version));assert.equal(l.glossary.length,5);
  for(const e of l.examples)assert(!renderContent(e.question+e.solution.join("")).includes("katex-error"),e.title);
 }
 assert.equal(count,114);
});
test("72 fresh practice and review tasks have complete grading, matching help and review-family selection",()=>{
 for(const q of p.questions.filter(q=>q.collection!=="exam")){
  const good=answers(q.fields as ExactField[]),task={...q,provenance:undefined};assert(gradeSquare(task,good).correct,q.id);
  for(const f of q.fields){const missing={...good};delete missing[f.key];assert(!gradeSquare(task,missing).correct,q.id);assert(!gradeSquare(task,{...good,[f.key]:"999"}).correct,q.id);}
  for(const h of[q.prompt_html,q.answer_html,squareHelp(task,"hint"),squareHelp(task,"solution")]){assert(!renderContent(h).includes("katex-error"),q.id+" "+renderContent(h).match(/katex-error[\s\S]{0,400}/));assert(!/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(h),q.id);}
  if(/solve|derive/i.test(q.prompt_html))assert(usesWrittenPractice(q),q.id);
 }
 for(const l of p.lessons){const dto=squarePublicLesson(packageTopic(l.id,p.version)!);assert.equal(dto.questions.filter(q=>q.collection!=="exam").length,6);
  const first=dto.questions.find(q=>q.collection==="short")!,snapshot=squareSnapshot([{eventKey:"weak",uid:first.uid,family:first.family,correct:false,helpUsed:false,at:1000}]);assert.equal(nextSquareReview(dto.questions,snapshot,1000)[0].collection,"variant");

 }
});
test("all source geometry is local SVG; every formula and table is accessible HTML and KaTeX",()=>{
 const media=JSON.parse(readFileSync("content/original/9231-fp2/ode-owner-verification-v1.json","utf8"));assert.equal(media.illustrations.length,34);assert.equal(media.illustrations.filter((x:{presentation:string})=>x.presentation==="html-katex").length,5);
 const text=JSON.stringify(study);assert(text.includes("<table>"));for(const f of ["if_flow","trig_cycle","trial_flow","dependent_flow","decision_tree"])assert(!text.includes(f+".svg"));assert(!text.includes("{width="));assert(!text.includes("OWNERMATH"));
 for(const row of media.illustrations)for(const f of row.files){const raw=readFileSync("public"+f.src,"utf8");assert.equal(createHash("sha256").update(raw).digest("hex"),f.sha256);assert(!/<(?:image|script|foreignObject)\b/i.test(raw));assert(renderContent('<img src="'+f.src+'" alt="Geometry">').includes(f.src));assert(text.includes(f.src),f.src);}
 for(const url of["/assets/study/9231/fp2-ode-v1/../secret.svg","/assets/study/9231/fp2-ode-v1/graph.svg?private=1","https://elsewhere.example/figure.svg"]){assert(!renderContent('<img src="'+url+'" alt="Invalid">').includes('<img'),url);}
});

test("ODE branches, logarithmic times and exact endpoint constants accept natural labelled answers",()=>{
 const check=(lesson:string,id:string,values:Record<string,string>)=>gradeStudyCheck("fp2_ode_"+lesson,"fp2-ode-v1-"+id,values,p.version);
 assert.equal(check("models","l08-your-turn-1",{equilibrium:"20",C:"40",time:"4ln(4)"})?.status,"correct");
 const original=study.fp2_ode_substitutions as unknown as {sections:{blocks:{kind:string;id?:string;fields?:ExactField[]}[]}[]};
 const endpoint=original.sections.flatMap(s=>s.blocks).find(b=>b.kind==="check"&&b.id==="fp2-ode-v1-l09-your-turn-1")!;
 assert.equal(check("substitutions","l09-your-turn-1",{C:"4",lower:"exp(-2)",domain:String(endpoint.fields![2].expected)})?.status,"correct");
 const source=readFileSync("content/original/9231-fp2/ode-source-v1.md","utf8");assert(source.includes(String.raw`\frac{1}{\tan{\left(x \right)}}`));
 const current=JSON.stringify(study);assert(current.includes(String.raw`\\cot x`));assert(!current.includes(String.raw`x - 2\\,y`));
});

test("fractional exponential endpoints and SVG viewports remain exact and uncut",()=>{
 const q={...p.questions.find(q=>q.id==="M4U-9231-ODE-V2-L09-V03")!,provenance:undefined};
 for(const lower of ["exp(-9/2)","e^(-9/2)","1/exp(9/2)","exp(-4.5)"])assert(gradeSquare(q,{C:"9",lower}).correct,lower);
 assert(!gradeSquare(q,{C:"9",lower:"exp(9/2)"}).correct);
 for(const [name,height]of [["bounded_mode",177.71625],["conditions_tangent",177.71625],["singular_bound",176.08025]] as const){const raw=readFileSync("public/assets/study/9231/fp2-ode-v1/"+name+".svg","utf8"),box=raw.match(/viewBox="([^"]+)"/)![1].split(/\s+/).map(Number);assert(box[1]<=-1&&box[1]+box[3]>=height+1);}
});

test("mixed-lesson formula-reference tables retain every case without narrow columns",()=>{
 const text=JSON.stringify(study.fp2_ode_mixed);assert(text.includes("Roots and CF"));assert(text.includes("RHS and Standard initial trial"));
 for(const label of ["First-order root","Distinct real","Repeated root","Complex conjugates","Degree","When a trial overlaps"])assert(text.includes(label),label);
});

test("reviewed ODE display removes unit coefficients and nested negative signs without altering keys",()=>{
 const q=p.questions.find(q=>q.id==="M4U-9231-ODE-V2-L06-V01")!;assert(q.prompt_html.includes("e^{1x}"));
 const visible=renderContent(q.prompt_html+q.solution_html);assert(!visible.includes("e^{1x}"));assert(!visible.includes("+(1)"));assert(!visible.includes("-(-2)"));
 const old=contentPackage(p.key,"1.0.1");assert.deepEqual(p.questions.filter(q=>q.collection==="exam"),old.questions.filter(q=>q.collection==="exam"));
});

test("Stop and Think uses one real interactive card per lesson, without duplicate empty headings",()=>{
 for(const raw of Object.values(study)){const l=raw as unknown as {sections:{blocks:{kind:string;title?:string}[]}[]};const blocks=l.sections.flatMap(s=>s.blocks);assert.equal(blocks.filter(b=>b.kind==="check"&&b.title==="Stop and Think").length,1);assert(!blocks.some(b=>b.kind==="text"&&b.title==="Stop and Think"));}
});
