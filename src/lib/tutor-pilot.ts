import { createHmac } from "node:crypto";
import { z } from "zod";
import { visibleLessonWhere } from "./content-access";
import { ensure } from "./errors";
import { libraryId } from "./presentation-access";
import { db } from "./prisma";
import { isAdmin, type Actor } from "./security";
import type { RequestView } from "./request-view";
import { coachingTurn, pilotRequest, reviewedCard, reviews, type PilotId, type PilotItem } from "./tutor-coach";

import { openAIReply, reserveTutorRequest } from "./tutor-openai";

// An explicitly named and expiring pilot. Never infer access from a subscription,
// class, login alone, or a general API key.
const grantSchema = z.object({
  user: z.string().min(1), courses: z.array(z.enum(["9231", "9709"])).min(1).max(2),
  until: z.number().int().positive(), age: z.literal("eligible"), schoolApproved: z.literal(true),
  reason: z.literal("QA"),
}).strict();
const liveSchema = grantSchema.extend({
  reason: z.literal("owner-approved"), username: z.string().min(1), project: z.string().regex(/^proj_[A-Za-z0-9_-]+$/),
  issued: z.number().int().positive(),
}).strict();
function liveGrant(now: number) {
  if (!process.env.ARENA_TUTOR_OPENAI_GRANT || process.env.ARENA_TUTOR_QA_GRANT ||
      !process.env.ARENA_TUTOR_OPENAI_API_KEY?.startsWith("sk-proj-")) return;
  const url = new URL(process.env.APP_URL ?? "");
  const local = ["127.0.0.1", "localhost", "[::1]"].includes(url.hostname);
  const env = process.env.MATHS4U_ENV;
  if (!(local && env === "development") && !(env === "production" && url.origin === "https://arena.maths4u.sbs")) return;
  const data = liveSchema.parse(JSON.parse(process.env.ARENA_TUTOR_OPENAI_GRANT));
  if (data.issued <= now && data.until > now && data.until - data.issued <= 30 * 86400000) return data;
}

type Recipient = Pick<Actor, "status" | "id" | "username"> & { roles: { role: string }[] };
function matches(data: z.infer<typeof liveSchema>, recipient: Recipient | null) {
  return recipient?.status === "ACTIVE" && recipient.roles.length === 1 && recipient.roles[0].role === "STUDENT" &&
    recipient.id === data.user && recipient.username === data.username;
}

function grant(view: RequestView | undefined, now: number) {
  if (!view?.sessionId || !view.real || view.lens || view.actor?.id !== view.real.id ||
      view.real.status !== "ACTIVE" || view.actor.status !== "ACTIVE") return;
  try {
    if (process.env.MATHS4U_ENV !== "test") {
      const data = liveGrant(now);
      return data && matches(data, view.real) ? data : undefined;
    }
    const url = new URL(process.env.APP_URL ?? "");
    const local = ["127.0.0.1", "localhost", "[::1]"].includes(url.hostname);
    const learner = view.real.roles.length === 1 && view.real.roles[0].role === "STUDENT";
    if (!local || !process.env.ARENA_TUTOR_QA_GRANT) return;
    const data = grantSchema.parse(JSON.parse(process.env.ARENA_TUTOR_QA_GRANT));
    if (data.user !== view.real.id || data.until <= now || data.until > now + 3600000) return;
    const owner = view.real.roles.some(r => r.role === "ADMIN") && process.env.ARENA_TUTOR_QA_OWNER_ID === data.user;
    if (learner || owner) return data;
  } catch { return; }
}

async function accessible(user: string, uid: PilotId) {
  const { deck } = reviews[uid];
  const [, , slug, , id] = deck.reader.split("/");
  const [room, visible] = await Promise.all([
    db().classPresentationLibrary.count({ where: { id: libraryId, roomId: user } }),
    db().lesson.count({ where: { id, archivedAt: null, ...visibleLessonWhere(null),
      topic: { course: { slug, published: true, archivedAt: null, featureKey: null } } } }),
  ]);
  return room === 0 && visible === 1;
}

// One release check per grant and card. Only the signed-in site owner can
// request it. No learner ticket, session, work or usage is created.
export async function checkTutorRelease(view: RequestView | undefined) {
  const actor = view?.real;
  ensure(view?.sessionId && !view.lens && actor && actor.id === view.actor?.id &&
    actor.status === "ACTIVE" && isAdmin(actor) && process.env.MATHS4U_ENV === "production");
  const library = await db().classPresentationLibrary.findUnique({ where: { id: libraryId }, select: { ownerId: true } });
  ensure(library?.ownerId === actor.id);
  const access = liveGrant(Date.now());
  ensure(access && access.user !== actor.id);
  const learner = await db().user.findUnique({ where: { id: access.user },
    select: { id: true, username: true, status: true, roles: { select: { role: true } } } });
  ensure(matches(access, learner));
  const cases = [["fp1VectorBasics", "cross"], ["p1Discriminant", "denominator"]] as const;
  for (const [uid] of cases) {
    ensure(access.courses.includes(reviews[uid].course) && reviewedCard(uid) && await accessible(access.user, uid));
  }
  return Promise.all(cases.map(async ([uid, step]) => {
    const title = reviews[uid].title;
    const turn = coachingTurn({ uid, action: "mistake", step });
    try {
      const remaining = await reserveTutorRequest(actor.id, uid, "release-" + access.issued, Date.now());
      if (remaining === undefined) return { title, result: "Limit reached" };
    } catch {
      return { title, result: "Already reserved or reservation unavailable" };
    }
    try {
      ensure(Date.now() < access.until);
      const reply = await openAIReply(turn, access.project);
      return { title, result: reply === turn.read(turn.simulate()) ? "Expected hint received" : "Review hint selection" };
    } catch {
      return { title, result: "Provider unavailable or reply rejected" };
    }
  }));
}

const fallback = { assisted: false, text: "Tutor help is unavailable. Use Hint or ask your teacher." };
export class Pilot {
  private usage = new Map<PilotId, number>();
  private seen = new Set<string>();
  private period = "";
  constructor(private canOpen = accessible, private now = Date.now,
    private reserve = reserveTutorRequest, private reply = openAIReply) {}

  // Only the two lesson pages and independent Practice issue a ticket. Bind it
  // to the authenticated session, grant, entry point and immutable card review.
  async item(view: RequestView | undefined, token: string | undefined, uid: PilotId,
    surface: PilotItem["surface"]): Promise<PilotItem | undefined> {
    const access = grant(view, this.now());
    const { course, version, title, steps, deck } = reviews[uid];
    if (!access || !token || !access.courses.includes(course)) return;
    const card = reviewedCard(uid);
    if (!card || !await this.canOpen(access.user, uid)) return;
    const ticket = createHmac("sha256", token)
      .update(JSON.stringify(["arena.tutor", view?.sessionId, access, surface, uid, version])).digest("hex");
    const mode = access.reason === "QA" ? "simulation" : "openai";
    return { uid, version, title, surface, card, ticket, mode, lesson: deck.path + "#" + deck.anchor + "/60/" + card.n,
      steps: Object.entries(steps).map(([id, { label }]) => ({ id, label })) };
  }

  async ask(view: RequestView | undefined, token: string | undefined, input: unknown) {
    const req = pilotRequest.parse(input);
    const item = await this.item(view, token, req.uid, req.surface);
    const access = grant(view, this.now());
    ensure(access && item && item.ticket === req.ticket, 403, "FORBIDDEN");
    if (access.reason === "owner-approved") {
      try {
        const turn = coachingTurn(req);
        const remaining = await this.reserve(access.user, req.uid, req.request, this.now());
        const valid = () => JSON.stringify(grant(view, this.now())) === JSON.stringify(access);
        if (remaining === undefined || !valid()) return fallback;
        const text = await this.reply(turn, access.project);
        if (!valid() || !await this.canOpen(access.user, req.uid)) return fallback;
        return { assisted: true, text, remaining };
      } catch { return fallback; }
    }
    const period = JSON.stringify([access.user, Math.floor(this.now() / 86400000)]);
    if (this.period !== period) {
      this.period = period;
      this.usage.clear();
      this.seen.clear();
    }
    const used = this.usage.get(req.uid) ?? 0;
    if (used >= 3 || this.seen.size >= 10 || this.seen.has(req.request)) return fallback;
    // No await between the limit checks and reservation, even across tabs.
    this.usage.set(req.uid, used + 1);
    this.seen.add(req.request);
    try {
      const turn = coachingTurn(req);
      const text = turn.read(turn.simulate());
      return { assisted: true, text, remaining: Math.min(2 - used, 10 - this.seen.size) };
    } catch { return fallback; }
  }
}

export const pilot = new Pilot();
