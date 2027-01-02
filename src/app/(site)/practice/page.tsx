import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Platform } from "@/components/platform";
import { standalonePractice } from "@/lib/mensuration-practice";
import { libraryId } from "@/lib/presentation-access";
import { visibleCourseWhere } from "@/lib/content-access";
import { courseLabel } from "@/lib/discovery-model";
import { displayTitle } from "@/lib/public-presentation";
import { db } from "@/lib/prisma";
import { arenaOrigin } from "@/lib/public-chapters";
import { COOKIE } from "@/lib/security";
import { resolveRequestView } from "@/lib/view-lens";

export const metadata: Metadata = {
  title: "Maths practice by course and topic | Maths4U Arena",
  description: "Start IGCSE 0580 practice by topic or choose a course in the question bank, from Stage 7 to A Level. Check your answers without starting a lesson.",
  alternates: { canonical: arenaOrigin + "/practice" },
};

async function practiceCourses() {
  const rows = await db().course.findMany({
    where: { published: true, archivedAt: null, featureKey: null, ...visibleCourseWhere(null) },
    orderBy: [{ position: "asc" }, { id: "asc" }],
    select: { id: true, slug: true, texts: { where: { locale: "en" }, select: { title: true } } },
  });
  return rows.flatMap(({ id, slug, texts }) => texts[0]
    ? [{ id, label: courseLabel(slug, displayTitle(texts[0].title)) }] : []);
}

async function practiceAccess() {
  const token = (await cookies()).get(COOKIE)?.value;
  const view = await resolveRequestView(token);
  const { actor, lens } = view;
  if (!actor || lens) return { shared: false };
  // Room identity is independent of any current grant to view presentations.
  const shared = !!await db().classPresentationLibrary.count({ where: { id: libraryId, roomId: actor.id } });
  if (!shared && (process.env.ARENA_TUTOR_QA_GRANT || process.env.ARENA_TUTOR_OPENAI_GRANT)) {
    try {
      const { pilot } = await import("@/lib/tutor-pilot");
      const items = await Promise.all((["fp1VectorBasics", "p1Discriminant"] as const)
        .map(uid => pilot.item(view, token, uid, "practice")));
      return { shared, tutor: items.filter(item => item !== undefined) };
    } catch { /* Leave normal practice available. */ }
  }
  return { shared };
}

export default async function PracticePage({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const [data, access, courses] = await Promise.all([standalonePractice(params), practiceAccess(), practiceCourses()]);
  return <Platform practice={{ data, ...access, courses }} />;
}
