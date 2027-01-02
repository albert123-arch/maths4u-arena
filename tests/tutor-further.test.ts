import { afterEach, test } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { advancedLessons, advancedReaderPath } from "../src/lib/public-advanced-lessons";
import { furtherSources } from "../src/lib/tutor-further-sources";
import { askFurther, lessonMaterial, openFurther, plainMath, verifiedDeck } from "../src/lib/tutor-further";
import { furtherTurn } from "../src/lib/tutor-further-coach";
import type { RequestView } from "../src/lib/request-view";

const initial = { ...process.env };
const globals = globalThis as { maths4uDb?: unknown };
const original = globals.maths4uDb;
afterEach(() => { process.env = { ...initial }; globals.maths4uDb = original; });

const all = advancedLessons.filter(l => l.programme === "9231");
test("every 9231 source and both routes use the published lesson and its reviewed teaching material", async () => {
  assert.equal(all.length, 226);
  assert.deepEqual(Object.keys(furtherSources).sort(), all.map(l => l.id).sort());
  const counts: Record<string,number> = {};
  for (const lesson of all) {
    const { deck } = await verifiedDeck(lesson.id);
    assert.equal(deck.path,lesson.path);
    assert.equal(deck.reader,advancedReaderPath(lesson.paper, lesson.topic));
    assert.equal(deck.fullLesson.length,30);
    assert.equal(deck.hour.length,21);
    for (const q of deck.fullLesson) {
      const material = lessonMaterial(deck,q.n);
      assert.ok(material.prompt.includes(q.prompt) && material.hint === q.hint && q.hint.trim());
      assert.ok(material.example && material.concept, lesson.id + " Q" + q.n);
      counts[lesson.paper] = (counts[lesson.paper] ?? 0) + 1;
      const turn = furtherTurn(material,"hint");
      assert.ok(turn.simulate().includes(q.hint));
      assert.ok(!turn.body.store);
      assert.deepEqual(Object.keys(JSON.parse(turn.body.input)),["paper","exercise","action","choices"]);
    }
  }
  assert.deepEqual(counts, { fp1:1890, fp2:1830, fm:1560, fs:1500 });
  await assert.rejects(verifiedDeck("p1Discriminant"));
  await assert.rejects(verifiedDeck("__proto__"));
});

const actor = { id:"fixture-only",username:"sample-user",status:"ACTIVE",roles:[{role:"STUDENT"}] } as RequestView["actor"];
const view = { actor, real:actor, sessionId:"sample-session", lens:null };
const token = "local-test-only";
function prepare() {
  process.env.MATHS4U_ENV = "production";
  process.env.APP_URL = "https://arena.maths4u.sbs";
  delete process.env.ARENA_TUTOR_QA_GRANT;
  process.env.ARENA_TUTOR_OPENAI_API_KEY = "sk-proj-" + randomUUID();
  const data = { user: actor!.id, username:actor!.username, courses:["9231"], project:"proj_fake",
    issued: Date.now()-600,until:Date.now()+120000,reason:"owner-approved",schoolApproved:true,age:"eligible" };
  process.env.ARENA_TUTOR_OPENAI_GRANT = JSON.stringify(data);
  const rows: string[] = [];
  const tx = {
    $queryRaw: async () => [{ id:actor!.id }],
    usageEvent:{
      count:async ({where}:{where:{requestKey?:{startsWith:string}}}) =>
        rows.filter(row=>row.startsWith(where.requestKey?.startsWith??"")).length,
      create:async ({data}:{data:{requestKey:string}}) => {
        if(rows.includes(data.requestKey))throw Error("duplicate");
        rows.push(data.requestKey);
      },
    },
    feature:{upsert:async()=>{}},
  };
  const state={room:0,visible:1,rows,data};
  globals.maths4uDb = {
    lesson:{count:async()=>state.visible}, classPresentationLibrary:{count:async()=>state.room},
    $transaction: (run:(client: typeof tx)=>Promise<unknown>) => run(tx),
  };
  return state;
}

function completed(move: string) {
  return { status:"completed", output:[{type:"message", role:"assistant", content:[
    {type:"output_text",text:JSON.stringify({move})}]}] };
}

test("four papers, shared question limits, denied sessions, stale tickets and no learner data in OpenAI", async t => {
  const state = prepare();
  const sent: string[] = [];
  t.mock.method(globalThis,"fetch", async (_:string,init:RequestInit) => {
    sent.push(String(init.body));
    return Response.json(completed("target"));
  });
  for(const paper of ["fp1","fp2","fs","fm"]) {
    const id=all.find(l => l.paper===paper)!.id;
    const source = { id,kind:"lesson" }, other = {id,kind:"practice"};
    const a=await openFurther(view,token,source), b=await openFurther(view,token,other);
    assert.equal(a?.mode,"openai");
    assert.equal(a?.practice,undefined);
    assert.equal(b?.practice?.cards.length,30);
    assert.notEqual(a?.ticket,b?.ticket);
    const req={source,ticket:a!.ticket,n:30,action:"hint",request:randomUUID()};
    const ask=(extra:object)=>askFurther(view,token,{...req,...extra});
    await assert.rejects(ask({source:other}));
    await assert.rejects(ask({n:31}));
    await assert.rejects(ask({prompt:"user-supplied"}));
    await assert.rejects(askFurther({...view,sessionId:"different"},token,req));
    await assert.rejects(askFurther({...view,lens:{mode:"ROLE"} as RequestView["lens"]},token,req));
    const first = await ask({});
    assert.ok("remaining" in first && first.remaining === 2);
    assert.equal((await ask({})).assisted,false);
    const second = await ask({source:other,ticket:b!.ticket,request:randomUUID()});
    assert.ok("remaining" in second && second.remaining === 1);
  }
  assert.equal(sent.length,8);
  assert.equal(state.rows.length,8);
  for(const raw of sent)assert.doesNotMatch(raw,/fixture-only|sample-user|sample-session|local-test-only|proj_fake/);
  const input={id:all[0].id,kind:"practice"};
  assert.equal(await openFurther(undefined,token,input),null);
  state.room=1;
  await assert.rejects(openFurther(view,token,input));
  state.room=0; state.visible=0;
  await assert.rejects(openFurther(view,token,input));
  state.visible=1;
  for (const deny of [{user:"another"}, {courses:["9709"]}, {until:0}]) {
    process.env.ARENA_TUTOR_OPENAI_GRANT=JSON.stringify({...state.data,...deny});
    assert.equal(await openFurther(view,token,input),null);
  }
  assert.equal(sent.length,8);
});

test("bank access requires the public original current English version and ignores arbitrary model text", async () => {
  prepare();
  const row = { id:"version-a",syllabus:"9231", texts:[{statement:"<p>Find \\(x\\).</p>",hint:"<p>Compare signs.</p>"}] };
  Object.assign(globals.maths4uDb!,{task:{findFirst:async ({where}:{where:{AND:Record<string,unknown>[]}})=>{
    const gate = where.AND[0];
    assert.equal(gate.origin,"ORIGINAL");
    assert.equal(gate.examArchivedAt,null);
    assert.equal(gate.archivedAt,null);
    assert.equal(gate.featureKey,null);
    assert.ok(gate.NOT && gate.lessons);
    return { versions:[row],lessons:[{lesson:{topic:{course:{slug:"maths4u-9231-fp1"}}}}] };
  }}});
  const source = {kind:"bank",id:"task-a",version:row.id};
  const access=await openFurther(view,token,source);
  assert.ok(access?.ticket);
  row.id="new-version";
  await assert.rejects(openFurther(view,token,source));
  assert.equal(plainMath(row.texts[0].statement),"Find ~x~.");
  const turn=furtherTurn({paper:"fp1",prompt:"Find x",hint:"Look at signs."},"check");
  assert.throws(()=>turn.read(completed("force")));
  assert.throws(()=>turn.read(completed("arbitrary")));
  assert.match(turn.read(completed("algebra")),/Look at signs/);
});
