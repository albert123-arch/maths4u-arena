import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync,existsSync} from "node:fs";
import {contentPackage,packageTopic,packageAncestors,packageQuestions} from "../src/lib/content-package-content";
import {gradeStudyCheck,studyLayout,studyCheckSolution,studyRevision} from "../src/lib/authored-study";
import {gradeSquare,squarePublicLesson,squareHelp,squareMarkingRows} from "../src/lib/square-content";
import {renderContent} from "../src/lib/content";
import type {ExactField} from "../src/lib/exact-answer";
import type {PackageQuestion} from "../src/lib/content-package-schema";
type Check={kind:string;id:string;fields:ExactField[]};
type SourceLesson={extraPractice?:Check[];sections:{blocks:Check[]}[];examples:unknown[];glossary:unknown[]};
const root="content/original/9231-mechanics/";
const answers=(fields:ExactField[])=>Object.fromEntries(fields.map(f=>[f.key,Array.isArray(f.expected)?f.expected.join(";"):f.expected]));
for(const chapter of ["projectiles","equilibrium"]){
 if(!existsSync(root+chapter+"-learning-v1.json"))continue;
 const e=JSON.parse(readFileSync(root+chapter+"-learning-v1.json","utf8")) as {questions:PackageQuestion[];retiredQuestions:string[]};
 const r=JSON.parse(readFileSync(root+chapter+"-owner-verification-v1.json","utf8"));
 const rawStudy=JSON.parse(readFileSync(root+chapter+"-study-v1.json","utf8")) as Record<string,SourceLesson>;
 const p=contentPackage("9231-mechanics-"+chapter),old=packageAncestors(p).at(-1)!;
 test(chapter+": all earlier questions, IDs, historical lessons and exact progress aliases retained",()=>{
  assert.equal(p.questions.length,r.totalQuestionCount);assert.equal(e.questions.length,r.newQuestionCount);assert.equal(e.retiredQuestions.length,0);
  // The first learning edition added practice. The later patch corrected
  // two worked solutions only, independently verified in course-audit-9231.
  const learning=chapter==="projectiles"?contentPackage(p.key,"1.1.0"):p;
  for(const q of old.questions)assert.deepEqual(learning.questions.find(x=>x.id===q.id),q,q.id);
  for(const q of learning.questions){
   const current=p.questions.find(x=>x.id===q.id);
   assert(current,q.id);
   if(q.id==="prj9231-short-019"||q.id==="prj9231-written-010"){
    assert.notEqual(current.solution_html,q.solution_html);
    assert.deepEqual({...current,solution_html:q.solution_html},q,q.id);
   }else assert.deepEqual(current,q,q.id);
  }
  for(const l of old.lessons){assert(p.lessons.some(x=>x.id===l.id&&x.key===l.key));assert(studyLayout(l.id,old.version));}
 });
 test(chapter+": every completed lesson check, separate solution, A4 and hidden-key DTO",()=>{
  for(const l of p.lessons){const raw=rawStudy[l.id];const checks=raw.sections.flatMap(s=>s.blocks).filter(b=>b.kind==="check"&&b.id.startsWith("fm-"+chapter+"-v1-"));if(!checks.length)continue;
   const layout=studyLayout(l.id,p.version)!;assert(layout);assert(studyRevision(l.id,p.version));assert(!/"(?:expected|retry|parameters)"\s*:/.test(JSON.stringify(layout)),l.id);
   assert.equal(checks.length,3);checks.push(...raw.extraPractice??[]);assert(raw.examples.length>=3);assert(raw.glossary.length>=5);
   for(const c of checks){const a=answers(c.fields);assert.equal(gradeStudyCheck(l.id,c.id,a,p.version)?.status,"correct",c.id);const solution=studyCheckSolution(l.id,c.id,p.version)!;assert(solution.length>20);assert(!solution.includes("katex-error"),c.id+" hidden solution");for(const f of c.fields){const missing={...a};delete missing[f.key];assert.notEqual(gradeStudyCheck(l.id,c.id,missing,p.version)?.status,"correct",c.id);const wrong=f.type==="choice"?Object.keys(f.options!).find(k=>k!==f.expected)!:"999";assert.notEqual(gradeStudyCheck(l.id,c.id,{...a,[f.key]:wrong},p.version)?.status,"correct",c.id);}}
   const content=JSON.stringify(squarePublicLesson(packageTopic(l.id,p.version)!));assert(!content.includes('"expected"'));assert(!content.includes("katex-error"),l.id);assert(layout.study.sections.some(section=>section.blocks.some(block=>"html"in block&&block.html.includes("<img"))),l.id+" actual SVG must survive sanitisation");
  }
 });
 test(chapter+": complete new-bank keys, wrong/missing responses, multipart manual marking and rendered options",()=>{
  for(const raw of e.questions){const q={...raw,provenance:undefined};assert.equal(squareMarkingRows(q).reduce((n,c)=>n+c.marks,0),q.marks,q.id);
   for(const text of [q.prompt_html,q.hint_html,q.solution_html,q.answer_html,...q.fields.flatMap(f=>Object.values(f.options??{})),...q.parts.flatMap(p=>p.marking_criteria.map(c=>c.description_html))])assert(!renderContent(String(text)).includes("katex-error"),q.id+" "+text);
   if(!q.fields.length){assert.equal(q.collection,"exam");assert(!gradeSquare(q,{}).valid);continue;}
   const a=answers(q.fields);const g=gradeSquare(q,a);assert(g.correct,q.id+" "+JSON.stringify(g));for(const f of q.fields){const missing={...a};delete missing[f.key];assert(!gradeSquare(q,missing).correct,q.id);assert(!gradeSquare(q,{...a,[f.key]:f.type==="choice"?Object.keys(f.options!).find(k=>k!==f.expected)!:"999"}).correct,q.id);}
   assert(squareHelp(q,"hint").length>10);assert(squareHelp(q,"solution").length>15);
   for(const f of q.fields.filter(f=>f.options)){const options=Object.values(f.options!).map(s=>renderContent(s));assert.equal(new Set(options).size,options.length,q.id+" option collision");}
  }
 });
}

test("reviewed mechanics SVG paths survive rendering without widening private/external image access",()=>{
 assert(renderContent('<img src="/assets/study/9231-mechanics/projectiles-v1/01-components.svg" alt="Components">').includes('<img'));
 assert(renderContent('<img src="/assets/study/9231-mechanics/equilibrium-v1/questions/eqb9231-written-001.svg" alt="Force diagram">').includes('<img'));
 for(const src of ['https://example.com/private.svg','/assets/study/9231-mechanics/unknown-v1/test.svg','/assets/study/9231-mechanics/projectiles-v1/../private.svg','/api/exam-archive/assets/private','/assets/study/9231-mechanics/projectiles-v1/01-components.svg?token=x'])assert(!renderContent('<img src="'+src+'" alt="Hidden">').includes('<img'));
});

test("equilibrium figures label the actual supplied radii and an exact fractional width",()=>{const cases={"014":"a","019":"2a","028":"3a","032":"4 cm"};for(const [id,label]of Object.entries(cases)){const svg=readFileSync("public/assets/study/9231-mechanics/equilibrium-v1/questions/eqb9231-written-"+id+".svg","utf8");assert(svg.includes(">"+label+"</text>"));assert(!svg.includes(">r</text>"));}assert(readFileSync("public/assets/study/9231-mechanics/equilibrium-v1/questions/eqb9231-written-045.svg","utf8").includes("⅔ m"));});

test("new mechanics practice leads while retained hybrid tasks keep IDs and link to the required methods",()=>{for(const chapter of["projectiles","equilibrium"]){const p=contentPackage("9231-mechanics-"+chapter),original=packageAncestors(p).at(-1)!,oldIds=new Set(original.questions.map(q=>q.id));for(const lesson of p.lessons){const questions=packageQuestions(lesson.id,p.version)!;assert(!oldIds.has(questions[0].id),lesson.id);assert.equal(questions.length,p.questions.filter(q=>q.lesson===lesson.key).length);const layout=studyLayout(lesson.id,p.version)!;for(const targets of Object.values(layout.study.examPractice?.needs??{}))for(const target of targets)assert(p.lessons.some(l=>l.id===target)||layout.study.related?.some(l=>l.href===target),target);for(const q of original.questions.filter(q=>q.lesson===lesson.key))assert(questions.some(x=>x.id===q.id),q.id);}assert.equal(packageQuestions(original.lessons[0].id,original.version)![0].id,original.questions.find(q=>q.lesson===original.lessons[0].key)!.id);}});


test("owner mechanics solutions lead with worked steps and use exact typeset final results",()=>{
 const q=packageQuestions("fm_projectiles_inverse")!.find(q=>q.id==="prj9231-written-023")!;
 assert(q.answer_html.includes("\\frac"));assert(!q.answer_html.includes("k²"));
 const html=squareHelp(q,"solution");assert(html.startsWith("<h3>Part (a)</h3>"));assert(html.includes("Using"));assert(html.includes('class="katex"'));assert(!html.includes("katex-error"));
 const inequality=packageQuestions("fm_projectiles_constraints")!.find(q=>q.id==="prj9231-written-044")!;assert(inequality.answer_html.includes("\\leq"));
});

test("display-only mechanics typesetting preserves every key and typesets all revealed working and criteria",()=>{
 for(const chapter of ["projectiles","equilibrium"]){const p=contentPackage("9231-mechanics-"+chapter);for(const l of p.lessons)for(const q of packageQuestions(l.id)!){const canonical=p.questions.find(raw=>raw.id===q.id)!;assert.deepEqual(q.fields,canonical.fields);assert.equal(q.marks,canonical.marks);for(const text of [q.answer_html,squareHelp(q,"solution"),...squareMarkingRows(q).map(r=>r.html)])assert(!renderContent(text).includes("katex-error"),q.id);}}
});
