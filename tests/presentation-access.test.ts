import assert from "node:assert/strict";
import { test } from "node:test";
import { presentationRole, privateHeaders, type PresentationAccess } from "../src/lib/presentation-access";
import { libraryData, updateLibrary } from "../src/lib/presentation-library";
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
  role: "owner", actor: owner, session: "current-tab",
} as PresentationAccess;

test("the private catalogue excludes paths, account identifiers, timetable and room settings", () => {
  const catalogue = libraryData({ ...access, role: "room" });
  assert.equal(catalogue.items.length, 7);
  assert.equal(catalogue.items.filter(item => item.hasShort).length, 3);
  assert.doesNotMatch(JSON.stringify(catalogue), /\.html|\.pdf|\.pptx|ownerId|roomId|"room"|calendar|slots|schedule|planner/i);
  assert.equal(libraryData(access).room?.enabled, true);
  assert.match(privateHeaders["Cache-Control"], /private, no-store/);
  assert.match(privateHeaders["X-Robots-Tag"], /noindex/);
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
