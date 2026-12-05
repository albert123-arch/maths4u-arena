import { createHash } from "node:crypto";
import { parseDocument } from "htmlparser2";
import { textContent } from "domutils";
import { z } from "zod";
import katex from "katex";
import { protectMathHtml } from "./math-markup.mjs";
import { archiveDiagramSchema, archiveDiagramReferences } from "./exam-archive-diagrams";

type Source = {
  questionId: string;
  statementHtml: string;
  solutionHtml?: string | null;
  images: unknown;
  solutionImages: unknown;
  markSchemes: unknown;
  statementExcerpt?: unknown;
  markSchemeExcerpt?: unknown;
};

function canonical(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(canonical);
  if (value && typeof value === "object") return Object.fromEntries(
    Object.entries(value).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0).map(([key, item]) => [key, canonical(item)]));
  return value ?? null;
}

export function archiveSupportHash(value: unknown) {
  return createHash("sha256").update(JSON.stringify(canonical(value))).digest("hex");
}

/** Pin an editorial revision to the entire immutable source, not the first answer paragraph. */
export function archiveSupportSourceHash(source: Source) {
  return archiveSupportHash({ questionId: source.questionId, statementHtml: source.statementHtml,
    solutionHtml: source.solutionHtml ?? null, images: source.images, solutionImages: source.solutionImages,
    markSchemes: source.markSchemes, statementExcerpt: source.statementExcerpt ?? null,
    markSchemeExcerpt: source.markSchemeExcerpt ?? null });
}

function checkedFormulae(value: string) {
  const pattern = /\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g;
  // Validate the same HTML-decoded formulae that the existing renderer will see.
  try {
    for (const match of value.matchAll(pattern)) katex.renderToString(textContent(parseDocument((match[1] ?? match[2]).replaceAll("<", "&lt;").replaceAll(">", "&gt;"))), {
      throwOnError: true, trust: false, strict: "ignore", displayMode: match[2] !== undefined, maxExpand: 1000, maxSize: 20,
    });
    return !/\\[()[\]]/.test(value.replace(pattern, ""));
  } catch { return false; }
}

export const archiveSupportHtmlSchema = z.string().min(1).max(100_000).refine(value => {
  const content = textContent(parseDocument(protectMathHtml(value))).trim();
  return !!content && checkedFormulae(value) && !/<(?:script|iframe|img|svg|object|embed)\b|\son\w+\s*=|(?:href|src)\s*=/i.test(value)
    && !/\b(?:the roots are|we have|is given by|is equal to|are given by)\s*[:.]?$/i.test(content)
    && archiveDiagramReferences(value) !== null;
}, "Support must be complete passive text, formulae or tables.");
const html = archiveSupportHtmlSchema;
const part = z.object({ label: z.string().trim().max(40).regex(/^[a-zA-Z0-9() .-]*$/), answerHtml: html }).strict();
const review = z.object({
  diagrams: z.array(archiveDiagramSchema).min(1).max(40).refine(rows => new Set(rows.map(r => r.id)).size === rows.length).optional(),
  method: z.literal("editorial-algebra-check"),
  checks: z.array(z.string().trim().min(1).max(1000)).min(1).max(30),
  sources: z.array(z.enum(["stored-solution", "stored-answer", "stored-mark-scheme", "independent-algebra"])).min(1).max(4),
}).strict();
const entry = z.object({
  questionId: z.string().regex(/^exam_question_[a-z0-9_]{1,170}$/),
  sourceHash: z.string().regex(/^[a-f0-9]{64}$/),
  parts: z.array(part).min(1).max(40).refine(parts => new Set(parts.map(p => p.label)).size === parts.length,
    "Printed part labels must be unique."),
  statementHtml: html.nullable().default(null),
  hintHtml: html.nullable(), solutionHtml: html.nullable(), markSchemeHtml: html.nullable(), review,
}).strict();
export const archiveSupportPackSchema = z.object({
  format: z.literal("arena-exam-support-v1"),
  key: z.string().regex(/^[a-z0-9-]{1,100}$/),
  scope: z.object({ syllabus: z.enum(["9231", "9709", "0606", "0580"]),
    courseKey: z.string().min(1).max(120), chapterKey: z.string().min(1).max(120) }).strict(),
  questions: z.array(entry).min(1).max(200).refine(rows => new Set(rows.map(r => r.questionId)).size === rows.length,
    "Question identities must be unique."),
}).strict();
export type ArchiveSupportEntry = z.infer<typeof entry>;
export type ArchiveSupportPack = z.infer<typeof archiveSupportPackSchema>;

/** All printed parts are shown at once; these are headings, never separate disclosures. */
export function assembleArchiveAnswers(parts: ArchiveSupportEntry["parts"]) {
  return parts.map(part => (part.label ? "<h4>" + part.label + "</h4>" : "") + part.answerHtml).join("\n");
}

type Revision = { sourceHash: string; statementHtml?: string | null; answerHtml: string | null; hintHtml: string | null;
  solutionHtml: string | null; markSchemeHtml: string | null; review?: unknown };

export function reviewedArchiveSupport(source: Source | null | undefined, revision: Revision | undefined) {
  // A changed source requires another checked revision. Old summaries are never carried into new questions.
  return source && revision?.sourceHash === archiveSupportSourceHash(source) ? revision : null;
}


/** Editorial SVGs are visible only while their immutable source pin is current. */
export function archiveSupportImages(source: Source | null | undefined, revision: Revision | undefined) {
  const current = reviewedArchiveSupport(source, revision);
  const review = current?.review;
  const diagrams = review && typeof review === "object" && !Array.isArray(review)
    ? (review as Record<string, unknown>).diagrams : [];
  const parsed = z.array(archiveDiagramSchema).max(40).safeParse(diagrams ?? []);
  const original = Array.isArray(source?.images) ? source.images : [];
  return parsed.success ? [...original, ...parsed.data.filter(diagram => !original.some(item =>
    item && typeof item === "object" && "id" in item && item.id === diagram.id))] : original;
}
