import test from 'node:test';
import assert from 'node:assert/strict';
import {contentPackage,bankRevision} from '../src/lib/content-package-content';
import {packageFingerprint} from '../src/lib/content-packages';
import {reviewedPendingTreeRevision,syncEnabledCourseTree} from '../src/lib/course-tree';
import type {Prisma} from '../src/generated/prisma/client';
import type {Actor} from '../src/lib/security';
const keys=['9231-fp1-rational','9231-fp1-summation','9231-fp1-matrices1','9231-fp1-polar'];
test('archive navigation recognises only an exact reviewed predecessor during a course-scoped chapter replacement',()=>{
 for(const key of keys){
  const p=contentPackage(key),previous=bankRevision(key)!.previous;
  const state={state:'PUBLISHED',version:previous.version,fingerprint:packageFingerprint(previous)};
  assert.deepEqual(reviewedPendingTreeRevision(p,state,true),{fromVersion:previous.version,fromFingerprint:state.fingerprint});
  assert.equal(reviewedPendingTreeRevision(p,state,false),undefined);
  assert.equal(reviewedPendingTreeRevision(p,{...state,state:'DRAFT'},true),undefined);
  assert.equal(reviewedPendingTreeRevision(p,{...state,version:'0.0.0'},true),undefined);
  assert.equal(reviewedPendingTreeRevision(p,{...state,fingerprint:'0'.repeat(64)},true),undefined);
  assert.equal(reviewedPendingTreeRevision({...p,chapter:{...p.chapter,title:'Unapproved edit'}},state,true),undefined);
  assert.equal(reviewedPendingTreeRevision(p,{...state,version:p.version,fingerprint:packageFingerprint(p)},true),undefined);
 }
});
function fixture(applied:string[],badReceipt=false,badState=false){
 const states=keys.map(key=>{const p=applied.includes(key)?contentPackage(key):bankRevision(key)!.previous;return {key,version:p.version,state:'PUBLISHED',fingerprint:badState&&key===keys[0]?'0'.repeat(64):packageFingerprint(p)};});
 let receipts=0;
 const tx={archiveChapterLink:{count:async()=>1},contentPackage:{findMany:async()=>states},contentRelease:{findUnique:async({where}:{where:{key:string}})=>{
  receipts++;const p=keys.map(k=>bankRevision(k)!.previous).find(p=>'pkg:'+p.key+':'+p.version===where.key);
  return p?{state:'APPLIED',fingerprint:badReceipt?'0'.repeat(64):packageFingerprint(p)}:null;
 }}} as unknown as Prisma.TransactionClient;
 return {tx,receipts:()=>receipts};
}
test('an active archive keeps its existing navigation during each partial reviewed release without writing an overlay',async()=>{
 // The deliberately read-only client has no write methods: none may be called.
 for(let applied=0;applied<keys.length;applied++){
  const f=fixture(keys.slice(0,applied));await syncEnabledCourseTree(f.tx,{} as Actor,'fp1');assert.equal(f.receipts(),keys.length-applied);
 }
 const polarFirst=fixture([keys[3]]);await syncEnabledCourseTree(polarFirst.tx,{} as Actor,'fp1');assert.equal(polarFirst.receipts(),3);
});
test('archive navigation still rejects a changed state or an unverified predecessor receipt',async()=>{
 await assert.rejects(syncEnabledCourseTree(fixture([],true).tx,{} as Actor,'fp1'),{code:'PACKAGE_CHANGED'});
 await assert.rejects(syncEnabledCourseTree(fixture([],false,true).tx,{} as Actor,'fp1'),{code:'PACKAGE_CHANGED'});
});

test("FP1 staging recognises exact 1.2.x siblings but excludes arbitrary ancestors",()=>{
 for(const key of ["9231-fp1-summation","9231-fp1-matrices1"]){
  const pack=contentPackage(key);
  for(const version of ["1.2.0","1.2.1","1.2.2"]){
   const fingerprint=packageFingerprint(contentPackage(key,version));
   const state={state:"PUBLISHED",version,fingerprint};
   assert.deepEqual(reviewedPendingTreeRevision(pack,state,true),{fromVersion:version,fromFingerprint:fingerprint});
   assert.equal(reviewedPendingTreeRevision(pack,state,false),undefined);
   assert.equal(reviewedPendingTreeRevision(pack,{...state,fingerprint:"a".repeat(64)},true),undefined);
   assert.equal(reviewedPendingTreeRevision(pack,{...state,state:"DRAFT"},true),undefined);
  }
  const earlier=bankRevision(key,"1.2.0")!.previous;
  assert.equal(reviewedPendingTreeRevision(pack,{state:"PUBLISHED",version:earlier.version,fingerprint:packageFingerprint(earlier)},true),undefined);
 }
});
