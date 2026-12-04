import { z } from "zod";
import { db } from "./prisma";
import { ensure } from "./errors";
import { examArchiveHeaders, examArchiveId, logExamArchiveAccess, type ExamArchiveAccess } from "./exam-archive-access";

const pdfKind = z.enum(["question", "mark-scheme"]);
type PdfKind = z.infer<typeof pdfKind>;
const clip = z.object({
  page: z.number().int().min(1).max(100),
  x: z.number().min(0).max(1500), y: z.number().min(0).max(1500),
  width: z.number().min(1).max(1500), height: z.number().min(1).max(1500),
});
const excerpt = z.object({ paperId: z.string().regex(/^[A-Za-z0-9_.:-]{1,191}$/), clips: z.array(clip).min(1).max(32) });
const textLine = z.object({
  x: z.number().min(0).max(10000), y: z.number().min(0).max(10000),
  width: z.number().positive().max(10000), size: z.number().positive().max(1000), text: z.string().min(1).max(400),
});
const imageLayers = z.object({ images: z.array(z.object({
  href: z.string().max(1200), width: z.number().positive().max(10000), height: z.number().positive().max(10000),
  lines: z.array(textLine).min(1).max(800),
})).min(1).max(16) });

export type ArchivePdfExcerpt = { href: string; clips: z.infer<typeof clip>[] };
export type ArchiveImageTextLayer = z.infer<typeof imageLayers>["images"][number];

export function archiveImageTextLayers(raw: unknown) {
  const parsed = imageLayers.safeParse(raw);
  return new Map(parsed.success ? parsed.data.images.map(image => [image.href, image]) : []);
}

export function archivePdfExcerpt(raw: unknown, kind: PdfKind, allowedPaperIds: string[]): ArchivePdfExcerpt | null {
  const parsed = excerpt.safeParse(raw);
  if (!parsed.success || !allowedPaperIds.includes(parsed.data.paperId)) return null;
  return {
    href: `/api/exam-archive/papers/${encodeURIComponent(parsed.data.paperId)}/pdf/${kind}`,
    clips: parsed.data.clips,
  };
}

export async function examArchivePdf(access: ExamArchiveAccess, rawPaperId: string, rawKind: string, request: Request) {
  const kind = pdfKind.safeParse(rawKind);
  ensure(kind.success, 404, "NOT_FOUND");
  const paperId = examArchiveId(rawPaperId);
  const file = await db().examArchivePaperDocument.findFirst({
    where: { paperId, kind: kind.data, paper: { syllabus: { in: access.syllabuses } } },
    select: { name: true, size: true, bytes: request.method !== "HEAD" },
  });
  ensure(file && file.size > 0 && file.size <= 16_000_000 && /^\d{4}_[msw]\d{2}_(?:qp|ms)_\d{1,2}\.pdf$/.test(file.name), 404, "NOT_FOUND");
  const headers = { ...examArchiveHeaders, "Content-Type": "application/pdf", "Content-Disposition": `inline; filename="${file.name}"`,
    "Content-Length": String(file.size) };
  if (request.method === "HEAD") return new Response(null, { headers });
  ensure(file.bytes?.length === file.size && new TextDecoder().decode(file.bytes.subarray(0, 5)) === "%PDF-", 404, "NOT_FOUND");
  await logExamArchiveAccess(access, "PDF_READ", paperId);
  return new Response(new Uint8Array(file.bytes), { headers });
}
