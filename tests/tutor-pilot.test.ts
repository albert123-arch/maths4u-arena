import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { test, afterEach } from "node:test";
import katex from "katex";
import type { RequestView } from "../src/lib/request-view";
import { assess } from "../src/lib/public-number-tools";
import { coachingTurn, pilotRequest, reviewedCard, reviews, type PilotId, type PilotItem } from "../src/lib/tutor-coach";
import { Pilot } from "../src/lib/tutor-pilot";

const ids: PilotId[] = ["fp1VectorBasics", "p1Discriminant"];
const learner = { id: "synthetic-test", status: "ACTIVE", roles: [{ role: "STUDENT" }] } as RequestView["actor"];
const view: RequestView = { sessionId: "local-session", actor: learner, real: learner, lens: null };
const grant = { user: learner!.id, until: 900000, age: "eligible", schoolApproved: true, courses: ["9231", "9709"], reason: "QA" };
const token = "synthetic-session-token";
const saved = { ...process.env };
afterEach(() => { process.env = { ...saved }; });
function setup(changes = {}) {
  process.env.MATHS4U_ENV = "test";
  process.env.APP_URL = "http://127.0.0.1:3158";
  process.env.ARENA_TUTOR_QA_GRANT = JSON.stringify({ ...grant, ...changes });
  return new Pilot(async () => true, () => 100);
}
function ask({ ticket, surface, version, uid }: PilotItem, changes = {}) {
  return { ticket, surface, version, uid, action: "hint", request: randomUUID(), ...changes };
}

test("two pinned original cards, the ordinary checker, and independent mathematical checks", () => {
  const fp = reviewedCard(ids[0])!, p1 = reviewedCard(ids[1])!;
  const dot = (k: number) => 2 * 1 - k + 1;
  assert.equal(dot(Number(fp.answer)), 0);
  assert.equal(dot(2), 1);
  assert.equal(4 + 2 * -5 + 6, 0);
  const [d, x] = p1.answer.split(",").map(Number);
  assert.equal(d, 6 ** 2 - 4 * (-3) * (-3));
  assert.equal(-3 * x ** 2 + 6 * x - 3, 0);
  assert.equal(-6 * x + 6, 0);
  assert.equal(2 * (-2) ** 2 + 8 * -2 + 8, 0);
  for (const card of [fp, p1]) {
    assert.ok(assess(card, card.answer.split(",")).correct);
    assert.equal(assess(card, ["999", "999"].slice(0, card.answer.split(",").length)).correct, false);
  }
  const before = fp.prompt;
  try {
    fp.prompt += " ";
    assert.equal(reviewedCard(ids[0]), undefined);
  } finally { fp.prompt = before; }
});

test("only the named local QA account and programmes, no lens, no unverified age or school", async () => {
  const role = (role: string) => ({ ...learner, roles: [{ role }] }) as RequestView["actor"];
  const open = (p: Pilot, ctx: RequestView = view) => p.item(ctx, token, ids[0], "lesson");
  for (const change of [{ user: "another" }, { until: 100 }, { until: 3600200 }, { courses: ["9709"] },
    { courses: ["0580"] }, { age: "unknown" }, { schoolApproved: false }, { reason: "trial" }]) {
    assert.equal(await open(setup(change)), undefined);
  }
  const p = setup();
  assert.equal(await open(p, { ...view, actor: null, real: null }), undefined);
  assert.equal(await open(p, { ...view, sessionId: null }), undefined);
  for (const mode of ["USER", "ROLE"]) {
    assert.equal(await open(p, { ...view, lens: { mode } as RequestView["lens"] }), undefined);
  }
  delete process.env.ARENA_TUTOR_QA_OWNER_ID;
  for (const roleName of ["TEACHER", "ADMIN"]) {
    const a = role(roleName);
    assert.equal(await open(p, { ...view, actor: a, real: a }), undefined);
  }
  assert.ok(await open(p));
  process.env.APP_URL = "https://example.org";
  assert.equal(await open(p), undefined);
  setup();
  process.env.MATHS4U_ENV = "production";
  assert.equal(await open(p), undefined);
  setup();
  delete process.env.ARENA_TUTOR_QA_GRANT;
  assert.equal(await open(p), undefined);
});

test("every use rechecks visibility, session, expiry, scope, active grant and exact ticket", async () => {
  setup();
  let visible = true, now = 100;
  const pilot = new Pilot(async () => visible, () => now);
  const item = (await pilot.item(view, token, ids[0], "lesson"))!;
  const req = ask(item);
  for (const change of [{ surface: "practice" }, { ticket: "x".repeat(64) }, { surface: "assignment" },
    { surface: "exam" }, { surface: "board" }, { surface: "archive" }, { uid: ids[1], version: reviews[ids[1]].version }]) {
    await assert.rejects(pilot.ask(view, token, { ...req, ...change }));
  }
  await assert.rejects(pilot.ask(view, "changed", req));
  await assert.rejects(pilot.ask({ ...view, sessionId: "other" }, token, req));
  visible = false;
  await assert.rejects(pilot.ask(view, token, req));
  visible = true;
  now = grant.until;
  await assert.rejects(pilot.ask(view, token, req));
  now = 110;
  delete process.env.ARENA_TUTOR_QA_GRANT;
  await assert.rejects(pilot.ask(view, token, req));
});

test("practice works before opening the lesson and shares one allowance across tabs", async t => {
  const network = t.mock.method(globalThis, "fetch", () => { throw new Error("external request"); });
  const p = setup();
  for (const uid of ids) {
    const practice = (await p.item(view, token, uid, "practice"))!;
    const request = ask(practice);
    const first = await p.ask(view, token, request);
    assert.equal(first.assisted, true);
    assert.equal((await p.ask(view, token, request)).assisted, false);
    const lesson = (await p.item(view, token, uid, "lesson"))!;
    assert.notEqual(lesson.ticket, practice.ticket);
    assert.strictEqual(lesson.card, practice.card);
    const burst = await Promise.all([lesson, practice, lesson, practice].map(i => p.ask(view, token, ask(i))));
    assert.equal(burst.filter(r => r.assisted).length, 2);
    assert.equal((await p.ask(view, token, ask(lesson))).assisted, false);
  }
  assert.equal(network.mock.callCount(), 0);
});

test("bounded actions, signed terms, KaTeX and no answers, notes or identity in provider input", async () => {
  const p = setup();
  for (const uid of ids) {
    const item = (await p.item(view, token, uid, "practice"))!;
    for (const bad of [{ step: "sign" }, { uid: "__proto__" }, { version: "0".repeat(64) },
      { action: "step", step: "constructor" }, { action: "step", step: "student name" },
      { action: "mistake" }, { notes: "secret" }, { answer: "123" }, { action: "chat" }, { course: "9709" }]) {
      assert.equal(pilotRequest.safeParse(ask(item, bad)).success, false);
    }
    for (const action of ["step", "mistake", "explain", "hint", "example"]) {
      const steps = ["step", "mistake"].includes(action) ? ["unsure", ...item.steps.map(s => s.id)] : [undefined];
      for (const step of steps) {
        const turn = coachingTurn(pilotRequest.parse(ask(item, { action, step })));
        assert.equal(turn.body.store, false);
        assert.equal(turn.body.text.format.strict, true);
        assert.deepEqual(Object.keys(JSON.parse(turn.body.input)), ["course", "question", "action", ...(step && step !== "unsure" ? ["working"] : [])]);
        assert.ok(!JSON.stringify(turn.body).includes(item.ticket));
        const text = turn.read(turn.simulate());
        assert.ok(text.split(/\s+/).length <= 70);
        if (step === "unsure") assert.match(text, /need one step/);
        if (step === "cross" && action === "mistake") assert.match(text, /sine/);
        if (step === "denominator" && action === "mistake") assert.match(text, /factor of two/);
        if (step === "formula" && action === "mistake") assert.match(text, /correct/);
        assert.doesNotMatch(text, /~t=3~|~x=1~|~D=0~|<[^>]*>/);
        const pieces = text.split("~");
        assert.equal(pieces.length % 2, 1);
        pieces.forEach((piece, i) => { if (i % 2) katex.renderToString(piece, { strict: "error", throwOnError: true }); });
      }
    }
  }
});

test("provider output cannot introduce arbitrary feedback, wrong moves, refusals or incomplete results", async () => {
  const p = setup();
  const item = (await p.item(view, token, ids[1], "lesson"))!;
  const turn = coachingTurn(pilotRequest.parse(ask(item)));
  for (const text of ["not JSON", '{"move":"hint","html":"<img>"}', '{"move":"mistake"}', '{"move":"constructor"}']) {
    const res = turn.simulate();
    res.output[0].content[0].text = text;
    assert.throws(() => turn.read(res));
  }
  assert.throws(() => turn.read({ ...turn.simulate(), status: "incomplete" }));
  const refusal = turn.simulate();
  refusal.output[0].content[0].type = "refusal";
  assert.throws(() => turn.read(refusal));
});
