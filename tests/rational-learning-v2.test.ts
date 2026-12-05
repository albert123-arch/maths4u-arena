import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync,existsSync } from 'node:fs';
import {createHash} from 'node:crypto';
import {parseDocument} from 'htmlparser2';
import {findAll,findOne} from 'domutils';
import baseline from '../content/original/9231-fp1/rational-v1.json';
import edition from '../content/original/9231-fp1/rational-learning-v2.json';
import study from '../content/original/9231-fp1/rational-study-v2.json';
import report from '../content/original/9231-fp1/rational-learning-v2-verification.json';
import professionalMath from '../content/original/9231-fp1/rational-math-display-v2.json';
import {contentPackage,packageTopic,questionPackageVersion} from '../src/lib/content-package-content';
import {gradeStudyCheck,studyLayout,studyRevision,studyCheckSolution} from '../src/lib/authored-study';
import {checkExact,type ExactField} from '../src/lib/exact-answer';
import {gradeSquare,squarePublicLesson,questionsForTopic} from '../src/lib/square-content';
import {renderContent} from '../src/lib/content';
import {reviseLearningChapter} from '../src/lib/content-package-revision';
const pack=contentPackage('9231-fp1-rational',edition.version);
const answer=(f:ExactField)=>Array.isArray(f.expected)?f.expected.join(';'):f.expected;
const forms=(l:typeof study[keyof typeof study])=>[...l.sections.flatMap(s=>s.blocks.filter(b=>b.kind==='check')),...l.extraPractice] as {id:string;prompt:string;fields:ExactField[];solution:string}[];

test('owner v2 adds ten lessons and only replaces the 40 named learning tasks; all 53 authored exams and old URLs stay immutable',()=>{
 assert.deepEqual(contentPackage(pack.key,'1.0.1'),baseline);
 assert.equal(pack.version,'1.1.0');assert.equal(pack.lessons.length,10);assert.equal(pack.questions.length,115);
 assert.equal(edition.retiredQuestions.length,40);assert.equal(edition.questions.length,62);
 assert.deepEqual(pack.questions.filter(q=>q.collection==='exam'),baseline.questions.filter(q=>q.collection==='exam'));
 for(const l of baseline.lessons){assert(pack.lessons.some(n=>n.id===l.id&&n.key===l.key));assert.equal(packageTopic(l.id)!.path,packageTopic(l.id,baseline.version)!.path);}
 for(const q of baseline.questions){assert.equal(edition.retiredQuestions.includes(q.id),q.collection!=='exam');if(q.collection==='exam')assert.equal(questionPackageVersion(pack,q.id),baseline.version);}
 assert.equal(createHash('sha256').update(readFileSync('content/original/9231-fp1/rational-source-v2.md')).digest('hex'),edition.sourceMarkdownSha256);
 assert.throws(()=>reviseLearningChapter(baseline,{...edition,retiredQuestions:[baseline.questions.find(q=>q.collection==='exam')!.id]}),/PROTECTED_QUESTION/);
});

test('all 92 source checkpoints accept complete results, reject missing or wrong fields, and serve complete rendered solutions on demand',()=>{
 let count=0,examples=0;
 for(const [id,l]of Object.entries(study)){
  assert(l.description.length<=160);examples+=l.examples.length;
  assert.equal(studyLayout(id)!.examples.length,l.examples.length);
  const publicLesson=JSON.stringify(squarePublicLesson(packageTopic(id)!));assert(!publicLesson.includes('"expected"'));assert(!publicLesson.includes('katex-error'),id);
  for(const form of forms(l)){
   count++;const answers=Object.fromEntries(form.fields.map(f=>[f.key,answer(f)]));
   assert.equal(gradeStudyCheck(id,form.id,answers)?.status,'correct',form.id+' '+JSON.stringify(answers));
   for(const f of form.fields){
    const wrong=f.type==='choice'?Object.keys(f.options!).find(k=>k!==f.expected)!:'999';
    assert.notEqual(gradeStudyCheck(id,form.id,{...answers,[f.key]:wrong})?.status,'correct',form.id+'/'+f.key);
    const missing={...answers};delete missing[f.key];assert.equal(gradeStudyCheck(id,form.id,missing)?.status,'format',form.id+'/'+f.key);
    if(f.type==='ratio')assert(checkExact(f,'('+f.expected[0]+')/('+f.expected[1]+')'),form.id);
   }
   const help=studyCheckSolution(id,form.id,'1.1.0');assert(help&&!help.includes('katex-error'),form.id+' solution');
   assert.equal(studyCheckSolution(id,form.id,'1.0.1'),undefined);
   assert.match(form.prompt,/paper/);assert(!/:::.|RATIONALMATHSLOT|RATIONALIMAGE/.test(form.prompt));
  }
  for(const e of l.examples){assert(e.solution.length);for(const raw of [e.question,...e.solution])assert(!renderContent(raw).includes('katex-error'),id+' '+e.title+' '+raw);}
  for(const raw of Object.values(studyRevision(id)!))assert(!raw.includes('katex-error'),id+' revision');
 }
 assert.equal(count,92);assert.equal(examples,36);assert.equal(report.coverage.length,82);
 assert.equal(report.independentPractice,62);assert.equal(report.stopAndThink,10);assert.equal(report.yourTurn,20);
});

test('new practice and spaced-review families use different friendly data and have complete answers and worked steps',()=>{
 for(const l of pack.lessons){
  const qs=questionsForTopic(l.id).filter(q=>q.collection!=='exam');assert.equal(qs.length,l.key==='parameters'?8:6);
  for(const q of qs){const answers=Object.fromEntries(q.fields.map(f=>[f.key,answer(f)]));assert(gradeSquare(q,answers).correct,q.id+' '+JSON.stringify(answers));
   for(const raw of [q.prompt_html,q.hint_html,q.answer_html,q.solution_html])assert(!renderContent(raw).includes('katex-error'),q.id+' '+raw);
   assert.equal((q.answer_html.match(/<p>/g)??[]).length,q.fields.length,q.id);
   assert(q.solution_html.includes('<img '),q.id);
  }
  for(const q of qs.filter(q=>q.collection==='short')){const v=qs.find(v=>v.family_uid===q.family_uid&&v.collection==='variant')!;assert(v);assert.notEqual(v.prompt_html,q.prompt_html);assert.notDeepEqual(v.fields.map(f=>f.expected),q.fields.map(f=>f.expected));}
 }
});

test('poles, holes, attainable boundaries, reciprocal exclusions and both square-root branches have explicit regression cases',()=>{
 const get=(l:number,key:string)=>forms(Object.values(study)[l-1]).find(f=>f.id===`rational-v2-l${String(l).padStart(2,'0')}-${key}`)!;
 const f=(l:number,k:string,field:string)=>get(l,k).fields.find(f=>f.key===field)!;
 assert(checkExact(f(1,'practice-3','domain'),'x ∈ ℝ, x ≠ 3'));assert(checkExact(f(1,'practice-3','holes'),'(3,6)'));
 assert(checkExact(f(5,'practice-4','range'),'1 ≤ f(x) < 2'));assert(!checkExact(f(5,'practice-4','range'),'1 ≤ y ≤ 2'));
 assert(checkExact(f(5,'practice-2','range'),'(-inf,inf)'));
 assert(checkExact(f(6,'your-turn-a','intervals'),'x < -3 or x > 2'));assert(!checkExact(f(6,'your-turn-a','intervals'),'x < -3 or x >= 2'));
 assert(checkExact(f(7,'practice-3','holes'),'(-2,0)'));assert(checkExact(f(7,'practice-3','intercepts'),'(0,-2/3)'));
 assert(checkExact(f(8,'practice-4','poles'),'none'));assert(checkExact(f(8,'practice-4','intercepts'),'(-3/2,0), (3/2,0), (0,-3/2)'));
 assert(checkExact(f(9,'practice-2','intercepts'),'(-3,0), (3,0), (0,±3)'));
 assert(checkExact(f(9,'your-turn-b','domain'),'x < -2 or x >= 1'));
 assert(checkExact(f(10,'practice-7','absolute'),'x <= -sqrt(3) or -1/sqrt(3) <= x <= 1/sqrt(3) or x >= sqrt(3)'));
});

test('the previous edition remains coherent before fingerprint-approved installation; new lessons and answers remain unavailable',async()=>{
 const {publicLearningTopic}=await import('../src/lib/public-learning-topic');const {packageFingerprint}=await import('../src/lib/content-packages');
 const old=contentPackage(pack.key,'1.0.1');const state={state:'PUBLISHED',version:old.version,fingerprint:packageFingerprint(old)};
 for(const l of old.lessons){const topic=await publicLearningTopic(l.id,async()=>state);assert.equal(topic?.version,old.version);assert.deepEqual(studyLayout(l.id,topic!.version),studyLayout(l.id,old.version));}
 for(const l of pack.lessons.filter(l=>!old.lessons.some(o=>o.id===l.id))){assert.equal(await publicLearningTopic(l.id,async()=>state),undefined);assert.equal(studyLayout(l.id,old.version),undefined);}
});

test('reviewed SVG assets are passive, preserve source curve colours and survive the narrow first-party renderer boundary',()=>{
 for(const a of report.assets){assert(existsSync(a.file),a.file);const raw=readFileSync(a.file,'utf8');assert(!/<(?:script|image|foreignObject)\b/i.test(raw),a.file);assert(!/(?:href|src)=["'](?:https?:|data:|\/\/)/i.test(raw),a.file);
  assert.equal(createHash('sha256').update(readFileSync(a.file)).digest('hex'),a.sha256);assert(raw.includes('#2459d3')||raw.includes('#b86625'),a.file);
  const src='/'+a.file.replace(/^public\//,'');assert(renderContent(`<img src="${src}" alt="Reviewed graph">`).includes(src),a.file);
 }
 for(const src of ['/assets/study/9231/fp1-rational-v2/../private.svg','/assets/study/9231/fp1-rational-v2/01-basic.svg?x=1','https://example.com/graph.svg'])assert(!renderContent(`<img src="${src}">`).includes('<img'));
});


test('reviewed inline quotients render as professional stacked fractions without changing stored question descriptors',()=>{
 for(const [before,after]of Object.entries(professionalMath)){
  const html=renderContent("\\("+before+"\\)");assert(!html.includes('katex-error'),before);
  assert(!after.includes('/'),before);
  if(after.includes('frac'))assert(html.includes('<mfrac>'),before);
 }
 assert.equal(edition.questions.find(q=>q.lesson==='relationships')!.fields[0].type,'ratio');
});


test('each cropped plot retains its complete mathematical axes, including the three-plot mixed question',()=>{
 for(const asset of report.assets.filter(a=>a.source!=='independently-generated')){
  const raw=readFileSync(asset.file,'utf8'),bounds=/viewBox="([^"]+)"/.exec(raw)![1].split(/\s+/).map(Number);
  const [left,top,width,height]=bounds;
  const doc=parseDocument(raw,{xmlMode:true});
  const axes=findAll(n=>n.name==='g'&&/^axes_/.test(n.attribs.id??''),doc.children);
  assert.equal(axes.length,1,asset.file);
  const patch=findOne(n=>n.name==='g'&&/^patch_/.test(n.attribs.id??''),axes[0].children)!;
  const path=findOne(n=>n.name==='path',patch.children)!;
  const values=path.attribs.d.match(/-?\d+(?:\.\d+)?/g)!.map(Number);
  for(let i=0;i<values.length;i+=2){assert(values[i]>=left-.1&&values[i]<=left+width+.1,asset.file+' horizontal crop');assert(values[i+1]>=top-.1&&values[i+1]<=top+height+.1,asset.file+' vertical crop');}
 }
 const panels=report.assets.filter(a=>a.source==='graphs/sol_10_5.svg');
 assert.equal(panels.length,3);assert(panels.every(p=>p.width/p.height>1));
 const l=Object.values(study).at(-1)!;const q=forms(l).find(q=>q.id==='rational-v2-l10-practice-5')!;
 assert(!q.solution.includes('sol-10-5-panel-4'));assert.equal((q.solution.match(/src="[^" ]*sol-10-5-panel/g)??[]).length,3);
});
