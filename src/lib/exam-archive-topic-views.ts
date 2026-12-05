import { AppError } from "./errors";
import { z } from "zod";
import { parseDocument } from "htmlparser2";
import { appendChild, findAll, getOuterHTML, removeElement, textContent } from "domutils";
import { archiveSupportHtmlSchema, assembleArchiveAnswers } from "./exam-archive-support";
import { archiveMarkSchemeTable, archiveMSLayouts } from "./exam-archive-mark-schemes";
import { protectMathHtml } from "./math-markup.mjs";

const hash = z.string().regex(/^[a-f0-9]{64}$/);
const identifier = z.string().regex(/^[a-zA-Z0-9_.:-]{1,191}$/);
const span = z.object({ from: z.number().int().min(0).max(500), to: z.number().int().min(1).max(501) })
  .strict().refine(v => v.to > v.from, "A selected range must be nonempty.");
const blocks = z.object({ range: span, leadingMarker: z.string().min(1).max(40) }).strict();
export const archiveTopicViewSelectionSchema = z.object({
  statement: blocks, solution: blocks,
  answerLabels: z.array(z.string().min(1).max(40)).min(1).max(10),
  markScheme: z.object({ range: span, firstLabelPrefix: z.string().min(1).max(40), layout: z.enum(archiveMSLayouts) }).strict(),
}).strict();
const entry = z.object({
  questionId: identifier, topicId: identifier, sourceHash: hash, supportHash: hash,
  sectionKey: z.enum(["either", "or"]), marks: z.number().int().min(1).max(100),
  selection: archiveTopicViewSelectionSchema,
  checks: z.array(z.string().min(1).max(1200)).min(1).max(20),
}).strict().refine(row =>
  row.selection.statement.leadingMarker === row.sectionKey.toUpperCase()
  && row.selection.solution.leadingMarker.toLowerCase() === row.sectionKey + "."
  && row.selection.answerLabels.length === 1 && row.selection.answerLabels[0].toLowerCase() === row.sectionKey
  && row.selection.markScheme.firstLabelPrefix.endsWith(row.sectionKey === "either" ? "E" : "O"),
  "Statement, answer, solution and MS must identify the same alternative.");
export const archiveTopicViewPackSchema = z.object({
  format: z.literal("arena-exam-topic-views-v1"), key: z.string().regex(/^[a-z0-9-]{1,100}$/),
  syllabus: z.enum(["9231", "9709", "0606", "0580"]), courseKey: z.string().min(1).max(120),
  views: z.array(entry).min(1).max(200).refine(rows =>
    new Set(rows.map(r => r.questionId + ":" + r.topicId)).size === rows.length, "Topic views must be unique."),
}).strict().refine(pack => {
  const groups = new Map<string, typeof pack.views>();
  for (const row of pack.views) groups.set(row.questionId, [...(groups.get(row.questionId) ?? []), row]);
  return [...groups.values()].every(rows => rows.length === 2 && new Set(rows.map(r=>r.sectionKey)).size === 2
    && new Set(rows.map(r=>r.sourceHash)).size === 1 && new Set(rows.map(r=>r.supportHash)).size === 1);
}, "Both alternatives must be reviewed together against the same source and support.");
export type ArchiveTopicViewPack = z.infer<typeof archiveTopicViewPackSchema>;
type Element = ReturnType<typeof findAll>[number];
const elements = (nodes: ReturnType<typeof parseDocument>["children"]) =>
  nodes.filter((node): node is Element => node.type === "tag");
const serialise = (nodes: Parameters<typeof getOuterHTML>[0]) => getOuterHTML(nodes, { encodeEntities: false });

function selectBlocks(raw: string, selection: z.infer<typeof blocks>) {
  const selected = elements(parseDocument(protectMathHtml(raw)).children);
  const { from, to } = selection.range;
  if (to > selected.length) throw new Error("TOPIC_VIEW_RANGE");
  const result = selected.slice(from, to);
  const first = result[0], marker = first.children.find(n => n.type !== "text" || n.data.trim());
  if (!marker || textContent(marker).trim() !== selection.leadingMarker
      || !(marker.type === "text" || marker.type === "tag" && ["strong", "b"].includes(marker.name))) {
    throw new Error("TOPIC_VIEW_MARKER");
  }
  removeElement(marker);
  while (first.children[0]?.type === "text" && !first.children[0].data.trim()) removeElement(first.children[0]);
  if (first.children[0]?.type === "tag" && first.children[0].name === "br") removeElement(first.children[0]);
  if (!textContent(first).trim()) result.shift();
  return archiveSupportHtmlSchema.parse(result.map(serialise).join(""));
}

function selectMarkScheme(raw: string, selection: z.infer<typeof archiveTopicViewSelectionSchema>["markScheme"]) {
  const tables = findAll(node => node.name === "table", parseDocument(protectMathHtml(raw)).children);
  if (tables.length !== 1) throw new Error("TOPIC_VIEW_MS_TABLE");
  const table = tables[0], bodies = elements(table.children).filter(node => node.name === "tbody");
  const rows = bodies.flatMap(body => elements(body.children).filter(node => node.name === "tr"));
  const { from, to } = selection.range;
  if (to > rows.length) throw new Error("TOPIC_VIEW_RANGE");
  const firstCell = elements(rows[from].children).find(n => n.name === "th" || n.name === "td");
  if (!firstCell || !textContent(firstCell).trim().startsWith(selection.firstLabelPrefix)) throw new Error("TOPIC_VIEW_MARKER");
  for (const [index, row] of rows.entries()) {
    for (const cell of elements(row.children)) {
      const end = index + Number(cell.attribs.rowspan ?? 1);
      if (index < from && end > from || index >= from && index < to && end > to) throw new Error("TOPIC_VIEW_CROSSED_ROWSPAN");
    }
  }
  const selected = rows.slice(from, to);
  for (const body of bodies) removeElement(body);
  const body = findAll(() => true, parseDocument("<tbody></tbody>").children)[0];
  for (const row of selected) appendChild(body, row);
  appendChild(table, body);
  const result = serialise(table);
  if (!archiveMarkSchemeTable(result, selection.layout, selected.length)) throw new Error("TOPIC_VIEW_MS_GRID");
  return archiveSupportHtmlSchema.parse(result);
}

type WholeSupport = { statementHtml?: string | null; solutionHtml: string | null; markSchemeHtml: string | null; parts: unknown };

/** Explicit, editor-reviewed ranges are applied on import only, never guessed at request time. */
export function deriveArchiveTopicView(statementHtml: string, support: WholeSupport, selection: z.infer<typeof archiveTopicViewSelectionSchema>) {
  const wholeParts = z.array(z.object({ label: z.string(), answerHtml: archiveSupportHtmlSchema }).strict()).parse(support.parts);
  const selected = selection.answerLabels.map(label => {
    const matches = wholeParts.filter(part => part.label === label);
    if (matches.length !== 1) throw new Error("TOPIC_VIEW_ANSWER_LABEL");
    return matches[0];
  });
  if (new Set(selection.answerLabels).size !== selection.answerLabels.length) throw new Error("TOPIC_VIEW_ANSWER_LABEL");
  const parts = selected.map(part => ({ label: selected.length === 1 ? "" : part.label, answerHtml: part.answerHtml }));
  if (!support.solutionHtml || !support.markSchemeHtml) throw new Error("TOPIC_VIEW_SUPPORT_REQUIRED");
  return {
    statementHtml: selectBlocks(support.statementHtml ?? statementHtml, selection.statement),
    answerHtml: assembleArchiveAnswers(parts), parts, hintHtml: null,
    solutionHtml: selectBlocks(support.solutionHtml, selection.solution),
    markSchemeHtml: selectMarkScheme(support.markSchemeHtml, selection.markScheme),
  };
}

type BoundView = { questionId: string; sourceHash: string; supportHash: string };
export function isCurrentArchiveTopicView(view: BoundView, questionId: string, sourceHash: string, supportHash: string | undefined) {
  return view.questionId === questionId && view.sourceHash === sourceHash && view.supportHash === supportHash;
}


export function chooseArchiveTopicView<T extends { topicId: string; revision: number; sectionKey: string }>(rows: T[], topicId: string): T | null {
  const latest = new Map<string, T>();
  for (const row of rows) if (!latest.has(row.topicId) || latest.get(row.topicId)!.revision < row.revision) latest.set(row.topicId, row);
  if (latest.has(topicId)) return latest.get(topicId)!;
  const candidates = [...latest.values()];
  if (new Set(candidates.map(row => row.sectionKey)).size > 1) throw new AppError(409, "ARCHIVE_TOPIC_VIEW_REVIEW_REQUIRED");
  return candidates[0] ?? null;
}


export function validateArchiveAlternativePartition(statementHtml: string, support: WholeSupport, entries: ArchiveTopicViewPack["views"]) {
  if (entries.length !== 2 || new Set(entries.map(e => e.sectionKey)).size !== 2) throw new Error("TOPIC_VIEW_PARTITION");
  const statement = elements(parseDocument(protectMathHtml(support.statementHtml ?? statementHtml)).children);
  const solution = elements(parseDocument(protectMathHtml(support.solutionHtml ?? "")).children);
  const ms = findAll(n => n.name === "tbody", parseDocument(protectMathHtml(support.markSchemeHtml ?? "")).children)
    .flatMap(b => elements(b.children).filter(n => n.name === "tr"));
  function coverage(kind: "statement" | "solution" | "markScheme", size: number) {
    const visited = new Set<number>();
    for (const row of entries) {
      const range = row.selection[kind].range;
      if (range.to > size) throw new Error("TOPIC_VIEW_RANGE");
      for (let i=range.from;i<range.to;i++) {
        if (visited.has(i)) throw new Error("TOPIC_VIEW_OVERLAP");
        visited.add(i);
      }
    }
    return visited;
  }
  const selectedStatement = coverage("statement", statement.length);
  for (const [i,block] of statement.entries()) if (!selectedStatement.has(i)
    && !/^(either|or|answer only one of the following two alternatives\.)$/i.test(textContent(block).trim())) {
    throw new Error("TOPIC_VIEW_OMITTED_CONDITION");
  }
  if (coverage("solution", solution.length).size !== solution.length
    || coverage("markScheme", ms.length).size !== ms.length) throw new Error("TOPIC_VIEW_OMITTED_SUPPORT");
  const labels = z.array(z.object({ label: z.string(), answerHtml: z.string() })).parse(support.parts).map(p=>p.label);
  const selectedLabels = entries.flatMap(e=>e.selection.answerLabels);
  if (labels.length !== selectedLabels.length || new Set(selectedLabels).size !== labels.length
    || labels.some(label=>!selectedLabels.includes(label))) throw new Error("TOPIC_VIEW_OMITTED_ANSWER");
}
