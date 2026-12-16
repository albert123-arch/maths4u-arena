import assert from "node:assert/strict";
import { test } from "node:test";
import { presentationRole, privateHeaders, type PresentationAccess } from "../src/lib/presentation-access";
import { libraryData, presentationDocument, updateLibrary } from "../src/lib/presentation-library";
import { AppError } from "../src/lib/errors";

const now = Date.UTC(2026, 11, 13, 4);
const library = { ownerId: "first", roomId: "second", roomEnabled: true, roomExpiresAt: new Date(now + 1) };
const owner = { id: "first", status: "ACTIVE" } as const;
const room = { id: "second", status: "ACTIVE" } as const;

test("only the two bound, active accounts can present outside preview", () => {
  assert.equal(presentationRole(library, owner, false, now), "owner");
  assert.equal(presentationRole(library, room, false, now), "room");
  assert.equal(presentationRole(null, owner, false, now), null);
  assert.equal(presentationRole(library, null, false, now), null);
  assert.equal(presentationRole(library, { ...owner, id: "another-admin" }, false, now), null);
  for (const actor of [owner, room]) {
    assert.equal(presentationRole(library, actor, true, now), null);
    assert.equal(presentationRole(library, { ...actor, status: "BLOCKED" }, false, now), null);
  }
});

test("expiration is exclusive, revocation and unlinking do not affect the owner", () => {
  assert.equal(presentationRole(library, room, false, now + 1), null);
  assert.equal(presentationRole({ ...library, roomExpiresAt: null }, room, false), "room");
  for (const row of [{ ...library, roomEnabled: false }, { ...library, roomId: null }]) {
    assert.equal(presentationRole(row, room, false, now), null);
    assert.equal(presentationRole(row, owner, false, now), "owner");
  }
});

const access = {
  library: { ...library, roomExpiresAt: null, pinnedId: null, revision: 1 },
  role: "owner", actor: owner, session: "current-tab", archive0606: true, archive9231: true, archive9709: true,
} as PresentationAccess;

test("the private catalogue excludes paths, account identifiers, timetable and room settings", () => {
  const catalogue = libraryData({ ...access, role: "room" });
  assert.equal(catalogue.items.length, 1007);
  assert.equal(catalogue.items.filter(item => item.modes.includes("short")).length, 914);
  assert.doesNotMatch(JSON.stringify(catalogue), /\.html|\.pdf|\.pptx|ownerId|roomId|"room"|calendar|slots|schedule|planner/i);
  assert.equal(libraryData(access).room?.enabled, true);
  assert.match(privateHeaders["Cache-Control"], /private, no-store/);
  assert.match(privateHeaders["X-Robots-Tag"], /noindex/);
});

test("the past-paper presentation requires both grants and its dedicated archive route", async () => {
  const restricted = libraryData(access).items.filter(item => item.archive);
  assert.equal(restricted.length, 97);
  assert.equal(restricted.filter(item => item.archive === "9231").length, 53);
  assert.equal(restricted.filter(item => item.archive === "9709").length, 43);
  const key = "logarithms-12";
  assert.deepEqual(restricted.filter(item => item.archive === "0606").map(item => item.id), [key]);
  const limited = { ...access, archive0606: false, library: { ...access.library, pinnedId: key } };
  const view = libraryData(limited);
  assert.equal(view.items.length, 1006);
  assert.equal(view.pinnedId, null);
  assert.doesNotMatch(JSON.stringify(view), /logarithms-12/);
  for (const mode of ["full", "short"]) {
    await assert.rejects(presentationDocument(access, key, mode), /NOT_FOUND/);
    await assert.rejects(presentationDocument(limited, key, mode, true), /NOT_FOUND/);
  }
  await assert.rejects(presentationDocument(access, "angles-1", "full", true), /NOT_FOUND/);
  await assert.rejects(presentationDocument(access, "angles-1", "constructor"), /NOT_FOUND/);
  await assert.rejects(updateLibrary(limited, { type: "pin", id: key, revision: 1 }), /NOT_FOUND/);
});

test("each paper requires its own grant for catalogue, direct links, pins and both lesson modes", async () => {
  for (let mask = 0; mask < 8; mask++) {
    const archive0606 = !!(mask & 1), archive9231 = !!(mask & 2), archive9709 = !!(mask & 4);
    const scope = { ...access, archive0606, archive9231, archive9709 };
    const items = libraryData(scope).items;
    assert.equal(items.length, 910 + Number(archive0606) + 53 * Number(archive9231) + 43 * Number(archive9709));
    for (const [id, allowed] of [["logarithms-12", archive0606], ["fm9231-fp1-c06-l21", archive9231],
      ["fm9231-fm-c15-l26", archive9231], ["fm9231-fm-c15-l28", archive9709],
      ["fm9231-fp2-c24-l54", archive9231], ["m9709-p1-c04-l07", archive9709],
      ["m9709-p23-c02-l14", archive9709]] as const) {
      assert.equal(items.some(x => x.id === id), allowed);
      assert.equal(libraryData({ ...scope, library: { ...scope.library, pinnedId: id } }).pinnedId, allowed ? id : null);
      for (const mode of ["full", "short"]) {
        await assert.rejects(presentationDocument(scope, id, mode), /NOT_FOUND/);
        if (!allowed) await assert.rejects(presentationDocument(scope, id, mode, true), /NOT_FOUND/);
      }
      if (!allowed) await assert.rejects(updateLibrary(scope, { type: "pin", id, revision: 1 }), /NOT_FOUND/);
    }
  }
});

test("reject room writes, arbitrary accounts, stale versions, unapproved decks and schedules before writing", async () => {
  const rejected = (status: number) => (error: unknown) => error instanceof AppError && error.status === status;
  const pin = { type: "pin", id: "data", revision: 1 };
  await assert.rejects(updateLibrary({ ...access, role: "room" }, pin), rejected(403));
  await assert.rejects(updateLibrary(access, { ...pin, revision: 2 }), rejected(409));
  for (const change of [
    { ...pin, id: "../other.html" },
    { type: "schedule", revision: 1 },
    { type: "room", enabled: true, expires: null, roomId: "third", revision: 1 },
    { type: "room", enabled: true, expires: "2026-02-31T12:00", revision: 1 },
    { type: "room", enabled: true, expires: "2000-01-01T12:00", revision: 1 },
  ]) await assert.rejects(updateLibrary(access, change), rejected(400));
});
