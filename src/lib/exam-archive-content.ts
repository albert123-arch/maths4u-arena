import { lstat, readFile, realpath } from "node:fs/promises";
import path from "node:path";
import { z } from "zod";
import type { Prisma } from "../generated/prisma/client";
import { db } from "./prisma";
import { ensure, AppError } from "./errors";
import { digest } from "./security";
import { renderContent } from "./content";
import { privateStorageRoot } from "./storage-config";
import { verifyBankSvg } from "./bank-svg.mjs";
import { type ExamArchiveAccess, examArchiveHeaders, examArchiveId, logExamArchiveAccess } from "./exam-archive-access";
import { lookupExamArchiveQuestion, lookupExamArchiveQuestionCards } from "./exam-archive";
import { archiveImageTextLayers, archivePdfExcerpt } from "./exam-archive-documents";

const diagramTypes = ["image/png", "image/jpeg", "image/svg+xml"] as const;
type DiagramMime = (typeof diagramTypes)[number];
type ArchiveAssetRole = "STATEMENT" | "SOLUTION" | "MARK_SCHEME";
type ArchiveRights = Awaited<ReturnType<typeof lookupExamArchiveQuestion>>["rights"];

const fileWhere = { deletedAt: null, mimeType: { in: [...diagramTypes] } } satisfies Prisma.StoredFileWhereInput;
function archiveAssetHref(questionId: string, assetId: string) {
  return "/api/exam-archive/questions/" + encodeURIComponent(questionId) + "/assets/" + encodeURIComponent(assetId);
}

function archiveAssetLinks(questionId: string, assets: { id: string; caption: string }[]) {
  return assets.map(({ id, caption }) => ({
    href: archiveAssetHref(questionId, id),
    caption,
  }));
}

// Source markup is rendered without fetching images or retaining arbitrary links.
const archiveHtml = (text: string | null | undefined) => renderContent(text ?? "").replace(/<img\b[^>]*>/gi, "");
const typedDiagramId = /^typed-diagram-[a-z0-9-]{1,64}$/;
const typedDiagram = z.object({
  id: z.string().regex(typedDiagramId),
  caption: z.string().trim().min(1).max(500),
  svg: z.string().min(1).max(1024 * 1024),
});
const typedMarkScheme = z.object({
  format: z.literal("verified-html"),
  html: z.string().trim().min(1).max(100_000),
});

function internalArchiveDiagrams(value: unknown) {
  return new Map(Array.isArray(value) ? value.flatMap(item => {
    const parsed = typedDiagram.safeParse(item);
    return parsed.success ? [[parsed.data.id, parsed.data] as const] : [];
  }) : []);
}

export function archiveTypedHtml(questionId: string, text: string | null | undefined, images: unknown) {
  const html = archiveHtml(text);
  if (!html.includes("[[diagram:")) return html;
  const diagrams = internalArchiveDiagrams(images);
  // Only whole, sanitised marker paragraphs can insert a private asset.
  return html.replace(/<p>\[\[diagram:(typed-diagram-[a-z0-9-]{1,64})\]\]<\/p>/g, (marker, id: string) => {
    const diagram = diagrams.get(id);
    if (!diagram) return marker;
    const alt = diagram.caption.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
    return '<figure><img src="' + archiveAssetHref(questionId, id) + '" alt="' + alt + '" loading="lazy"></figure>';
  });
}

export function archiveVerifiedMarkScheme(markSchemes: unknown) {
  if (!Array.isArray(markSchemes)) return null;
  for (const value of markSchemes) {
    const candidate = typedMarkScheme.safeParse(value);
    if (candidate.success) return candidate.data.html;
  }
  return null;
}

const english = { locale: "en" } as const;
const localeAsset = { OR: [{ locale: null }, { locale: "en" }] } satisfies Prisma.TaskAssetWhereInput;
const publishedVersion = (id: string, syllabus: string): Prisma.TaskVersionWhereInput =>
  ({ id, syllabus: { equals: syllabus }, task: { archivedAt: null } });

type LegacyLink = { href: string; caption: string };

export function archiveLegacyAssetLinks(data: unknown, kind: "diagram" | "mark-scheme"): LegacyLink[] {
  if (!Array.isArray(data)) return [];
  const extensions = kind === "diagram" ? /\.(?:jpe?g|png|svg)$/i : /\.(?:jpe?g|png|svg|pdf)$/i;
  const links = new Map<string, LegacyLink>();
  for (const item of data) {
    if (!item || typeof item.href !== "string") continue;
    try {
      const url = new URL(item.href);
      if (url.origin !== "https://maths4u.sbs" || url.username || url.password || url.search || url.hash) continue;
      const filename = decodeURIComponent(url.pathname);
      const hasControl = [...filename].some(char => char.charCodeAt(0) < 32 || char.charCodeAt(0) === 127);
      if (!/^\/uploads\/(?:exams|problems)\//.test(filename) || /[%\\]/.test(filename) || hasControl ||
        filename.split("/").some(segment => segment === "." || segment === "..") || !extensions.test(filename)) continue;
      if (links.has(url.href)) continue;
      const caption = typeof item.caption === "string" ? item.caption.trim() : "";
      links.set(url.href, { href: url.href, caption: caption || (kind === "diagram" ? "Diagram" : "Mark scheme") });
    } catch { /* An invalid legacy URL is omitted. */ }
  }
  return [...links.values()];
}

function archiveLegacySourceLinks(sources: { sourceKey: string; printedPart: string | null }[]): LegacyLink[] {
  return sources.flatMap(({ sourceKey, printedPart }) => {
    const id = /^maths4u:problems:([1-9]\d*)$/.exec(sourceKey)?.[1];
    if (!id) return [];
    const caption = printedPart ? "Maths4U source · " + printedPart : "Maths4U source";
    return [{ href: "https://maths4u.sbs/problems.php?id=" + id, caption }];
  });
}

const questionVersionSelect = (admin: boolean) => ({
  id: true,
  texts: { where: english, select: {
    statement: true, ...(admin && { teacherNote: true }), solution: true, markSchemeText: true, markSchemeStatus: true,
  } },
  parts: { orderBy: { position: "asc" }, select: {
    maxPoints: true, texts: { where: english, select: { prompt: true, markSchemeText: true, markSchemeStatus: true } },
    options: { orderBy: { position: "asc" }, select: { texts: { where: english, select: { text: true } } } },
  } },
  assets: { where: { role: { in: ["STATEMENT", "SOLUTION", "MARK_SCHEME"] }, ...localeAsset, file: fileWhere }, select: { id: true, caption: true, role: true } },
} satisfies Prisma.TaskVersionSelect);

type QuestionDetails = Awaited<ReturnType<typeof lookupExamArchiveQuestionCards>>[number];
type QuestionVersion = Prisma.TaskVersionGetPayload<{ select: ReturnType<typeof questionVersionSelect> }>;

function archiveQuestionCard(access: ExamArchiveAccess, details: QuestionDetails, version?: QuestionVersion) {
  const { question, rights, summary, topics, papers } = details;
  const internal = question.internalContent;
  const text = version?.texts[0];
  const printedLabel = question.sources.length === 1 ? question.sources[0].printedPart : null;
  const partCount = version?.parts.length ?? 0;
  const parts = version?.parts.flatMap((part, index) => {
    const html = archiveHtml(part.texts[0]?.prompt);
    const options = part.options.flatMap((option, i) => option.texts[0] ? [{
      label: String.fromCharCode(65 + i), html: archiveHtml(option.texts[0].text),
    }] : []);
    if (!html && !options.length) return [];
    const label = index === 0 && printedLabel ? printedLabel
      : partCount > 1 && index < 26 ? "(" + String.fromCharCode(97 + index) + ")" : "";
    return [{ label, marks: part.maxPoints, html, options }];
  }) ?? [];
  const internalStatement = archiveTypedHtml(question.id, internal?.statementHtml, internal?.images);
  const typedScheme = archiveVerifiedMarkScheme(internal?.markSchemes);
  const paperIds = papers.map(paper => paper.id);
  const statementExcerpt = archivePdfExcerpt(internal?.statementExcerpt, "question", paperIds);
  const markSchemeExcerpt = typedScheme ? null : archivePdfExcerpt(internal?.markSchemeExcerpt, "mark-scheme", paperIds);
  const layers = archiveImageTextLayers(internal?.markSchemeExcerpt);
  const statementHtml = internalStatement || archiveHtml(text?.statement) || null;
  const roles = allowedAssetRoles(rights);
  const assets = (version?.assets ?? []).filter(asset => roles.some(role => role === asset.role));
  const hasAsset = (role: ArchiveAssetRole) => assets.some(asset => asset.role === role);
  const hasVerifiedMarkScheme = (value: { markSchemeStatus?: string; markSchemeText?: string | null } | undefined) =>
    value?.markSchemeStatus === "VERIFIED" && !!value.markSchemeText?.trim();
  return {
    ...summary, hasContent: !!(statementHtml || statementExcerpt || parts.length), topics, papers, statementHtml,
    statementExcerpt, markSchemeExcerpt, parts: internalStatement || statementExcerpt ? [] : parts,
    assets: archiveAssetLinks(question.id, assets.filter(asset => asset.role === "STATEMENT")),
    legacyImages: archiveLegacyAssetLinks(internal?.images, "diagram"),
    legacyMarkSchemes: typedScheme ? [] : archiveLegacyAssetLinks(internal?.markSchemes, "mark-scheme").map(image => ({ ...image, textLayer: layers.get(image.href) })),
    sourceLinks: internal ? archiveLegacySourceLinks(question.sources) : [],
    teacherNotesHtml: access.admin ? archiveHtml(text?.teacherNote) || null : null,
    support: {
      solution: !!internal?.solutionHtml?.trim() || archiveLegacyAssetLinks(internal?.solutionImages, "diagram").length > 0 ||
        rights.solution && (!!text?.solution?.trim() || hasAsset("SOLUTION")),
      markScheme: !!typedScheme || rights.markScheme && (hasVerifiedMarkScheme(text) ||
        !!version?.parts.some(part => hasVerifiedMarkScheme(part.texts[0])) || hasAsset("MARK_SCHEME")),
    },
  };
}

async function questionCardsById(access: ExamArchiveAccess, ids: string[]) {
  const details = await lookupExamArchiveQuestionCards(access, ids);
  const approvedVersions = details.flatMap(({ rights, question }) => rights.statement && question.taskVersionId
    ? [publishedVersion(question.taskVersionId, question.syllabus)] : []);
  const versions = approvedVersions.length ? await db().taskVersion.findMany({
    where: { OR: approvedVersions }, select: questionVersionSelect(access.admin),
  }) : [];
  const versionById = new Map(versions.map(row => [row.id, row]));
  const questionById = new Map(details.map(row => [row.question.id,
    archiveQuestionCard(access, row, row.question.taskVersionId ? versionById.get(row.question.taskVersionId) : undefined),
  ]));
  await db().auditEvent.createMany({ data: details.map(({ question }) => ({
    actorId: access.actor.id, action: "EXAM_ARCHIVE_QUESTION_READ", targetId: question.id,
  })) });
  return questionById;
}

export async function examArchiveQuestion(access: ExamArchiveAccess, rawId: string) {
  const cards = await questionCardsById(access, [examArchiveId(rawId)]);
  return cards.values().next().value!;
}

const archiveQuestionCardBatchSize = 30;
type ListedQuestionSource = { id: string; number: string; sourceReference: string | null };

export async function examArchiveQuestionCards(access: ExamArchiveAccess, questions: ListedQuestionSource[]) {
  const cards: Awaited<ReturnType<typeof examArchiveQuestion>>[] = [];
  for (let start = 0; start < questions.length; start += archiveQuestionCardBatchSize) {
    const batch = questions.slice(start, start + archiveQuestionCardBatchSize);
    const byId = await questionCardsById(access, [...new Set(batch.map(question => question.id))]);
    for (const { id, number, sourceReference } of batch) cards.push({ ...byId.get(id)!, number, sourceReference });
  }
  return cards;
}

export async function examArchiveSupport(access: ExamArchiveAccess, rawId: string, kind: "solution" | "mark-scheme") {
  const { question, rights } = await lookupExamArchiveQuestion(access, rawId);
  const solution = kind === "solution";
  if (solution && question.internalContent) {
    const internal = await db().examArchiveInternalContent.findUnique({
      where: { questionId: question.id }, select: { solutionHtml: true, solutionImages: true, images: true },
    });
    const html = archiveTypedHtml(question.id, internal?.solutionHtml, internal?.images);
    const assets = archiveLegacyAssetLinks(internal?.solutionImages, "diagram");
    if (html || assets.length) {
      await logExamArchiveAccess(access, "SOLUTION_READ", question.id);
      return { html, assets };
    }
  }
  if (!solution && question.internalContent) {
    const internal = await db().examArchiveInternalContent.findUnique({
      where: { questionId: question.id }, select: { images: true, markSchemes: true },
    });
    const scheme = archiveVerifiedMarkScheme(internal?.markSchemes);
    if (scheme) {
      const html = archiveTypedHtml(question.id, scheme, internal?.images);
      ensure(html, 404, "NOT_FOUND");
      await logExamArchiveAccess(access, "MARK_SCHEME_READ", question.id);
      return { html, assets: [] };
    }
  }
  ensure(question.taskVersionId && (solution ? rights.solution : rights.markScheme), 404, "NOT_FOUND");
  const role = solution ? "SOLUTION" : "MARK_SCHEME";
  const version = await db().taskVersion.findFirst({
    where: publishedVersion(question.taskVersionId, question.syllabus),
    select: {
      texts: { where: english, select: { solution: true, markSchemeText: true, markSchemeStatus: true } },
      parts: { orderBy: { position: "asc" }, select: {
        texts: { where: english, select: { markSchemeText: true, markSchemeStatus: true } },
      } },
      assets: { where: { role, ...localeAsset, file: fileWhere }, select: { id: true, caption: true } },
    },
  });
  ensure(version, 404, "NOT_FOUND");
  const text = version.texts[0];
  const partSchemes = version.parts.flatMap(part =>
    part.texts[0]?.markSchemeStatus === "VERIFIED" && part.texts[0].markSchemeText ? [part.texts[0].markSchemeText] : []);
  const html = archiveHtml(solution ? text?.solution : text?.markSchemeStatus === "VERIFIED" && text.markSchemeText
    ? text.markSchemeText : partSchemes.join("\n"));
  const assets = rights.assets ? archiveAssetLinks(question.id, version.assets) : [];
  ensure(html || assets.length, 404, "NOT_FOUND");
  await logExamArchiveAccess(access, solution ? "SOLUTION_READ" : "MARK_SCHEME_READ", question.id);
  return { html, assets };
}

function allowedAssetRoles(rights: ArchiveRights): ArchiveAssetRole[] {
  if (!rights.statement || !rights.assets) return [];
  return ["STATEMENT", ...(rights.solution ? ["SOLUTION" as const] : []), ...(rights.markScheme ? ["MARK_SCHEME" as const] : [])];
}

export function archiveImageMatchesType(bytes: Buffer, mime: string) {
  if (mime === "image/png") return bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  if (mime === "image/jpeg") return bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255;
  if (mime !== "image/svg+xml") return false;
  try { verifyBankSvg(bytes); return true; } catch { return false; }
}

export function examArchiveFileRange(header: string | null, size: number) {
  if (!header) return { start: 0, end: size - 1 };
  const match = /^bytes=(\d*)-(\d*)$/.exec(header);
  ensure(match && (match[1] || match[2]), 416, "INVALID_RANGE");
  const left = match[1] ? Number(match[1]) : null;
  const right = match[2] ? Number(match[2]) : null;
  ensure((left === null || Number.isSafeInteger(left)) && (right === null || Number.isSafeInteger(right)), 416, "INVALID_RANGE");
  const start = left ?? Math.max(0, size - right!);
  const end = left === null || right === null ? size - 1 : Math.min(right, size - 1);
  ensure(start >= 0 && start <= end, 416, "INVALID_RANGE");
  return { start, end };
}

export async function examArchiveAsset(access: ExamArchiveAccess, rawQuestionId: string, rawAssetId: string, request: Request) {
  const { question, rights } = await lookupExamArchiveQuestion(access, rawQuestionId);
  const assetId = examArchiveId(rawAssetId);
  if (typedDiagramId.test(assetId) && question.internalContent) {
    const internal = await db().examArchiveInternalContent.findUnique({
      where: { questionId: question.id }, select: { images: true },
    });
    const diagram = internalArchiveDiagrams(internal?.images).get(assetId);
    ensure(diagram, 404, "NOT_FOUND");
    const bytes = Buffer.from(diagram.svg);
    ensure(archiveImageMatchesType(bytes, "image/svg+xml"), 404, "NOT_FOUND");
    return archiveAssetResponse(access, assetId, bytes, "image/svg+xml", request);
  }
  const roles = allowedAssetRoles(rights);
  ensure(question.taskVersionId && roles.length, 404, "NOT_FOUND");
  const asset = await db().taskAsset.findFirst({
    where: { id: assetId, version: publishedVersion(question.taskVersionId, question.syllabus),
      role: { in: roles }, ...localeAsset, file: fileWhere },
    select: { file: { select: { storageKey: true, mimeType: true, size: true, sha256: true } } },
  });
  ensure(asset, 404, "NOT_FOUND");
  const { storageKey, mimeType, size, sha256 } = asset.file;
  ensure(/^[a-zA-Z0-9_-]{43}$/.test(storageKey) && size > 0 && size <= 8 * 1024 * 1024, 404, "NOT_FOUND");
  const root = privateStorageRoot();
  const filepath = path.join(root, storageKey);
  // Verify that no symlink redirects the stored identifier out of private storage.
  const bytes = await (async () => {
    try {
      const stat = await lstat(filepath);
      if (!stat.isFile() || stat.size !== size || await realpath(filepath) !== filepath) return null;
      return await readFile(filepath);
    } catch { return null; }
  })();
  ensure(bytes && bytes.length === size && digest(bytes) === sha256 && archiveImageMatchesType(bytes, mimeType), 404, "NOT_FOUND");
  return archiveAssetResponse(access, assetId, bytes, mimeType as DiagramMime, request);
}

async function archiveAssetResponse(access: ExamArchiveAccess, assetId: string, bytes: Buffer, mimeType: DiagramMime, request: Request) {
  const size = bytes.length;
  const range = request.headers.get("range");
  const headers = {
    ...examArchiveHeaders,
    "Content-Type": mimeType,
    "Content-Disposition": "inline",
    "Content-Security-Policy": "sandbox; default-src 'none'",
    "Cross-Origin-Resource-Policy": "same-origin",
    "Accept-Ranges": "bytes",
  };
  let bounds;
  try {
    bounds = examArchiveFileRange(range, size);
  } catch (err) {
    if (err instanceof AppError && err.status === 416) {
      return new Response(null, { status: 416, headers: { ...headers, "Content-Range": "bytes */" + size } });
    }
    throw err;
  }
  const { start, end } = bounds;
  await logExamArchiveAccess(access, "ASSET_READ", assetId);
  return new Response(request.method === "HEAD" ? null : new Uint8Array(bytes.subarray(start, end + 1)), {
    status: range ? 206 : 200,
    headers: {
      ...headers, "Content-Length": String(end - start + 1),
      ...(range ? { "Content-Range": "bytes " + start + "-" + end + "/" + size } : {}),
    },
  });
}
