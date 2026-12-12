import {test} from "node:test";
import assert from "node:assert/strict";
import {randomUUID} from "node:crypto";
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
  const off=await runTutorFixture(owner,{command:"disable"});
  assert(!off.status.enabled && !off.status.expires && off.status.realGrants===0);
});
