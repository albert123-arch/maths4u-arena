import { db } from "./prisma";
import { digest, type Actor } from "./security";
import { ensure } from "./errors";
import { resolveRequestView } from "./view-lens";
import { activeExamArchiveSyllabuses } from "./exam-archive-access";
import type { ClassPresentationLibrary } from "../generated/prisma/client";

export const libraryId = "classroom";
export const privateHeaders = {
  "Cache-Control": "private, no-store, max-age=0",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "Cross-Origin-Resource-Policy": "same-origin",
  Vary: "Cookie",
};

type Library = Pick<ClassPresentationLibrary, "ownerId" | "roomId" | "roomEnabled" | "roomExpiresAt">;
type Identity = Pick<Actor, "id" | "status">;

export function presentationRole(library: Library | null, actor: Identity | null, preview: boolean, now = Date.now()) {
  if (!library || !actor || actor.status !== "ACTIVE" || preview || process.env.ARENA_PRESENTATIONS_DISABLED === "1") return null;
  if (actor.id === library.ownerId) return "owner";
  if (actor.id === library.roomId && library.roomEnabled &&
      (!library.roomExpiresAt || library.roomExpiresAt.getTime() > now)) return "room";
  return null;
}

export async function canOpenPresentations(actor: Actor | null, preview: boolean) {
  if (!actor || preview || process.env.ARENA_PRESENTATIONS_DISABLED === "1") return false;
  // Nothing about the catalogue or the other account belongs in /auth/me.
  const library = await db().classPresentationLibrary.findUnique({
    where: { id: libraryId },
    select: { ownerId: true, roomId: true, roomEnabled: true, roomExpiresAt: true },
  });
  return !!presentationRole(library, actor, preview);
}

export async function requirePresentationAccess(token: string | undefined, headers: Pick<Headers, "get">) {
  const view = await resolveRequestView(token);
  ensure(view.actor && view.sessionId && !view.lens && !headers.get("x-arena-view"), 404, "NOT_FOUND");
  const library = await db().classPresentationLibrary.findUnique({ where: { id: libraryId } });
  const role = presentationRole(library, view.actor, false);
  ensure(library && role, 404, "NOT_FOUND");
  // A tab restored after a login change must discard the previous user's viewer.
  const session = digest("presentations:" + view.sessionId + ":" + view.actor.id);
  const expected = headers.get("x-presentation-session");
  ensure(!expected || expected === session, 404, "NOT_FOUND");
  const active = await activeExamArchiveSyllabuses(view.actor);
  return { role, actor: view.actor, session, library,
    archive0606: active.includes("0606"), archive9231: active.includes("9231"), archive9709: active.includes("9709") };
}

export type PresentationAccess = Awaited<ReturnType<typeof requirePresentationAccess>>;
