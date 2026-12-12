import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {createHash} from 'node:crypto';
import original from '../content/original/9231-fp1/induction-v1.json';import notation from '../content/original/9231-fp1/induction-curriculum-revision.json';import edition from '../content/original/9231-fp1/induction-learning-v2.json';import study from '../content/original/9231-fp1/induction-study-v2.json';import report from '../content/original/9231-fp1/induction-learning-v2-verification.json';
import {reviseQuestionBank} from '../src/lib/content-package-revision';import {contentPackage,contentPackageVersions,packageTopic,questionPackageVersion} from '../src/lib/content-package-content';import {gradeStudyCheck,studyLayout,studyRevision,studyCheckSolution} from '../src/lib/authored-study';import {type ExactField} from '../src/lib/exact-answer';import {gradeSquare,squarePublicLesson,usesWrittenPractice} from '../src/lib/square-content';import {renderContent} from '../src/lib/content';
const baseline=reviseQuestionBank(original,notation).current,p=contentPackage('9231-fp1-induction', '1.1.0');type Check={kind:'check';id:string;prompt:string;fields:ExactField[];solution:string};
const forms=(raw:unknown):Check[]=>{const l=raw as {sections:{blocks:{kind:string}[]}[];extraPractice:Check[]};return [...l.sections.flatMap(s=>s.blocks.filter(b=>b.kind==='check').map(b=>b as Check)),...l.extraPractice];};const answer=(f:ExactField)=>Array.isArray(f.expected)?f.expected.join(';'):f.expected;
test('Induction owner v2 retains all 30 authored exam objects and the previous releases and their successors',()=>{
 assert.equal(p.version,'1.1.0');assert.equal(p.lessons.length,8);assert.equal(p.questions.length,78);assert.equal(edition.retiredQuestions.length,40);assert(edition.preserveRetiredProgress);
 assert.deepEqual(contentPackage(p.key,'1.0.4'),baseline);assert.equal(contentPackage(p.key,'1.0.3').version,'1.0.3');assert.deepEqual(contentPackageVersions(p.key).map(p=>p.version),['1.2.1','1.2.0','1.1.0','1.0.4','1.0.3']);
 assert.deepEqual(p.questions.filter(q=>q.collection==='exam'),baseline.questions.filter(q=>q.collection==='exam'));
 for(const l of baseline.lessons){assert(p.lessons.some(v=>v.id===l.id&&v.key===l.key));assert(studyLayout(l.id,'1.0.4'));}
 for(const q of baseline.questions.filter(q=>q.collection==='exam'))assert.equal(questionPackageVersion(p,q.id),questionPackageVersion(baseline,q.id));
 assert.equal(createHash('sha256').update(readFileSync('content/original/9231-fp1/induction-source-v2.md')).digest('hex'),edition.sourceMarkdownSha256);
});
test('all 74 source checkpoints accept complete algebra and reject wrong or omitted entries, with complete separately available solutions',()=>{
 let count=0,examples=0;
 for(const [id,l]of Object.entries(study)){
 assert(l.description.length<=160,id);examples+=l.examples.length;assert.equal(studyLayout(id)!.examples.length,l.examples.length);const publicText=JSON.stringify(squarePublicLesson(packageTopic(id)!));assert(!publicText.includes('"expected"'));assert(!publicText.includes('katex-error'));
 for(const form of forms(l)){count++;const answers=Object.fromEntries(form.fields.map(f=>[f.key,answer(f)]));assert.equal(gradeStudyCheck(id,form.id,answers)?.status,'correct',form.id+JSON.stringify(answers));
 for(const f of form.fields){const wrong=f.type==='choice'?Object.keys(f.options??{}).find(k=>k!==f.expected)!:'999';assert.notEqual(gradeStudyCheck(id,form.id,{...answers,[f.key]:wrong})?.status,'correct',form.id+'/'+f.key);const missing={...answers};delete missing[f.key];assert.equal(gradeStudyCheck(id,form.id,missing)?.status,'format');}
 const help=studyCheckSolution(id,form.id,edition.version);assert(help&&!help.includes('katex-error'),form.id);assert.equal(studyCheckSolution(id,form.id,'1.0.4'),undefined);assert(!/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(form.prompt));
 }
 for(const e of l.examples)for(const raw of [e.question,...e.solution])assert(!renderContent(raw).includes('katex-error'),id+e.title);
 for(const raw of Object.values(studyRevision(id)!))assert(!raw.includes('katex-error'),id+' A4');
 }
 assert.equal(count,74);assert.equal(examples,24);assert.equal(report.coverage.length,66);assert.equal(report.independentPractice,50);
});
test('48 fresh practice checks support complete written proofs and preserve paired review families',()=>{
 for(const l of p.lessons){const qs=p.questions.filter(q=>q.lesson===l.key&&q.collection!=='exam');assert.equal(qs.length,6);
 for(const q of qs){const answers=Object.fromEntries(q.fields.map(f=>[f.key,answer(f)]));assert(gradeSquare({...q,provenance:undefined},answers).correct,q.id);assert(usesWrittenPractice(q));assert(squarePublicLesson(packageTopic(l.id)!).questions.find(v=>v.uid===q.id)?.manual);
 for(const raw of[q.prompt_html,q.answer_html,q.solution_html,q.hint_html]){assert(!renderContent(raw).includes('katex-error'),q.id);assert(!/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(raw));}
 for(const stage of['Base case','Inductive hypothesis','Inductive step','Conclusion'])assert(q.solution_html.includes(stage),q.id+' '+stage);
 const peer=qs.find(v=>v.id!==q.id&&v.family_uid===q.family_uid)!;assert(peer);assert.notEqual(peer.prompt_html,q.prompt_html);assert.notDeepEqual(peer.fields,q.fields);
 }
 }
});
test('v2 removes the superseded inequality tasks while keeping the owner recurrence-bounds emphasis',()=>{
 const rows=forms(study.fp1_induction_bounds);assert.equal(rows.length,7);assert.equal(study.fp1_induction_bounds.extraPractice.length,2);
 const source=JSON.stringify(study);for(const removed of['strong induction','2^n&gt;3n+2','n!\\geq 2^{n-1}','n^2\\leq3^n'])assert(!source.includes(removed));
 const initial=forms(study.fp1_induction_principle).find(c=>c.id.endsWith('practice-1'))!;assert.match(initial.prompt,/u_n=4\+3n/);
 assert(report.checks.some(tag=>tag.includes('WE7.1.2')));assert(report.checks.some(tag=>tag.includes('WE7.8.3')));
});
test('matrix naming errata are corrected, source proofs retain every part, and formula diagrams are HTML',()=>{
 assert.equal(report.sourceErrata.length,3);const c=forms(study.fp1_induction_mixed).find(c=>c.id.endsWith('practice-9'))!;assert(!c.solution.includes('A^'));assert(c.solution.includes('B^'));
 const b=forms(study.fp1_induction_matrices).find(c=>c.id.endsWith('practice-6'))!;assert(!b.solution.includes('B^kA'));assert(b.solution.includes('B^kB'));
 const mixed=forms(study.fp1_induction_mixed).find(c=>c.id.endsWith('practice-7'))!;for(const part of['(a)','(b)','(c)','(d)'])assert(mixed.prompt.includes(part));assert(mixed.fields.some(f=>f.expected==='3628080'));
 const source=JSON.stringify(study);assert(source.includes('<table>'));assert(!source.includes('.png'));assert(!source.includes('.jpg'));assert.equal(report.diagrams.formulaDiagramsAsHtml,2);assert.equal(report.diagrams.svgAssets,1);
 const a=report.diagrams.assets[0],raw=readFileSync('public'+a.src,'utf8');assert(!/<(?:image|script|foreignObject)\b/.test(raw));assert.equal(createHash('sha256').update(raw).digest('hex'),a.sha256);assert(renderContent('<img src="'+a.src+'" alt="Sequence graph">').includes(a.src));
});
