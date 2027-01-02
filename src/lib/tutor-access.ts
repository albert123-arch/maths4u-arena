import { z } from "zod";
import type { RequestView } from "./request-view";
import type { Actor } from "./security";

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
export function liveGrant(now: number) {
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
export function matches(data: z.infer<typeof liveSchema>, recipient: Recipient | null) {
  return recipient?.status === "ACTIVE" && recipient.roles.length === 1 && recipient.roles[0].role === "STUDENT" &&
    recipient.id === data.user && recipient.username === data.username;
}

export function grant(view: RequestView | undefined, now: number) {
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
