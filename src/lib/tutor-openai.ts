import { db } from "./prisma";
import { ensure } from "./errors";
import type { coachingTurn, PilotId } from "./tutor-coach";

type Turn = Pick<ReturnType<typeof coachingTurn>, "read"> & { body: object };
const featureKey = "arena.tutor";

// One server-side reservation per click, shared by lesson and practice across
// processes. Keep the reservation on timeout, refusal or an unknown outcome.
export async function reserveTutorRequest(user: string, uid: PilotId | `further-${string}`, request: string, now: number) {
  const start = new Date(now);
  start.setUTCHours(0, 0, 0, 0);
  return db().$transaction(async tx => {
    const actor = await tx.$queryRaw<{id: string}[]>`SELECT id FROM User WHERE id = ${user} AND status = 'ACTIVE' FOR UPDATE`;
    if (actor.length !== 1) return;
    const where = { userId: user, featureKey, createdAt: { gte: start } };
    const all = await tx.usageEvent.count({ where });
    const prefix = "tutor:" + uid + ":";
    const used = await tx.usageEvent.count({ where: { ...where, requestKey: { startsWith: prefix } } });
    if (all >= 10 || used >= 3) return;
    await tx.feature.upsert({ where: { key: featureKey }, update: {}, create: { key: featureKey, title: "Arena tutor" } });
    await tx.usageEvent.create({ data: { userId: user, featureKey, units: 1, requestKey: prefix + request } });
    return Math.min(2 - used, 9 - all);
  });
}

// Do not use a general API key, arbitrary endpoint, fallback model or retries.
// Only the validated mathematical turn ever becomes request content.
export async function openAIReply(turn: Turn, project: string) {
  const key = process.env.ARENA_TUTOR_OPENAI_API_KEY;
  ensure(key?.startsWith("sk-proj-") && /^proj_[A-Za-z0-9_-]+$/.test(project));
  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST", redirect: "error", cache: "no-store", signal: AbortSignal.timeout(18000),
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + key, "OpenAI-Project": project },
    body: JSON.stringify({ ...turn.body, model: "gpt-6.3-astra", reasoning: { effort: "low" }, service_tier: "default" }),
  });
  if (!response.ok) {
    await response.body?.cancel();
    throw new Error("Tutor provider HTTP " + response.status);
  }
  return turn.read(await response.json());
}
