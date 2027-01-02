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

async function sharedClassroom() {
  const { actor, lens } = await resolveRequestView((await cookies()).get(COOKIE)?.value);
  if (!actor || lens) return false;
  // Room identity is independent of any current grant to view presentations.
  return !!await db().classPresentationLibrary.count({ where: { id: libraryId, roomId: actor.id } });
}

export default async function PracticePage({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const [data, shared, courses] = await Promise.all([standalonePractice(params), sharedClassroom(), practiceCourses()]);
  return <Platform practice={{ data, shared, courses }} />;
}
