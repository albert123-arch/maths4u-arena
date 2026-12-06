import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import {once} from 'node:events';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {createReadinessGate}=require('../scripts/hostinger/readiness-gate.cjs');

async function fixture(options) {
 const gate=createReadinessGate(options),server=http.createServer(gate.handle);
 server.listen(0,'127.0.0.1');await once(server,'listening');
 return{gate,url:'http://127.0.0.1:'+server.address().port,async close(){server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}};
}
async function until(check) {
 const deadline=Date.now()+3000;
 while(!check()){if(Date.now()>deadline)assert.fail('Readiness event did not arrive');await new Promise(resolve=>setTimeout(resolve,5));}
}
const handler=(request,response)=>{response.writeHead(200,{'Content-Type':'text/plain'});response.end(request.method+' '+request.url);};

test('the first cold page waits and retains its exact URL without a second request',async()=>{
 const f=await fixture({waitMs:2000});let calls=0,settled=false;
 try{
  const result=fetch(f.url+'/courses/stage-7?view=revision&unit=2%203').then(r=>{settled=true;return r;});
  await until(()=>f.gate.pendingCount===1);assert.equal(settled,false);assert.equal(calls,0);
  f.gate.ready((q,r)=>{calls++;handler(q,r);});
  const response=await result;assert.equal(response.status,200);
  assert.equal(await response.text(),'GET /courses/stage-7?view=revision&unit=2%203');
  assert.equal(calls,1);assert.equal(f.gate.pendingCount,0);
 }finally{await f.close();}
});
test('health and other APIs remain 503 JSON immediately before readiness',async()=>{
 const f=await fixture();
 try{for(const path of ['/api/health','/api/catalog?pageSize=1']){
  const response=await fetch(f.url+path,{headers:{Accept:'text/html'}});
  assert.equal(response.status,503);assert.equal(response.headers.get('cache-control'),'no-store');
  assert.equal(response.headers.get('retry-after'),'5');assert.match(response.headers.get('content-type'),/application\/json/);
  assert.deepEqual(await response.json(),{status:'starting'});assert.equal(f.gate.pendingCount,0);
 }}finally{await f.close();}
});
test('POST is rejected rather than buffered or replayed after startup',async()=>{
 const f=await fixture();let calls=0;
 try{const response=await fetch(f.url+'/api/auth/login',{method:'POST',body:'synthetic test body',headers:{Accept:'text/html'}});
  assert.equal(response.status,503);assert.deepEqual(await response.json(),{status:'starting'});
  f.gate.ready(()=>calls++);assert.equal(calls,0);assert.equal(f.gate.pendingCount,0);
 }finally{await f.close();}
});
test('a bounded timeout gives navigation a readable non-indexable retry page',async()=>{
 const f=await fixture({waitMs:30});
 try{const response=await fetch(f.url+'/courses/a?token=never-echo-this',{headers:{Accept:'text/html,application/xhtml+xml'}});
  assert.equal(response.status,503);assert.match(response.headers.get('content-type'),/text\/html/);
  assert.equal(response.headers.get('cache-control'),'no-store');assert.match(response.headers.get('x-robots-tag'),/noindex/);
  const body=await response.text();assert.match(body,/http-equiv="refresh" content="5"/);assert.match(body,/Reload now/);
  assert(!body.includes('never-echo-this'));assert(!body.includes('<script'));assert.equal(f.gate.pendingCount,0);
 }finally{await f.close();}
});
test('non-HTML page consumers keep the retryable JSON fallback',async()=>{
 const f=await fixture({waitMs:30});
 try{const response=await fetch(f.url+'/robots.txt',{headers:{Accept:'text/plain'}});
  assert.equal(response.status,503);assert.deepEqual(await response.json(),{status:'starting'});
 }finally{await f.close();}
});
test('the pending queue is bounded and drains once into the prepared application',async()=>{
 const f=await fixture({waitMs:2000,maxPending:2});
 try{const a=fetch(f.url+'/one'),b=fetch(f.url+'/two');await until(()=>f.gate.pendingCount===2);
  const overflow=await fetch(f.url+'/three');assert.equal(overflow.status,503);assert.equal(f.gate.pendingCount,2);
  f.gate.ready(handler);for(const response of await Promise.all([a,b])){assert.equal(response.status,200);await response.text();}
  assert.equal(f.gate.pendingCount,0);
 }finally{await f.close();}
});
test('a disconnected browser releases its queue entry and is never replayed',async()=>{
 const f=await fixture({waitMs:2000,maxPending:1});let calls=0;
 try{const request=http.get(f.url+'/aborted');request.on('error',()=>{});
  await until(()=>f.gate.pendingCount===1);request.destroy();await until(()=>f.gate.pendingCount===0);
  f.gate.ready(()=>calls++);assert.equal(calls,0);
 }finally{await f.close();}
});
test('failed preparation returns 503 to waiting pages and cannot turn ready later',async()=>{
 const f=await fixture({waitMs:2000});
 try{const pending=fetch(f.url+'/course',{headers:{Accept:'text/html'}});await until(()=>f.gate.pendingCount===1);
  f.gate.fail();assert.equal((await pending).status,503);assert.equal(f.gate.pendingCount,0);
  assert.throws(()=>f.gate.ready(handler),/INVALID_READINESS_TRANSITION/);
  const after=await fetch(f.url+'/next');assert.equal(after.status,503);assert.equal(f.gate.pendingCount,0);
 }finally{await f.close();}
});
for(const kind of ['synchronous','rejected'])test('handler '+kind+' errors are contained without exposing diagnostics',async()=>{
 const f=await fixture();
 try{f.gate.ready(()=>{if(kind==='synchronous')throw Error('private diagnostic');return Promise.reject(Error('private diagnostic'));});
  const response=await fetch(f.url+'/page');assert.equal(response.status,500);
  assert.deepEqual(await response.json(),{error:'INTERNAL_ERROR'});
 }finally{await f.close();}
});
test('HEAD waits for readiness and remains bodyless',async()=>{
 const f=await fixture({waitMs:2000});
 try{const pending=fetch(f.url+'/chapter',{method:'HEAD'});await until(()=>f.gate.pendingCount===1);
  f.gate.ready(handler);const response=await pending;assert.equal(response.status,200);assert.equal(await response.text(),'');
 }finally{await f.close();}
});
test('a warm request reaches the application immediately, including API requests',async()=>{
 const f=await fixture();
 try{f.gate.ready(handler);const response=await fetch(f.url+'/api/health');assert.equal(response.status,200);
  assert.equal(await response.text(),'GET /api/health');assert.equal(f.gate.pendingCount,0);
 }finally{await f.close();}
});
test('limits and readiness transitions remain bounded',()=>{
 for(const options of [{waitMs:0},{waitMs:30001},{maxPending:0},{maxPending:129}])assert.throws(()=>createReadinessGate(options),/INVALID_READINESS_LIMIT/);
 const gate=createReadinessGate();assert.throws(()=>gate.ready(null),/INVALID_READINESS_TRANSITION/);gate.ready(handler);
 assert.throws(()=>gate.ready(handler),/INVALID_READINESS_TRANSITION/);
});

test('a failed ready server stops delegating any later requests',async()=>{
 const f=await fixture();let calls=0;
 try{f.gate.ready(()=>calls++);f.gate.fail();const response=await fetch(f.url+'/chapter');
  assert.equal(response.status,503);assert.equal(calls,0);assert.equal(f.gate.pendingCount,0);
 }finally{await f.close();}
});
