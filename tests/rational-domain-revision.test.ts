import test from 'node:test';import assert from 'node:assert/strict';
import {contentPackage,contentPackageVersions,packageTopic,packageProgressTopic,questionPackageVersion} from '../src/lib/content-package-content';
import {gradeSquare} from '../src/lib/square-content';import {renderContent} from '../src/lib/content';
import correction from '../content/original/9231-fp1/rational-domains-v1.1.1.json';
import {publishedPackage} from '../src/lib/public-learning-topic';import {packageFingerprint,packageTask,matchesPackageMember} from '../src/lib/content-packages';
import {readSquareDevice} from '../src/lib/square-device-progress';
const latest=contentPackage('9231-fp1-rational'),p=contentPackage(latest.key,'1.1.1'),old=contentPackage(p.key,'1.1.0'),original=contentPackage(p.key,'1.0.1'),changed=new Set(correction.questions.map(q=>q.id));
test('eight domain corrections retain the immutable owner edition, 53 authored exams, all UIDs and all lesson URLs',()=>{
 assert.equal(p.version,'1.1.1');assert.equal(changed.size,8);assert.equal(p.questions.length,115);assert.deepEqual(p.lessons,old.lessons);
 const versions=contentPackageVersions(p.key).map(pack=>pack.version);
 assert(versions.includes(p.version));assert.deepEqual(versions.slice(versions.indexOf(p.version)),['1.1.1','1.1.0','1.0.1']);
 for(const q of old.questions){const current=p.questions.find(n=>n.id===q.id)!;assert(current);if(!changed.has(q.id)){assert.deepEqual(current,q);assert.deepEqual(packageTask(p,current),packageTask(old,q));}}
 for(const q of p.questions.filter(q=>q.collection==='exam')){assert.deepEqual(q,original.questions.find(n=>n.id===q.id));assert.equal(questionPackageVersion(p,q.id),'1.0.1');assert.deepEqual(packageTask(p,q),packageTask(original,q));}
 for(const q of p.questions.filter(q=>q.collection!=='exam'))assert.equal(questionPackageVersion(p,q.id),changed.has(q.id)?'1.1.1':'1.1.0');
 const t=packageTopic('fp1_rational_asymptotes',p.version)!;assert(t.compatibleVersions?.includes('1.1.0'));assert(t.compatibleVersions?.includes('1.0.1'));assert(t.retiredQuestions?.length);assert(t.revisedQuestions?.every(uid=>changed.has(uid)));
});
test('corrected domains exclude the genuine denominator zero and the old all-real answer is rejected',()=>{
 for(const q of p.questions.filter(q=>changed.has(q.id))){const fields=Object.fromEntries(q.fields.map(f=>[f.key,Array.isArray(f.expected)?f.expected.join(';'):f.expected]));
  assert(gradeSquare({...q,provenance:undefined},fields).correct,q.id);assert(!gradeSquare({...q,provenance:undefined},{...fields,domain:'(-inf,inf)'}).correct,q.id);
  const pole=q.fields.find(f=>f.key==='poles')!.expected;assert.equal(typeof pole,'string');assert(gradeSquare({...q,provenance:undefined},{...fields,domain:'x < '+pole+' or x > '+pole}).correct);
  for(const html of[q.answer_html,q.solution_html]){assert(html.includes('\\ne '));assert(!renderContent(html).includes('katex-error'));assert(!html.includes('excluded: \\(x\\in \\mathbb{R}\\)'));}
 }
});
test('a rolling release can still serve the exact historical editions and refuses a changed receipt',()=>{
 for(const prior of[p,old,original]){assert.equal(publishedPackage(latest,{state:'PUBLISHED',version:prior.version,fingerprint:packageFingerprint(prior)}),contentPackage(p.key,prior.version));assert.equal(publishedPackage(latest,{state:'PUBLISHED',version:prior.version,fingerprint:'0'.repeat(64)}),undefined);}
 const topic=packageTopic('fp1_rational_introduction')!;const device={version:'1.0.1',events:[{eventKey:'old',uid:'old-uid',answers:{x:'1'},result:{uid:'old-uid',family:'old-family',correct:true,helpUsed:false,at:1}}]};assert.equal(readSquareDevice(JSON.stringify(device),topic).events[0].contentVersion,'1.0.1');
});

test('retired historical imports must still match an exact approved task and version',()=>{
 const record={legacyId:'reviewed-teaching-uid',taskId:'approved-task',task:{versions:[{id:'approved-version'}]}},members=new Map([[record.legacyId,{taskId:record.taskId,versionId:'approved-version'}]]);
 assert(matchesPackageMember(record,members));
 assert(!matchesPackageMember({...record,taskId:'injected-task'},members));
 assert(!matchesPackageMember({...record,task:{versions:[{id:'unapproved-version'}]}},members));
 assert(!matchesPackageMember({...record,legacyId:'unknown-uid'},members));
 assert(!matchesPackageMember({...record,task:{versions:[]}},members));
});


test('guest evidence resolves approved notation-only predecessors without relabelling or opening public versions',()=>{
 for(const id of ['orig_9709_p3_de_separation','fp1_rational_asymptotes']) {
  assert.equal(packageTopic(id,'1.0.0'),undefined,'public version lookup stays strict');
  const source=packageProgressTopic(id,'1.0.0');assert(source);
  assert.equal(source.contentVersion,'1.0.0');assert.equal(source.topic.version,'1.0.1');
  assert.equal(packageProgressTopic(id,'0.0.0'),undefined);
 }
 const source=packageProgressTopic('fp1_rational_asymptotes','1.1.0')!;
 assert.equal(source.topic.version,'1.1.0');assert.equal(source.contentVersion,'1.1.0');
 assert.equal(packageProgressTopic('not-a-lesson','1.0.0'),undefined);
 assert.equal(packageProgressTopic('fp1_rational_introduction','1.0.0'),undefined,'a newly introduced lesson has no old guest version');
 const event={uid:'stored',answers:{x:'1'},result:{uid:'stored',family:'family',correct:true,helpUsed:false,at:10}};
 const device=readSquareDevice(JSON.stringify({version:'1.0.0',events:[event]}),{version:'1.0.1',compatibleVersions:['1.0.0']});
 assert.equal(device.events[0].contentVersion,'1.0.0');
 assert.deepEqual(readSquareDevice(JSON.stringify(device),{version:'1.0.1',compatibleVersions:['1.0.0']}),device);
});
