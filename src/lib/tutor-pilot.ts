import { createHmac } from "node:crypto";
import { grant, liveGrant, matches } from "./tutor-access";
import { visibleLessonWhere } from "./content-access";
import { ensure } from "./errors";
import { libraryId } from "./presentation-access";
import { db } from "./prisma";
import { isAdmin } from "./security";
import type { RequestView } from "./request-view";
import { coachingTurn, pilotRequest, reviewedCard, reviews, type PilotId, type PilotItem } from "./tutor-coach";

import { openAIReply, reserveTutorRequest } from "./tutor-openai";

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
export async function checkTutorRelease(view: RequestView | undefined, further = false) {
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
  if (further) {
    ensure(access.courses.includes("9231"));
    const { verifyFurtherRelease } = await import("./tutor-further");
    return verifyFurtherRelease(actor.id, access);
  }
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
