import { randomBytes } from "node:crypto";
import { join } from "node:path";
import { z } from "zod";
import { ensure } from "./errors";
import { libraryId, type PresentationAccess } from "./presentation-access";
import { canReadArchive, catalogue, courses, modeParameters, readPinned, renderDeck, sources } from "./presentation-decks";
import type { PresentationLibrary, PresentationMode } from "./presentation-model";
import { transaction } from "./security";
import { privateStorageRoot } from "./storage-config";

export function presentationRoot() {
  // The live server should only read its private storage, never a checkout or a caller-supplied path.
  if (process.env.MATHS4U_ENV === "test" || process.env.MATHS4U_ENV === "development") {
    if (process.env.ARENA_PRESENTATION_ROOT) return process.env.ARENA_PRESENTATION_ROOT;
    if (process.platform === "win32") return "E:/my folder/arena presentations";
  }
  return join(privateStorageRoot(), "presentations");
}

const id = z.string().refine(value => sources.some(s => s.id === value));
const wallTime = z.string().regex(/^20\d\d-\d\d-\d\dT\d\d:\d\d$/).refine(value => {
  const ms = Date.parse(value + ":00Z");
  return Number.isFinite(ms) && new Date(ms).toISOString().slice(0, 16) === value;
});
const revision = z.number().int().positive();
const changes = z.discriminatedUnion("type", [
  z.object({ type: z.literal("pin"), revision, id: id.nullable() }).strict(),
  z.object({ type: z.literal("room"), revision, enabled: z.boolean(), expires: wallTime.nullable() }).strict(),
]);

function allowedCourse(role: PresentationAccess["role"], course: string) {
  if (role === "owner" || role === "room") return true;
  return role === "furtherStudent" && ["9231 FP1", "9231 FP2", "9231 FM", "9231 FS"].includes(course);
}

export function libraryData(access: PresentationAccess): PresentationLibrary {
  const { library, session, role, archive0580, archive0606, archive9231, archive9709 } = access;
  const { roomId, roomEnabled, roomExpiresAt, pinnedId, revision } = library;
  const items = catalogue.filter(item => allowedCourse(role, item.course) &&
    (!item.archive || canReadArchive(item.archive, access)));
  return {
    courses: courses.filter(([key]) => allowedCourse(role, key)).map(([key, [name]]) => [key, name]),
    items, revision, session, archive0580, archive0606, archive9231, archive9709,
    pinnedId: items.some(item => item.id === pinnedId) ? pinnedId : null,
    ...(role === "owner" && { room: {
      bound: !!roomId, enabled: roomEnabled && (!roomExpiresAt || roomExpiresAt > new Date()),
      expires: roomExpiresAt ? new Date(roomExpiresAt.getTime() + 5 * 3600000).toISOString().slice(0, 16) : null,
    } }),
  };
}

export async function updateLibrary(access: PresentationAccess, input: unknown) {
  const { library, actor, role } = access;
  ensure(role === "owner", 403, "OWNER_ONLY");
  const result = changes.safeParse(input);
  ensure(result.success, 400, "INVALID_CHANGE");
  const change = result.data;
  if (change.type === "pin" && change.id) {
    ensure(libraryData(access).items.some(item => item.id === change.id), 404, "NOT_FOUND");
  }
  ensure(change.revision === library.revision, 409, "REVISION_CHANGED");
  const expires = change.type === "room" && change.enabled && change.expires
    ? new Date(change.expires + ":00+05:00") : null;
  if (change.type === "room") {
    ensure(library.roomId, 409, "ROOM_NOT_BOUND");
    ensure(!expires || expires.getTime() > Date.now(), 400, "INVALID_EXPIRY");
  }
  const patch = change.type === "pin" ? { pinnedId: change.id }
    : { roomEnabled: change.enabled, roomExpiresAt: expires };
  const targetId = change.type === "room" ? library.roomId! : change.id ?? "none";
  const action = change.type === "room" ? (change.enabled ? "ROOM_GRANT" : "ROOM_REVOKE") : change.type.toUpperCase();
  const updated = await transaction(async tx => {
    const saved = await tx.classPresentationLibrary.updateMany({
      where: { id: libraryId, ownerId: actor.id, revision: change.revision },
      data: { ...patch, revision: { increment: 1 } },
    });
    ensure(saved.count === 1, 409, "REVISION_CHANGED");
    await tx.auditEvent.create({ data: { actorId: actor.id, action: "PRESENTATIONS_" + action, targetId } });
    return tx.classPresentationLibrary.findUniqueOrThrow({ where: { id: libraryId } });
  });
  return libraryData({ ...access, library: updated });
}

export async function presentationDocument(access: PresentationAccess, key: string, mode: string, archive = false) {
  const source = sources.find(s => s.id === key);
  ensure(source && allowedCourse(access.role, source.course) && Object.hasOwn(modeParameters(source), mode), 404, "NOT_FOUND");
  // Examination content has one delivery route, inside Exam Archive.
  ensure(archive ? source.archive && canReadArchive(source.archive, access) : !source.archive, 404, "NOT_FOUND");
  const origin = new URL(process.env.APP_URL || "http://localhost:3000").origin;
  const input = await readPinned(presentationRoot(), source);
  return renderDeck(input, source, mode as PresentationMode, randomBytes(24).toString("base64"), origin, {
    archive0580: access.archive0580, archive0606: access.archive0606,
    archive9231: access.archive9231, archive9709: access.archive9709,
  });
}
