import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {contentPackage,packageQuestions,packageTopic} from '../src/lib/content-package-content';
import {gradeSquare,squarePublicLesson,squareHelp,squareMarkingRows} from '../src/lib/square-content';
import {gradeStudyCheck,studyCheckSolution,studyLayout,studyRevision} from '../src/lib/authored-study';
import {renderContent} from '../src/lib/content';
import {checkMechanicsAnswer} from '../src/lib/mechanics-answer';
import type {MechanicsAnswer} from '../src/lib/mechanics-answer-spec';
import type {ExactField} from '../src/lib/exact-answer';
const root='content/original/9231-mechanics/',p=contentPackage('9231-mechanics-hooke'),old=contentPackage(p.key,'1.0.1');
const edition=JSON.parse(readFileSync(root+'hooke-learning-v2.json','utf8')),studies=JSON.parse(readFileSync(root+'hooke-study-v2.json','utf8'));
const source=JSON.parse(readFileSync('content/packages/hookes-law-9231/practice/questions.json','utf8')).questions;
const answers=(fields:ExactField[])=>Object.fromEntries(fields.map(f=>[f.key,Array.isArray(f.expected)?f.expected.join(';'):f.expected]));
test('Hooke additive edition preserves every legacy identity, question, route and historical study',()=>{
 assert.equal(old.questions.length,63);assert.equal(p.questions.length,63+edition.questions.length);
 for(const q of old.questions)assert.deepEqual(p.questions.find(n=>n.id===q.id),q,q.id);
 for(const l of old.lessons){assert(p.lessons.some(n=>n.id===l.id&&n.key===l.key));assert(studyLayout(l.id,'1.0.1'));}
});
for(const l of edition.lessons.filter((l:{id:string})=>studies[l.id].sections.some((s:{id:string})=>s.id.startsWith('hl9231-')))){
 test(l.id+': all study checks, examples, KaTeX, hidden keys and revision sheet',()=>{
  const raw=studies[l.id],checks=[...raw.sections.flatMap((s:{blocks:unknown[]})=>s.blocks),...raw.extraPractice??[]].filter((b:{kind:string;id:string})=>b.kind==='check'&&b.id.startsWith('hl9231-'));
  assert(checks.length>=10);assert(raw.examples.length>=2);
  for(const c of checks){const a=answers(c.fields);assert.equal(gradeStudyCheck(l.id,c.id,a,p.version)?.status,'correct',c.id);assert(!studyCheckSolution(l.id,c.id,p.version)!.includes('katex-error'));
   for(const f of c.fields){const missing={...a};delete missing[f.key];assert.notEqual(gradeStudyCheck(l.id,c.id,missing,p.version)?.status,'correct');assert.notEqual(gradeStudyCheck(l.id,c.id,{...a,[f.key]:f.type==='choice'?Object.keys(f.options!).find(k=>k!==f.expected)!:'999'},p.version)?.status,'correct');}}
  const dto=squarePublicLesson(packageTopic(l.id)!);assert(!JSON.stringify(dto).includes('"expected"'));assert(!JSON.stringify(dto).includes('katex-error'));assert(studyRevision(l.id,p.version));assert(studyRevision(l.id,p.version)!.body.includes('/assets/study/9231/mechanics/hooke-9231/'),'new revision diagram survives sanitization');assert(JSON.stringify(dto.study).includes('/assets/study/9231/mechanics/hooke-9231/'),'new lesson diagram survives sanitization');
  for(const e of dto.examples){assert(!renderContent(e.question+e.steps?.join('')).includes('katex-error'),e.title);}
  const ids=raw.sections.map((s:{id:string})=>s.id);assert.equal(new Set(ids).size,ids.length);
 });
 test(l.id+': new bank answers, incomplete/wrong inputs, manual marks and rendering',()=>{
  for(const q of packageQuestions(l.id)!.filter(q=>q.id.startsWith('hl9231-'))){
   assert.equal(squareMarkingRows(q).reduce((n,c)=>n+c.marks,0),q.marks,q.id);
   for(const s of [q.prompt_html,q.answer_html,squareHelp(q,'hint'),squareHelp(q,'solution'),...squareMarkingRows(q).map(c=>c.html)])assert(!renderContent(s).includes('katex-error'),q.id+' '+s);
   if(!q.fields.length){assert(renderContent(q.prompt_html).includes('/assets/study/9231/mechanics/hooke-9231/questions/'),'written diagram survives sanitization '+q.id);assert(!gradeSquare({...q,provenance:undefined},{}).valid);continue;}
   const a=answers(q.fields);assert(gradeSquare(q,a).correct,q.id+' '+JSON.stringify(a));
   for(const f of q.fields){const missing={...a};delete missing[f.key];assert(!gradeSquare(q,missing).correct);assert(!gradeSquare(q,{...a,[f.key]:f.type==='choice'?Object.keys(f.options!).find(k=>k!==f.expected)!:'999'}).correct);}
   const raw=source.find((r:{id:string})=>r.id===q.id),v=raw.answer;
   if(raw.mode==='SHORT'&&v.type==='numeric'&&!v.exact_required){const input=v.approx_display.split(' ')[0];assert(gradeSquare(q,{answer:input}).correct,q.id+' rounded '+input);}
   if(v.type==='interval'){const wrong=(v.include_lower?'(':'[')+v.lower_expression+','+v.upper_expression+(v.include_upper?')':']');assert(!gradeSquare(q,{answer:wrong}).correct,q.id+' endpoints');}
  }
 });
}
test('all supplied Hooke checker fixtures use actual native checker; proofs remain manual',()=>{
 const fixtures=JSON.parse(readFileSync('content/packages/hookes-law-9231/qa/answer_checker_cases.json','utf8')).cases;
 for(const c of fixtures){if(c.manual_grading){for(const q of p.questions.filter(q=>q.id.startsWith('hl9231-written')))assert(!gradeSquare({...q,provenance:undefined},{}).valid);continue;}
  const scalar=(expected:string)=>({kind:'scalar' as const,expected,unit:'',precision:'3sf' as const});let spec:MechanicsAnswer;
  if(typeof c.expected==='object')spec={kind:'interval',lower:scalar(c.expected.lower),upper:scalar(c.expected.upper??'inf'),lowerInclusive:c.expected.include_lower,upperInclusive:c.expected.include_upper??false,variable:c.skill==='disc_range'?'omega':'mu'};
  else if(c.domain){const variables=c.domain.split('>')[0].split(',');spec={kind:'formula',expected:c.expected,variables,positive:variables,unit:''};}
  else if(['force_state','taut_boundary'].includes(c.skill))spec={kind:'classification',accepted:c.skill==='taut_boundary'?['natural length','zero extension']:['slack']};
  else spec={...scalar(c.expected),precision:c.precision==='1dp_degrees'?'1dp':'3sf',unit:c.skill==='angle'?'degrees':''};
  for(const value of c.accept)assert(checkMechanicsAnswer(spec,value),c.skill+' accept '+value);
  for(const value of c.reject){let correct=false;try{correct=checkMechanicsAnswer(spec,value);}catch{}assert(!correct,c.skill+' reject '+value);}
 }
});

test('halfway rounding uses exact values and rejects binary-float artefacts',()=>{for(const [expected,good,bad]of[['91/40','2.28','2.27'],['205/2','103','102'],['-91/40','-2.28','-2.27']]){const spec:MechanicsAnswer={kind:'scalar',expected,precision:'3sf',unit:''};assert(checkMechanicsAnswer(spec,good));assert(!checkMechanicsAnswer(spec,bad));}});

test('a final symbolic mass is not mistaken for a metre suffix',()=>{const spec:MechanicsAnswer={kind:'formula',expected:'5*m*g/12',variables:['m','g'],positive:['m','g'],unit:'N'};for(const answer of['(5*g/12)*m','5*m*g/12 N'])assert(checkMechanicsAnswer(spec,answer));assert(!checkMechanicsAnswer(spec,'5*m*g/12 J'));});

test('elastic conical pendulum is required core; impacts and DE do not gate section 3.4',()=>{
 const layout=studyLayout('fm_hooke_circular','2.0.0')!.study;assert(layout.sections.filter(s=>s.requirementStatus!=='optional').some(s=>s.blocks.some(b=>b.kind==='hooke'&&b.exploration==='pendulum')));
 for(const l of p.lessons){const dto=squarePublicLesson(packageTopic(l.id)!);for(const q of dto.questions.filter(q=>/Optional section 3.6/.test(q.prompt)))assert.notEqual(q.collection,'short',q.uid);}
 const stages=studyLayout('fm_hooke_stages','2.0.0')!.study;assert.equal(stages.sections.find(s=>s.id==='impact-then-compression')?.requirementStatus,'optional');
 const edge=packageQuestions('fm_hooke_stages')!.find(q=>q.id==='M4U-9231-MHOOK-S42')!;assert.equal(edge.collection,old.questions.find(q=>q.id===edge.id)!.collection);assert(!edge.prompt_html.includes('Optional section 3.6'),'a non-impulsive edge is not an impact');
});

test('written solutions include the complete declared angular speed, not only squared speed',()=>{for(const id of['hl9231-written-034','hl9231-written-037']){const q=p.questions.find(q=>q.id===id)!;const help=squareHelp({...q,provenance:undefined},'solution');assert(help.includes('rad/s'));assert(help.includes('class="katex"'));}});
