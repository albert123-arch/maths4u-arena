import type { Metadata } from "next";
import { cache, Suspense } from "react";
import { notFound } from "next/navigation";
import { headers } from "next/headers";
import { AppError } from "@/lib/errors";
import { examArchiveOverview, requireExamArchiveAccess } from "@/lib/exam-archive";
import { Platform } from "@/components/platform";
import { ExamArchiveScreen } from "@/components/exam-archive-screen";


export const dynamic = "force-dynamic";
// React cache is request-local. Metadata and rendering share a single grant lookup.
const archiveContext = cache(async () => {
  const requestHeaders = await headers();
  return requireExamArchiveAccess(new Request("https://arena.maths4u.sbs/exam-archive", { headers: requestHeaders })).catch(error => {
    if (error instanceof AppError && [401, 403, 404].includes(error.status)) return null;
    throw error;
  });
});

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: (await archiveContext()) ? "Exam archive | Maths4U" : "Page not found | Maths4U",
    robots: { index: false, follow: false, noarchive: true, nocache: true },
  };
}

async function Contents({ query }: { query: string }) {
  const context = await archiveContext();
  if (!context) notFound();
  const overview = await examArchiveOverview(context);
  return <ExamArchiveScreen initialQuery={query} initialOverview={overview} />;
}

export default async function ArchivePage({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  if (!await archiveContext()) notFound();
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(await searchParams)) if (typeof value === "string") query.set(key, value);

  return <Platform archive={<Suspense fallback={<p role="status">Loading topics and papers…</p>}>
    <Contents query={query.toString()} />
  </Suspense>} />;
}
