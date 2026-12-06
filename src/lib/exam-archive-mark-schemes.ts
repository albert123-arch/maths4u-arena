import { createHash } from "node:crypto";
import { parseDocument } from "htmlparser2";
import { findAll } from "domutils";
import { z } from "zod";
import { protectMathHtml } from "./math-markup.mjs";
import { archiveSupportHtmlSchema } from "./exam-archive-support";

export const archiveMSLayouts = ["legacy6", "modern4", "three", "plain3"] as const;
const hash = z.string().regex(/^[a-f0-9]{64}$/);
const fileEvidence = z.object({ sha256: hash, bytes: z.number().int().positive().max(50_000_000) }).strict();
const assetEvidence = fileEvidence.extend({
  href: z.string().url().max(1500),
}).strict();
const evidence = z.object({
  method: z.literal("visual-source-comparison"),
  checkedOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  layout: z.enum(archiveMSLayouts),
  rowCount: z.number().int().min(1).max(500),
  maximumMarks: z.number().int().min(1).max(100),
  partTotals: z.record(z.string().min(1).max(40), z.number().int().min(1).max(100)),
  sourceAssets: z.array(assetEvidence).max(20),
  nativeSourceHtmlHash: hash.optional(),
  sourcePdf: fileEvidence.extend({
    localPath: z.string().min(1).max(1000),
    checkedPages: z.array(z.number().int().min(1).max(1000)).max(30),
  }).strict(),
  sourceNotes: z.array(z.string().min(1).max(1500)).max(20),
}).strict().refine(value => value.sourceAssets.length > 0 || value.nativeSourceHtmlHash !== undefined,
  "An MS review requires source assets or an exact native-MS source pin.");

type Element = ReturnType<typeof parseDocument>["children"][number];
function isTag(node: Element): node is ReturnType<typeof findAll>[number] { return node.type === "tag"; }

/** Validate a real HTML grid, including original merged question/part cells. */
export function archiveMarkSchemeTable(html: string, layout: typeof archiveMSLayouts[number], expectedRows: number) {
  const doc = parseDocument(protectMathHtml(html));
  const tables = findAll(node => node.name === "table", doc.children);
  if (tables.length !== 1 || !tables[0].attribs.class?.split(/\s+/).includes("archive-ms-" + layout)) return false;
  const bodies = tables[0].children.filter(isTag).filter(node => node.name === "tbody");
  if (bodies.length !== 1) return false;
  const rows = bodies[0].children.filter(isTag);
  if (rows.length !== expectedRows || rows.some(node => node.name !== "tr")) return false;
  const width = layout === "legacy6" ? 6 : layout === "modern4" ? 4 : 3;
  const spans = Array<number>(width).fill(0);
  for (const [index, row] of rows.entries()) {
    let column = 0;
    for (const cell of row.children.filter(isTag)) {
      while (column < width && spans[column]) column++;
      const colspan = Number(cell.attribs.colspan ?? "1"), rowspan = Number(cell.attribs.rowspan ?? "1");
      if (!["th", "td"].includes(cell.name) || !Number.isInteger(colspan) || !Number.isInteger(rowspan)
        || colspan < 1 || rowspan < 1 || rowspan > rows.length - index || column + colspan > width) return false;
      for (let offset = 0; offset < colspan; offset++) {
        if (spans[column + offset]) return false;
        spans[column + offset] = rowspan;
      }
      column += colspan;
    }
    if (spans.some(value => value === 0)) return false;
    for (let col = 0; col < width; col++) spans[col]--;
  }
  return spans.every(value => value === 0);
}

const passiveMS = archiveSupportHtmlSchema.refine(value => {
  const doc = parseDocument(protectMathHtml(value));
  const tags = new Set(["div", "table", "thead", "tbody", "tr", "th", "td", "p", "br", "strong", "em", "b", "i", "h4", "sup", "sub", "span"]);
  const attrs = new Set(["class", "colspan", "rowspan", "scope"]);
  const allowed = new Set(["table-scroll", "archive-ms", "archive-ms-note", ...archiveMSLayouts.map(x => "archive-ms-" + x)]);
  for (const node of findAll(() => true, doc.children)) {
    if (!tags.has(node.name) || Object.keys(node.attribs).some(key => !attrs.has(key))) return false;
    if (node.attribs.class?.split(/\s+/).some(c => !allowed.has(c))) return false;
  }
  // Raw TeX commands must never remain outside explicit formula delimiters.
  return !/\\[a-z]+/i.test(value.replace(/\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g, ""));
}, "MS must contain only passive text, KaTeX formulae and an HTML marking table.");

const question = z.object({
  questionId: z.string().regex(/^exam_question_[a-z0-9_]{1,170}$/),
  sourceHash: hash,
  expectedSupportHash: hash,
  markSchemeHtml: passiveMS,
  evidence,
}).strict().refine(row => archiveMarkSchemeTable(row.markSchemeHtml, row.evidence.layout, row.evidence.rowCount),
  "MS columns, rows and merged cells must match the reviewed source layout.");

export const archiveMarkSchemePackSchema = z.object({
  format: z.literal("arena-exam-mark-schemes-v1"),
  key: z.string().regex(/^[a-z0-9-]{1,100}$/),
  scope: z.object({ syllabus: z.enum(["9231", "9709", "0606", "0580"]),
    courseKey: z.string().min(1).max(120), chapterKey: z.string().min(1).max(120) }).strict(),
  questions: z.array(question).min(1).max(200).refine(rows => new Set(rows.map(r => r.questionId)).size === rows.length,
    "Question identities must be unique."),
}).strict();
export type ArchiveMarkSchemePack = z.infer<typeof archiveMarkSchemePackSchema>;

const nativeMS = z.object({
  format: z.literal("verified-html"), html: z.string().min(1),
  original: z.object({ "mark-scheme": z.object({ sha256: hash, document: z.string().min(1),
    pages: z.array(z.number().int().positive()).min(1).max(30) }) }),
});

/** A native correction must identify both the exact stored HTML and its original PDF/pages. */
export function nativeMarkSchemeForReview(schemes: unknown, proof: z.infer<typeof evidence>, pdfName: string) {
  if (!proof.nativeSourceHtmlHash || !Array.isArray(schemes)) return null;
  for (const item of schemes) {
    const parsed = nativeMS.safeParse(item);
    if (!parsed.success) continue;
    const row = parsed.data, source = row.original["mark-scheme"];
    if (archiveMarkSchemeHtmlHash(row.html) === proof.nativeSourceHtmlHash
        && source.sha256 === proof.sourcePdf.sha256 && source.document.toLowerCase() === pdfName.toLowerCase()
        && source.pages.length === proof.sourcePdf.checkedPages.length
        && source.pages.every((page, index) => page === proof.sourcePdf.checkedPages[index])) return row.html;
  }
  return null;
}


export function archiveMarkSchemeHtmlHash(value: string) {
  return createHash("sha256").update(value, "utf8").digest("hex");
}

export const archiveMSTranscriptionSchema = z.object({
  format: z.literal("verified-ms-transcription-v1"),
  batch: z.string().regex(/^[a-z0-9-]{1,100}$/),
  entryHash: hash,
  baseSupportHash: hash,
  htmlHash: hash,
  evidence,
}).strict();

type Revision = { markSchemeHtml: string | null; review: unknown };
export function reviewedMarkSchemeTranscription(revision: Revision | undefined) {
  if (!revision?.markSchemeHtml || !revision.review || typeof revision.review !== "object" || Array.isArray(revision.review)) return null;
  const parsed = archiveMSTranscriptionSchema.safeParse(
    (revision.review as Record<string, unknown>).markSchemeTranscription);
  return parsed.success && parsed.data.htmlHash === archiveMarkSchemeHtmlHash(revision.markSchemeHtml)
    ? parsed.data : null;
}
