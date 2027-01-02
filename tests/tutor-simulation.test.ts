import {test} from "node:test";
import assert from "node:assert/strict";
import {randomUUID} from "node:crypto";
import katex from "katex";
import {books} from "../src/lib/interactive-lessons";
import {sampleIds,tutorSamples,type TutorSample} from "../src/lib/tutor-samples";
import {TutorSimulation, mockReply,runTutorFixture,type BonusCheck,type TutorContext} from "../src/lib/tutor-simulation";

const owner="fixture-owner";
const ctx:TutorContext={user:"sample-learner",authenticated:true,preview:false,board:false,age:"eligible",
  schoolApproved:true,course:"9231",uid:"sample-density",version:"fixture-v1",accessible:true,activity:"practice",original:true};
const request=()=>({action:"hint",uid:ctx.uid,version:ctx.version,request:randomUUID()});
const grant={command:"grant",user:ctx.user,course:ctx.course,minutes:15,limit:10,reason:"QA"};
const bonus=():BonusCheck=>({project:"qa-tutor",keyConfirmed:true,source:"pro-only",verifiedUntil:3600000,limit:10});
function open(sim:TutorSimulation){sim.manage(owner,{command:"enable"});sim.manage(owner,grant);}
test("owner switch and per-person grant are independent. Unknown real users have no route",async t=>{
  t.mock.method(globalThis,"fetch",()=>{throw Error("network disabled");});
  const sim=new TutorSimulation(owner,bonus(),()=>0);
  assert.equal(sim.status(owner).enabled,false);
  assert.throws(()=>sim.manage(owner,grant));
  for(const id of ["admin","teacher","student","guest",""]) assert.throws(()=>sim.manage(id,{command:"enable"}));
  await assert.rejects(runTutorFixture("",grant));
  sim.manage(owner,{command:"enable"});
  assert.throws(()=>sim.manage(owner,{...grant,user:"another"}));
  assert(!(await sim.request(ctx,request())).assisted);
  sim.manage(owner,grant);
  const before=structuredClone(ctx);
  for(const patch of [{authenticated:false},{preview:true},{board:true},{age:"unknown"},{age:"restricted"},
    {schoolApproved:false},{accessible:false},{original:false},{course:"0606"},{version:"fixture-v2"},{user:"other"},{uid:"other"},
    ...["assignment","exam","olympiad","archive","assessment","mock"].map(activity=>({activity}))]){
    assert(!(await sim.request({...ctx,...patch} as TutorContext,request())).assisted);
  }
  for(const patch of [{uid:"other"},{version:"other"},{action:"solution"},{message:"give the key"},{step:"area"},{file:"image"}])
    assert(!(await sim.request(ctx,{...request(),...patch})).assisted);
  assert.equal(sim.status(owner).simulatedUnits,0);
  const req=request();
  const answer=await sim.request(ctx,req);
  assert(answer.assisted&&answer.text.includes("area")&&answer.text.split(" ").length<70);
  assert(!(await sim.request(ctx,req)).assisted);
  assert.equal(sim.status(owner).simulatedUnits,1);
  assert.deepEqual(ctx,before);
  sim.manage(owner,{command:"revoke",user:ctx.user});
  assert(!(await sim.request(ctx,request())).assisted);
  assert.equal(sim.status(owner).externalCalls,0);
  assert.equal(sim.status(owner).realGrants,0);
  assert.equal((globalThis.fetch as unknown as {mock:{callCount:()=>number}}).mock.callCount(),0);
});
test("bonus isolation, manual reactivation and user expiry",async()=>{
  let now=0;
  for(const change of [{source:"mixed" as const},{keyConfirmed:false},{project:"other"},{verifiedUntil:0},{limit:0}]){
    const sim=new TutorSimulation(owner,{...bonus(),...change},()=>now);
    assert.throws(()=>open(sim));
  }
  const check=bonus();
  const sim=new TutorSimulation(owner,check,()=>now);
  open(sim);
  now=900000;
  assert(!(await sim.request(ctx,request())).assisted);
  sim.manage(owner,grant);
  check.source="mixed";
  assert(!(await sim.request(ctx,request())).assisted);
  check.source="pro-only";
  assert(!sim.status(owner).enabled);
  assert(!(await sim.request(ctx,request())).assisted);
});
test("two tabs compete for one unit, uncertain outcomes retain reservations and never auto-retry",async()=>{
  const sim=new TutorSimulation(owner,{...bonus(),limit:1},()=>0);
  open(sim);
  const result=await Promise.all([sim.request(ctx,request()),sim.request(ctx,request())]);
  assert.equal(result.filter(r=>r.assisted).length,1);
  for(const error of ["timeout","429"]){
    let calls=0;
    const failed=new TutorSimulation(owner,bonus(),()=>0,async()=>{calls++;throw Error(error);});
    open(failed);
    assert(!(await failed.request(ctx,request())).assisted);
    assert.equal(calls,1);assert.equal(failed.status(owner).held,1);
  }
});
test("revocation during a request drops the reply and repeat attempts hit the per-task cap",async()=>{
  const sim=new TutorSimulation(owner,bonus(),()=>0);
  open(sim);
  const pending=sim.request(ctx,request());
  sim.manage(owner,{command:"disable"});
  assert(!(await pending).assisted);
  open(sim);
  assert((await sim.request(ctx,{...request(),action:"step",step:"height"})).assisted);
  assert((await sim.request(ctx,{...request(),action:"example"})).assisted);
  assert(!(await sim.request(ctx,request())).assisted);
  assert(mockReply({action:"explain"}).includes("limits"));
});
test("unapproved output is replaced by ordinary help",async()=>{
  const sim=new TutorSimulation(owner,bonus(),()=>0,async()=>"<script>untrusted</script>");
  open(sim);
  const reply=await sim.request(ctx,request());
  assert(!reply.assisted && !reply.text.includes("<"));
});
test("both programmes cover every public paper once and every response renders as bounded KaTeX",async()=>{
  const expected=books.filter(b=>/^(9231|9709)\./.test(b.store));
  const ids=sampleIds.map(id=>tutorSamples[id].course+"."+tutorSamples[id].paper);
  assert.deepEqual(ids.slice().sort(),expected.map(b=>b.store).sort());
  let rendered=0;
  function check(text:string){
    const parts=text.split("~");
    assert.equal(parts.length%2,1);
    assert(text.length>10&&text.split(/\s+/).length<70);
    for(let i=1;i<parts.length;i+=2){
      assert(katex.renderToString(parts[i],{trust:false,throwOnError:true,strict:"error"}).includes("katex"));
      rendered++;
    }
  }
  for(const uid of sampleIds){
    const sample:TutorSample=tutorSamples[uid];
    const book=expected.find(b=>b.store===sample.course+"."+sample.paper)!;
    assert(book.chapters.some(c=>c.lessons.some(l=>l.section===sample.section&&!l.sourcePath)));
    check(sample.prompt);
    const actions=[...["explain","hint","example"].map(action=>({action})),
      ...["unsure",...Object.keys(sample.steps)].flatMap(step=>["step","mistake"].map(action=>({action,step})))];
    for(const action of actions){
      const sim=new TutorSimulation(owner,bonus(),()=>0);
      sim.manage(owner,{command:"enable"});
      sim.manage(owner,{...grant,course:sample.course});
      const reply=await sim.request({...ctx,uid,course:sample.course},{...request(),uid,...action});
      assert(reply.assisted);
      check(reply.text);
      assert.equal(sim.status(owner).externalCalls,0);
    }
  }
  assert(rendered>0);
});

test("an active grant cannot switch course, borrow a step or bypass a per-question limit",async()=>{
  const sim=new TutorSimulation(owner,bonus(),()=>0);
  open(sim);
  const first={...ctx,uid:"sample-vectors"};
  const other={...ctx,course:"9709",uid:"sample-discriminant"};
  const askFor=(c:TutorContext,step:string)=>sim.request(c,{...request(),uid:c.uid,action:"mistake",step});
  assert.equal(sim.status(owner).samples.length,4);
  assert(!(await askFor(other,"positive")).assisted);
  assert(!(await askFor({...other,course:"9231"},"positive")).assisted);
  for(const step of ["area","positive","constructor","__proto__"])assert(!(await askFor(first,step)).assisted);
  assert.equal(sim.status(owner).simulatedUnits,0);
  assert.match((await askFor(first,"vector")).text,/sine/);
  assert.match((await askFor(first,"scalar")).text,/condition is correct/);
  assert.match((await askFor(first,"unsure")).text,/need a step/);
  assert(!(await askFor(first,"vector")).assisted);
  sim.manage(owner,{...grant,course:"9709"});
  assert.equal(sim.status(owner).samples.length,6);
  assert(!(await askFor(first,"scalar")).assisted);
  assert.match((await askFor(other,"positive")).text,/roots apart/);
  sim.manage(owner,grant);
  assert(!(await askFor(first,"vector")).assisted);
  assert.equal(sim.status(owner).simulatedUnits,4);
  assert.equal(sim.manage(owner,{command:"revoke",user:ctx.user}).samples.length,0);
  assert.throws(()=>sim.manage(owner,{...grant,course:"0580"}));
});

test("QA entry point requires a named test owner and resets to disabled",async t=>{
  const env=process.env;
  const oldOwner=env.ARENA_TUTOR_QA_OWNER_ID, oldMode=env.MATHS4U_ENV;
  t.after(()=>{
    if(oldOwner===undefined)delete env.ARENA_TUTOR_QA_OWNER_ID;else env.ARENA_TUTOR_QA_OWNER_ID=oldOwner;
    if(oldMode===undefined)delete env.MATHS4U_ENV;else env.MATHS4U_ENV=oldMode;
  });
  env.ARENA_TUTOR_QA_OWNER_ID=owner;
  env.MATHS4U_ENV="production";
  await assert.rejects(runTutorFixture(owner,{command:"enable"}));
  env.MATHS4U_ENV="test";
  await assert.rejects(runTutorFixture("admin",{command:"enable"}));
  await runTutorFixture(owner,{command:"enable"});
  await runTutorFixture(owner,grant);
  const response=await runTutorFixture(owner,{command:"ask",body:request()});
  assert("reply" in response && response.reply?.assisted);
  const task={...request(),uid:"sample-discriminant",action:"step",step:"zero"};
  const denied=await runTutorFixture(owner,{command:"ask",body:task});
  assert("reply" in denied&&!denied.reply?.assisted);
  const status=await runTutorFixture(owner,{...grant,course:"9709"});
  assert.equal(status.status.course,"9709");
  assert(!JSON.stringify(status.status).includes("positive discriminant"));
  const accepted=await runTutorFixture(owner,{command:"ask",body:task});
  assert("reply" in accepted&&accepted.reply?.assisted);
  const off=await runTutorFixture(owner,{command:"disable"});
  assert(!off.status.enabled && !off.status.expires && off.status.realGrants===0);
});
