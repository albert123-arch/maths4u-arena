import assert from "node:assert/strict";
import { test } from "node:test";
import { presentationRole, privateHeaders, type PresentationAccess } from "../src/lib/presentation-access";
import { libraryData, presentationDocument, updateLibrary } from "../src/lib/presentation-library";
import { AppError } from "../src/lib/errors";

const now = Date.UTC(2026, 11, 13, 4);
const library = { ownerId: "first", roomId: "second", roomEnabled: true, roomExpiresAt: new Date(now + 1) };
const owner = { id: "first", status: "ACTIVE" } as const;
const room = { id: "second", status: "ACTIVE" } as const;

test("only the two bound, active accounts receive full access outside preview", () => {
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
  role: "owner", actor: owner, session: "current-tab", archive0580: true, archive0606: true, archive9231: true, archive9709: true,
} as PresentationAccess;

test("the private catalogue excludes paths, account identifiers, timetable and room settings", () => {
  const catalogue = libraryData({ ...access, role: "room" });
  assert.equal(catalogue.items.length, 2576);
  assert.equal(catalogue.items.filter(item => item.modes.includes("short")).length, 2483);
  assert.doesNotMatch(JSON.stringify(catalogue), /\.html|\.pdf|\.pptx|ownerId|roomId|"room"|calendar|slots|schedule|planner/i);
  assert.equal(libraryData(access).room?.enabled, true);
  assert.match(privateHeaders["Cache-Control"], /private, no-store/);
  assert.match(privateHeaders["X-Robots-Tag"], /noindex/);
});

test("Further Maths students can only read the four 9231 courses, including via direct links", async () => {
  const student: PresentationAccess = {
    ...access, role: "furtherStudent", archive0580: false, archive0606: false, archive9709: false, archive9231: false,
    library: { ...access.library, pinnedId: "symmetry" },
  };
  const view = libraryData(student);
  assert.deepEqual(view.courses.map(([code]) => code), ["9231 FP1", "9231 FP2", "9231 FM", "9231 FS"]);
  assert.equal(view.items.length, 639);
  assert.ok(view.items.every(item => item.course.startsWith("9231 ") && !item.archive));
  assert.equal(view.room, undefined);
  assert.equal(view.pinnedId, null);
  const withArchive = libraryData({ ...student, archive9231: true });
  assert.equal(withArchive.items.length, 692);
  assert.equal(withArchive.items.filter(item => item.archive === "9231").length, 53);
  for (const mode of ["short", "full"]) {
    for (const id of ["symmetry", "ls0862-s9-c30-l01", "ig0580-c01-l01", "am0606-c01-l01", "m9709-p1-c01-l01"]) {
      await assert.rejects(presentationDocument(student, id, mode), /NOT_FOUND/);
    }
    await assert.rejects(presentationDocument(student, "fm9231-fp1-c06-l21", mode, true), /NOT_FOUND/);
    await assert.rejects(presentationDocument({ ...student, archive9231: true }, "fm9231-fp1-c06-l21", mode), /NOT_FOUND/);
    await assert.rejects(presentationDocument({ ...student, archive0606: true }, "logarithms-12", mode, true), /NOT_FOUND/);
    await assert.rejects(presentationDocument({ ...student, archive0580: true }, "ig0580-c24-l17", mode, true), /NOT_FOUND/);
  }
  await assert.rejects(updateLibrary(student, { type: "pin", id: "fm9231-fp1-c06-l01", revision: 1 }), /OWNER_ONLY/);
  await assert.rejects(updateLibrary(student, { type: "room", enabled: false, expires: null, revision: 1 }), /OWNER_ONLY/);
});

test("the past-paper presentation requires both grants and its dedicated archive route", async () => {
  const restricted = libraryData(access).items.filter(item => item.archive);
  assert.equal(restricted.length, 235);
  assert.equal(restricted.filter(item => item.archive === "0580").length, 27);
  assert.equal(restricted.filter(item => item.archive === "9231").length, 53);
  assert.equal(restricted.filter(item => item.archive === "9709").length, 103);
  const key = "logarithms-12";
  const additional = restricted.filter(item => item.archive === "0606");
  const practice = [
    [16, 17, 18], [18, 19, 20], [9, 10], [9], [12], [9, 10], [], [12, 13, 14],
    [24, 25, 26, 27], [9, 10, 11, 12], [24, 25, 26, 29, 30], [21, 22, 23, 24, 25, 26],
    [9, 10, 11, 12], [11, 12, 13, 14, 15], [13, 15, 16, 17, 18], [7, 8, 9, 10],
  ];
  assert.deepEqual(additional.map(item => [item.course, item.chapterNumber, item.n]),
    practice.flatMap((numbers, index) => numbers.map(n => ["0606", index + 1, n])));
  const limited = { ...access, archive0606: false, library: { ...access.library, pinnedId: key } };
  const view = libraryData(limited);
  assert.equal(view.items.length, 2524);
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
  for (let mask = 0; mask < 16; mask++) {
    const archive0606 = !!(mask & 1), archive9231 = !!(mask & 2), archive9709 = !!(mask & 4), archive0580 = !!(mask & 8);
    const scope = { ...access, archive0580, archive0606, archive9231, archive9709 };
    const items = libraryData(scope).items;
    assert.equal(items.length, 2341 + 27 * Number(archive0580) + 52 * Number(archive0606) +
      53 * Number(archive9231) + 103 * Number(archive9709));
    for (const [id, allowed] of [["ig0580-c12-l13", archive0580], ["ig0580-c24-l17", archive0580],
      ["logarithms-12", archive0606], ["fm9231-fp1-c06-l21", archive9231],
      ["fm9231-fm-c15-l26", archive9231], ["fm9231-fm-c15-l28", archive9709],
      ["fm9231-fp2-c24-l54", archive9231], ["m9709-p1-c04-l07", archive9709],
      ["m9709-p23-c02-l14", archive9709], ["m9709-p23-c03-l15", archive9709],
      ["m9709-m-c06-l08", archive9709], ["am0606-c02-l18", archive0606], ["am0606-c06-l09", archive0606],
      ["am0606-c01-l16", archive0606], ["am0606-c11-l29", archive0606], ["am0606-c16-l07", archive0606]] as const) {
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
