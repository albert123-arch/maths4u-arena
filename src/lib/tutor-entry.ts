import { cookies } from "next/headers";
import { COOKIE } from "./security";
import type { PilotId, PilotItem } from "./tutor-coach";
import { resolveRequestView } from "./view-lens";

// Ordinary builds keep the static lesson pages. A failed QA lookup must
// never make a lesson unavailable or delay other courses.
export async function lessonTutor(uid: PilotId): Promise<PilotItem | undefined> {
  if (process.env.MATHS4U_ENV !== "test") return;
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token || !process.env.ARENA_TUTOR_QA_GRANT) return;
  try {
    const { pilot } = await import("./tutor-pilot");
    return await pilot.item(await resolveRequestView(token), token, uid, "lesson");
  } catch { return; }
}
