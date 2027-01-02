import { cookies } from "next/headers";
import { db } from "./prisma";
import { COOKIE, isTeacher } from "./security";
import { resolveRequestView } from "./view-lens";
import { requestView } from "./request-view";

async function currentHomeActor() {
  const view = requestView();
  if (view) return view.actor;
  const session = (await cookies()).get(COOKIE)?.value;
  return session ? (await resolveRequestView(session)).actor : null;
}

export async function studentSearchCourses(publicSlugs: string[]): Promise<string[] | undefined> {
  const actor = await currentHomeActor();
  if (!actor || isTeacher(actor)) return undefined;
  const follows = await db().courseFollow.findMany({
    where: { userId: actor.id, course: { slug: { in: publicSlugs } } },
    select: { course: { select: { slug: true } } },
  });
  return follows.map(follow => follow.course.slug);
}
