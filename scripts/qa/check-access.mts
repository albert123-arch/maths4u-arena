/** HTTP matrix for access-fixture.mts. No remote hosts, redirects or grant writes. */
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { sources } from "../../src/lib/presentation-decks";

const base = "http://127.0.0.1:3163";
assert.equal(process.env.MATHS4U_ENV, "test");
assert.equal(process.env.APP_URL, base);
assert.match(process.env.QA_ACCESS_KEY ?? "", /^[a-f0-9]{32}$/);
const codes = ["0580", "0606", "9231", "9709"];
const archive = "/api/exam-archive";
const slides = "/api/presentations";
const iframe = { "sec-fetch-site": "same-origin", "sec-fetch-dest": "iframe" };
const cases = ["guest", "student", "teacher", "blocked", "expired", "revoked", "future", "ended", "signedOut",
  "asStudent", "asRoom", "former", "slides", "limited", "further", "admin", "owner", "room"];
const checks = new Map<number, number>();
let staleSession = "";
for (const name of cases) {
  const admin = name === "admin" || name === "owner";
  const full = name === "room" || name === "owner";
  const present = full || name === "further" || name === "slides";
  const scope = admin || full ? codes : name === "limited" ? ["9709"] : name === "further" ? ["9231"] : [];
  const token = createHash("sha256").update(process.env.QA_ACCESS_KEY + name).digest("hex");
  const cookie = name === "guest" ? "" : "maths4u_session=" + token;
  const requests = async (path: string, expected: number, marker = "", headers: Record<string, string> = {}, method = "GET") => {
    const label = [name, method, path].join(" ");
    const response = await fetch(base + path, { method, headers: { cookie, ...headers }, redirect: "error" });
    assert.equal(response.status, expected, label);
    if (path !== "/search?q=RestrictedFixture") assert.match(response.headers.get("cache-control") ?? "", /no-store/, label);
    const text = await response.text();
    if (expected === 404 || path.startsWith("/search") || path.startsWith("/api/catalog") || path.startsWith("/api/learning")) {
      // The search page echoes the query prefix. Only the protected records contain the suffix.
      assert(!/RestrictedFixture\d{4}|StaffOnly|%PDF-|Private library/.test(text), label);
    }
    if (!admin) assert(!text.includes("StaffOnly"), label);
    if (marker) assert(text.includes(marker), label + " missing fixture");
    if (method === "HEAD") assert.equal(text.length, 0, label);
    checks.set(expected, (checks.get(expected) ?? 0) + 1);
    return text;
  };
  const me = JSON.parse(await requests("/api/auth/me", 200));
  assert.equal(me.examArchive, !!scope.length, name);
  assert.equal(me.presentations, present, name);
  if (name.startsWith("as")) assert.equal(me.lens.mode, name === "asRoom" ? "USER" : "ROLE");
  const lens: Record<string, string> = me.lens ? { "x-arena-view": String(me.lens.nonce) } : {};
  const status = scope.length ? 200 : 404;
  const overview = await requests(archive, status);
  if (scope.length) {
    const data = JSON.parse(overview);
    assert.equal(data.admin, admin);
    assert.deepEqual(data.syllabuses.sort(), scope);
    for (const rows of [data.papers, data.topics]) assert.deepEqual(rows.map((x: { syllabus: string }) => x.syllabus).sort(), scope);
  }
  await requests("/exam-archive", status);
  await requests(archive + "/grants", admin ? 200 : 404);
  await requests("/presentations", present ? 200 : 404);
  await requests("/api/catalog?browse=public&q=RestrictedFixture", 200, "", lens);
  await requests("/api/learning/search-index", 200, "", lens);
  await requests("/search?q=RestrictedFixture", 200);
  await requests("/api/files/file9709", admin ? 200 : 404, admin ? "RestrictedFixture9709" : "", lens);
  // Test every programme for scoped grants and the room, and a known valid target for every other case.
  for (const code of ["room", "limited", "further"].includes(name) ? codes : ["9709"]) {
    const allow = scope.includes(code);
    const paper = archive + "/papers/p" + code;
    const question = archive + "/questions/q" + code;
    const marker = allow ? "RestrictedFixture" + code : "";
    const paths = [archive + "/topics/t" + code + "?cards=1", paper + "?cards=1", question,
      ...["answer", "hint", "solution", "mark-scheme", "assets/typed-diagram-check", "assets/asset" + code].map(p => question + "/" + p)];
    for (const path of paths) await requests(path, allow ? 200 : 404, marker);
    for (const kind of ["question", "mark-scheme"]) {
      const pdf = paper + "/pdf/" + kind;
      await requests(pdf, allow ? 200 : 404, allow ? marker + kind : "");
      await requests(pdf, allow ? 200 : 404, "", {}, "HEAD");
    }
    await requests(question + "/assets/asset" + code, allow ? 206 : 404, allow ? "<svg" : "", { Range: "bytes=0-3" });
  }
  const collection = await requests(slides + "/library", present ? 200 : 404);
  await requests(slides + "/active", present ? 200 : 404);
  if (present) {
    const data = JSON.parse(collection);
    assert.equal(!!data.room, name === "owner");
    assert(data.items.length > 0);
    assert.deepEqual(data.items.map((i: { id: string }) => i.id).sort(), sources
      .filter(i => (full || i.course.startsWith("9231 ")) && (!i.archive || scope.includes(i.archive)))
      .map(i => i.id).sort());
    if (name === "owner") staleSession = data.session;
    if (name === "room") {
      assert(staleSession);
      await requests(slides + "/library", 404, "", { "x-presentation-session": staleSession });
      await requests(archive, 404, "", { "x-arena-view": "old" });
      await requests(slides + "/active", 404, "", { "x-arena-view": "old" });
    }
  }
  for (const code of ["9231", "9709"]) {
    const plain = sources.find(item => item.course.startsWith(code) && !item.archive)!;
    await requests(slides + "/deck/" + plain.id + "/full", full || (present && code === "9231") ? 200 : 404);
    const linked = sources.find(item => item.archive === code)!;
    const path = "/exam-archive/presentations/" + linked.id + "/full";
    await requests(slides + "/deck/" + linked.id + "/full", 404);
    await requests(path, 404);
    await requests(path, present && scope.includes(code) ? 200 : 404, "", iframe);
  }
  console.log(name, "OK", scope.join(",") || "-", present ? (full ? "library" : "9231") : "-");
}
console.log("HTTP checks by status", Object.fromEntries(checks));
