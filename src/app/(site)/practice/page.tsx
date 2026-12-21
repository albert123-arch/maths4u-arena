import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Platform } from "@/components/platform";
import { mensurationPractice } from "@/lib/mensuration-practice";
import { libraryId } from "@/lib/presentation-access";
import { db } from "@/lib/prisma";
import { arenaOrigin } from "@/lib/public-chapters";
import { COOKIE } from "@/lib/security";
import { resolveRequestView } from "@/lib/view-lens";

export const metadata: Metadata = {
  title: "Mensuration practice · IGCSE Mathematics 0580 | Maths4U Arena",
  description: "Practise Core and Extended mensuration questions. Check short answers or compare written work with a worked solution.",
  alternates: { canonical: arenaOrigin + "/practice" },
};

async function sharedClassroom() {
  const { actor, lens } = await resolveRequestView((await cookies()).get(COOKIE)?.value);
  if (!actor || lens) return false;
  // Room identity is independent of any current grant to view presentations.
  return !!await db().classPresentationLibrary.count({ where: { id: libraryId, roomId: actor.id } });
}

export default async function PracticePage({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [data, shared] = await Promise.all([mensurationPractice(await searchParams), sharedClassroom()]);
  return <Platform practice={{ data, shared }} />;
}
