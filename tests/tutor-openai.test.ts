import { test, afterEach } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { checkTutorRelease, Pilot } from "../src/lib/tutor-pilot";
import { reserveTutorRequest } from "../src/lib/tutor-openai";
import { reviews, type PilotItem } from "../src/lib/tutor-coach";
import type { RequestView } from "../src/lib/request-view";

const saved = { ...process.env };
afterEach(() => { process.env = { ...saved }; });
const data = {
  user: "synthetic-account", username: "test-learner", courses: ["9231", "9709"], age: "eligible",
  schoolApproved: true, reason: "owner-approved", project: "proj_fixture", issued: 50, until: 900000,
};
const token = "local-session-token";
const actor = { id: data.user, username: data.username, status: "ACTIVE", roles: [{ role: "STUDENT" }] } as RequestView["actor"];
const view = { real: actor, actor, lens: null, sessionId: "mock-session" };
function setup() {
  process.env.APP_URL = "http://127.0.0.1:3162";
  process.env.MATHS4U_ENV = "development";
  delete process.env.ARENA_TUTOR_QA_GRANT;
  process.env.ARENA_TUTOR_OPENAI_API_KEY = "sk-proj-" + randomUUID();
  process.env.ARENA_TUTOR_OPENAI_GRANT = JSON.stringify(data);
}
const ask = ({ uid, ticket, surface, version }: PilotItem) => ({ uid, ticket, surface, version, action: "hint", request: randomUUID() });

test("live path needs the dedicated key, exact recipient, approved age, date and application", async () => {
  setup();
  const pilot = new Pilot(async () => true, () => 100);
  const open = () => pilot.item(view, token, "fp1VectorBasics", "lesson");
  assert.equal((await open())?.mode, "openai");
  for (const change of [{ username: "renamed" }, { user: "wrong" }, { until: 99 }, { issued: 101 },
    { age: "unknown" }, { schoolApproved: false }, { reason: "QA" }, { project: "" }, { courses: ["9709"] }]) {
    process.env.ARENA_TUTOR_OPENAI_GRANT = JSON.stringify({ ...data, ...change });
    assert.equal(await open(), undefined);
  }
  setup();
  process.env.MATHS4U_ENV = "test";
  assert.equal(await open(), undefined);
  process.env.MATHS4U_ENV = "production";
  assert.equal(await open(), undefined);
  process.env.APP_URL = "https://arena.maths4u.sbs";
  assert.equal((await open())?.mode, "openai");
  delete process.env.ARENA_TUTOR_OPENAI_API_KEY;
  assert.equal(await open(), undefined);
});

test("mocked Responses checks scope, approved inputs and validated output with reasoning items", async t => {
  setup();
  process.env.APP_URL = "https://arena.maths4u.sbs";
  process.env.MATHS4U_ENV = "production";
  const reserve = t.mock.fn(async () => 2);
  const pilot = new Pilot(async () => true, () => 100, reserve);
  const sent: Request[] = [];
  t.mock.method(globalThis, "fetch", async (url: string, options: RequestInit) => {
    sent.push(new Request(url, options));
    return Response.json({ status: "completed", output: [{ type: "reasoning" }, { type: "message", role: "assistant",
      content: [{ type: "output_text", text: JSON.stringify({ move: "concept" }) }] }] });
  });
  for (const uid of ["fp1VectorBasics", "p1Discriminant"] as const) {
    for (const surface of ["practice", "lesson"] as const) {
      const item = (await pilot.item(view, token, uid, surface))!;
      assert.equal(item.mode, "openai");
      assert.equal(item.surface, surface);
      const answer = await pilot.ask(view, token, ask(item));
      assert.equal(answer.text, reviews[uid].explain);
      const req = sent.at(-1)!;
      assert.equal(req.url, "https://api.openai.com/v1/responses");
      assert.equal(req.headers.get("OpenAI-Project"), data.project);
      assert.equal(req.redirect, "error");
      const body = await req.text();
      const payload = JSON.parse(body);
      assert.equal(payload.model, "gpt-6.3-astra");
      assert.equal(payload.service_tier, "default");
      assert.equal(payload.store, false);
      for (const secret of [item.ticket, data.user, data.username, token, data.project, item.card.steps[0]]) {
        assert.ok(!body.includes(secret));
      }
    }
  }
  assert.equal(sent.length, 4);
  assert.equal(reserve.mock.callCount(), 4);
});

test("the durable reservation locks the learner before counting and retains duplicate and daily limits", async () => {
  const globalDb = globalThis as { maths4uDb?: unknown };
  const original = globalDb.maths4uDb;
  const rows = new Set<string>();
  let locked = false;
  const tx = {
    $queryRaw: async (sql: TemplateStringsArray, id: string) => {
      assert.match(sql.join("?"), /FOR UPDATE/);
      locked = true;
      return id === data.user ? [{ id }] : [];
    },
    feature: { upsert: async () => {} },
    usageEvent: {
      count: async ({ where }: {where:{userId:string;featureKey:string;requestKey?:{startsWith:string};createdAt:{gte:Date}}}) => {
        assert.ok(locked);
        assert.equal(where.userId, data.user);
        assert.equal(where.featureKey, "arena.tutor");
        assert.equal(where.createdAt.gte.getTime(), 0);
        return [...rows].filter(key => key.startsWith(where.requestKey?.startsWith ?? "")).length;
      },
      create: async ({ data: row }: {data:{requestKey:string;units:number}}) => {
        assert.equal(row.units, 1);
        if (rows.has(row.requestKey)) throw new Error("duplicate");
        rows.add(row.requestKey);
      },
    },
  };
  globalDb.maths4uDb = { $transaction: (run: (client: typeof tx) => Promise<unknown>) => {
    locked = false;
    return run(tx);
  } };
  try {
    const put = (request: string) => reserveTutorRequest(data.user, "fp1VectorBasics", request, 500);
    assert.equal(await put("first"), 2);
    await assert.rejects(put("first"), /duplicate/);
    assert.equal(await put("second"), 1);
    assert.equal(await put("third"), 0);
    assert.equal(await put("fourth"), undefined);
    assert.equal(await reserveTutorRequest("inactive", "p1Discriminant", "other", 500), undefined);
    while (rows.size < 10) rows.add("earlier:" + rows.size);
    assert.equal(await reserveTutorRequest(data.user, "p1Discriminant", "blocked", 500), undefined);
    assert.equal(rows.size, 10);
  } finally { globalDb.maths4uDb = original; }
});

test("only the authenticated owner can run a single sample per card, charged to the owner", async t => {
  setup();
  const now = Date.now();
  process.env.ARENA_TUTOR_OPENAI_GRANT = JSON.stringify({ ...data, issued: now - 100, until: now + 120000 });
  const owner = { id: "owner", status: "ACTIVE", roles: [{ role: "ADMIN" }] } as RequestView["actor"];
  const signedIn = { real: owner, actor: owner, lens: null, sessionId: "owner-session" };
  const globalDb = globalThis as { maths4uDb?: unknown };
  const original = globalDb.maths4uDb;
  const reserved = new Set<string>();
  let ownerId = "another", learner = actor, visible = 0;
  const tx = {
    $queryRaw: async (_: unknown, user: string) => user === "owner" ? [{ id: user }] : [],
    feature: { upsert: async () => {} },
    usageEvent: {
      count: async () => 0,
      create: async ({ data: row }: {data:{userId:string;requestKey:string}}) => {
        assert.equal(row.userId, "owner");
        if (reserved.has(row.requestKey)) throw new Error("duplicate");
        reserved.add(row.requestKey);
      },
    },
  };
  globalDb.maths4uDb = {
    classPresentationLibrary: { findUnique: async () => ({ ownerId }), count: async () => 0 },
    user: { findUnique: async () => learner }, lesson: { count: async () => visible },
    $transaction: (run: (client: typeof tx) => Promise<unknown>) => run(tx),
  };
  const mock = t.mock.method(globalThis, "fetch", async (_: string, options: RequestInit) => {
    assert.doesNotMatch(String(options.body), /synthetic-account|test-learner|owner-session/);
    return Response.json({ status: "completed", output: [{ type: "message", role: "assistant",
      content: [{ type: "output_text", text: JSON.stringify({ move: "mistake" }) }] }] });
  });
  try {
    await assert.rejects(checkTutorRelease(signedIn));
    process.env.MATHS4U_ENV = "production";
    process.env.APP_URL = "https://arena.maths4u.sbs";
    await assert.rejects(checkTutorRelease(signedIn));
    ownerId = "owner";
    await assert.rejects(checkTutorRelease(undefined));
    await assert.rejects(checkTutorRelease(view));
    await assert.rejects(checkTutorRelease({ ...signedIn, lens: { mode: "ROLE" } as RequestView["lens"] }));
    await assert.rejects(checkTutorRelease(signedIn));
    visible = 1;
    learner = { ...actor!, username: "renamed" };
    await assert.rejects(checkTutorRelease(signedIn));
    learner = actor;
    assert.equal(mock.mock.callCount(), 0);
    const rows = await checkTutorRelease(signedIn);
    assert.deepEqual(rows.map(row => row.result), ["Expected hint received", "Expected hint received"]);
    await checkTutorRelease(signedIn);
    assert.equal(mock.mock.callCount(), 2);
    assert.equal(reserved.size, 2);
  } finally { globalDb.maths4uDb = original; }
});

test("failed reservations, revoked access and provider errors do not retry or disclose details", async t => {
  setup();
  const mock = t.mock.method(globalThis, "fetch", async () => new Response("sensitive error", { status: 429 }));
  const pilot = new Pilot(async () => true, () => 100, async () => 1);
  const item = (await pilot.item(view, token, "p1Discriminant", "lesson"))!;
  const result = await pilot.ask(view, token, ask(item));
  assert.equal(mock.mock.callCount(), 1);
  assert.equal(result.assisted, false);
  assert.doesNotMatch(result.text, /sensitive/);
  for (const reserve of [async () => undefined, async () => { throw new Error("db"); },
    async () => { delete process.env.ARENA_TUTOR_OPENAI_GRANT; return 1; }]) {
    const blocked = new Pilot(async () => true, () => 100, reserve);
    assert.equal((await blocked.ask(view, token, ask(item))).assisted, false);
  }
  assert.equal(mock.mock.callCount(), 1);
});
