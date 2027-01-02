import { cookies } from "next/headers";
import { COOKIE } from "./security";
import type { PilotId, PilotItem } from "./tutor-coach";
import { resolveRequestView } from "./view-lens";

// Only the two reviewed pages consult the session. Keep the grant check at
// request time so changing a grant never requires rebuilding the lesson.
export async function lessonTutor(uid: PilotId): Promise<PilotItem | undefined> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token || !(process.env.ARENA_TUTOR_QA_GRANT || process.env.ARENA_TUTOR_OPENAI_GRANT)) return;
  try {
    const { pilot } = await import("./tutor-pilot");
    return await pilot.item(await resolveRequestView(token), token, uid, "lesson");
  } catch { return; }
}
