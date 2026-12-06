import { createHash } from "node:crypto";
import { readFile, realpath, stat } from "node:fs/promises";
import path from "node:path";
import { parseArgs } from "node:util";
import { pathToFileURL } from "node:url";
import { db } from "../src/lib/prisma";
import type { Prisma } from "../src/generated/prisma/client";
import { archiveMarkSchemePackSchema, archiveMarkSchemeHtmlHash, reviewedMarkSchemeTranscription, nativeMarkSchemeForReview,
  type ArchiveMarkSchemePack } from "../src/lib/exam-archive-mark-schemes";
import { archiveSupportHash, archiveSupportSourceHash } from "../src/lib/exam-archive-support";
import { localArchiveSupportClient } from "./exam-archive-support-import.mjs";

import { checkArchiveDiagramReferences } from "../src/lib/exam-archive-diagrams";

type Client = ReturnType<typeof db>;
export type MSSourceRoots = { assetRoot: string; pdfRoots: string[] };

export function localMSAssetPath(href: string) {
  let url: URL;
  try { url = new URL(href); } catch { throw new Error("MS_ASSET_PATH"); }
  if (url.origin !== "https://maths4u.sbs" || url.username || url.password || url.search || url.hash) throw new Error("MS_ASSET_PATH");
  let filename: string;
  try { filename = decodeURIComponent(url.pathname); } catch { throw new Error("MS_ASSET_PATH"); }
  if (!/^\/uploads\/(?:exams|problems)\//.test(filename) || /[%\\\x00-\x1f\x7f]/.test(filename)
    || filename.split("/").some(p => p === "." || p === "..") || !/\.(?:png|jpe?g|svg)$/i.test(filename)) throw new Error("MS_ASSET_PATH");
  return filename.slice(1);
}

async function checkedFile(filename: string, roots: string[], expected: { sha256: string; bytes: number }, pdf = false) {
  const target = await realpath(filename);
  const allowed = await Promise.all(roots.map(root => realpath(root)));
  if (!allowed.some(root => {
    const relative = path.relative(root, target);
    return relative !== "" && !relative.startsWith(".." + path.sep) && relative !== ".." && !path.isAbsolute(relative);
  })) throw new Error("MS_SOURCE_OUTSIDE_ROOT");
  const info = await stat(target);
  if (!info.isFile() || info.size !== expected.bytes) throw new Error("MS_SOURCE_FILE_CHANGED");
  const bytes = await readFile(target);
  if (createHash("sha256").update(bytes).digest("hex") !== expected.sha256
    || pdf && bytes.subarray(0, 5).toString("ascii") !== "%PDF-") throw new Error("MS_SOURCE_FILE_CHANGED");
  return target;
}

async function checkedSources(pack: ArchiveMarkSchemePack, roots: MSSourceRoots) {
  if (!roots.assetRoot || !roots.pdfRoots.length) throw new Error("MS_SOURCE_ROOTS_REQUIRED");
  const pdfNames = new Map<string, string>();
  // No network fetches, copies or source-file writes are performed.
  for (const row of pack.questions) {
    for (const asset of row.evidence.sourceAssets) {
      await checkedFile(path.resolve(roots.assetRoot, localMSAssetPath(asset.href)), [roots.assetRoot], asset);
    }
    const pdf = await checkedFile(row.evidence.sourcePdf.localPath, roots.pdfRoots, row.evidence.sourcePdf, true);
    pdfNames.set(row.questionId, path.basename(pdf).toLowerCase());
  }
  return pdfNames;
}

export async function importArchiveMarkSchemes(client: Client, input: unknown, roots: MSSourceRoots, applyHash?: string) {
  const pack = archiveMarkSchemePackSchema.parse(input);
  const hash = archiveSupportHash(pack);
  if (applyHash && applyHash !== hash) throw new Error("MS_PLAN_CHANGED");
  const pdfNames = await checkedSources(pack, roots);
  return client.$transaction(async tx => {
    const changes: { questionId: string; revision: number; contentHash: string }[] = [];
    let existing = 0;
    for (const row of [...pack.questions].sort((a, b) => a.questionId.localeCompare(b.questionId))) {
      // Constant SQL with a separately bound value, never string interpolation.
      await tx.$queryRawUnsafe("SELECT questionId FROM ExamArchiveInternalContent WHERE questionId=? FOR UPDATE", row.questionId);
      const question = await tx.examArchiveQuestion.findFirst({ where: {
        id: row.questionId, syllabus: pack.scope.syllabus,
        topics: { some: { topic: { courseKey: pack.scope.courseKey, chapterKey: pack.scope.chapterKey,
          syllabus: pack.scope.syllabus } } },
      }, select: { internalContent: true, supportRevisions: { orderBy: { revision: "desc" }, take: 1 },
        papers: { select: { paper: { select: { syllabus: true, year: true, session: true, paperCode: true } } } } } });
      const source = question?.internalContent, previous = question?.supportRevisions[0];
      if (!source) throw new Error("MS_SCOPE_MISMATCH");
      if (archiveSupportSourceHash(source) !== row.sourceHash) throw new Error("MS_SOURCE_CHANGED");
      if (!previous || previous.sourceHash !== row.sourceHash) throw new Error("MS_SUPPORT_REVIEW_REQUIRED");
      const savedAssets = new Set(Array.isArray(source.markSchemes) ? source.markSchemes.flatMap(item =>
        item && typeof item === "object" && !Array.isArray(item) && typeof item.href === "string" ? [item.href] : []) : []);
      if (row.evidence.sourceAssets.some(asset => !savedAssets.has(asset.href))) throw new Error("MS_ASSET_NOT_IN_SOURCE");
      if (!question.papers.some(({ paper }) => {
        const session = paper.session === "June" ? "s" : paper.session === "November" ? "w" : paper.session === "March" ? "m" : "";
        const name = paper.syllabus + "_" + session + String(paper.year).slice(-2) + "_ms_" + paper.paperCode + ".pdf";
        return !!session && pdfNames.get(row.questionId) === name;
      })) throw new Error("MS_PAPER_MISMATCH");
      const native = nativeMarkSchemeForReview(source.markSchemes, row.evidence, pdfNames.get(row.questionId)!);
      if (row.evidence.nativeSourceHtmlHash !== undefined && !native) throw new Error("MS_NATIVE_SOURCE_CHANGED");
      const previousReview = previous.review && typeof previous.review === "object" && !Array.isArray(previous.review) ? previous.review : {};
      checkArchiveDiagramReferences([row.markSchemeHtml], source.images, previousReview.diagrams);
      const proof = reviewedMarkSchemeTranscription(previous);
      const entryHash = archiveSupportHash(row);
      if (proof?.batch === pack.key && proof.entryHash === entryHash) { existing++; continue; }
      if (previous.contentHash !== row.expectedSupportHash) throw new Error("MS_SUPPORT_CHANGED");
      // Native corrections require the stored HTML/PDF/page proof above; ordinary imports still cannot replace typed MS.
      if (previous.markSchemeHtml && !proof && (!native || previous.markSchemeHtml !== native)) throw new Error("MS_ALREADY_TYPED");
      if (!previous.answerHtml || !previous.solutionHtml) throw new Error("MS_SUPPORT_REVIEW_REQUIRED");
      const transcription = {
        format: "verified-ms-transcription-v1", batch: pack.key, entryHash,
        baseSupportHash: proof?.baseSupportHash ?? previous.contentHash, htmlHash: archiveMarkSchemeHtmlHash(row.markSchemeHtml), evidence: row.evidence,
      };
      const contentHash = archiveSupportHash({ previous: previous.contentHash, transcription, markSchemeHtml: row.markSchemeHtml });
      const revision = previous.revision + 1;
      changes.push({ questionId: row.questionId, revision, contentHash });
      if (applyHash) {
        const oldReview = previous.review && typeof previous.review === "object" && !Array.isArray(previous.review) ? previous.review : {};
        await tx.examArchiveSupportRevision.create({ data: {
          id: "exam_support_" + archiveSupportHash([row.questionId, revision, contentHash]).slice(0, 40),
          questionId: row.questionId, revision, sourceHash: row.sourceHash, contentHash,
          statementHtml: previous.statementHtml, answerHtml: previous.answerHtml, hintHtml: previous.hintHtml,
          solutionHtml: previous.solutionHtml, markSchemeHtml: row.markSchemeHtml,
          parts: previous.parts as Prisma.InputJsonValue, review: { ...oldReview, markSchemeTranscription: transcription },
        } });
      }
    }
    return { hash, mode: applyHash ? "applied" : "dry-run", scope: pack.scope, questions: pack.questions.length,
      existing, inserted: applyHash ? changes.length : 0, pending: applyHash ? 0 : changes.length, changes };
  }, { timeout: 120_000 });
}

async function main() {
  const { values } = parseArgs({ options: {
    source: { type: "string" }, "env-file": { type: "string" }, "asset-root": { type: "string" },
    "pdf-root": { type: "string", multiple: true }, apply: { type: "string" },
  } });
  if (!values.source || !values["env-file"] || !values["asset-root"] || !values["pdf-root"]?.length
    || values.apply && !/^[a-f0-9]{64}$/.test(values.apply)) throw new Error("MS_USAGE");
  const client = await localArchiveSupportClient(values["env-file"]);
  try {
    const result = await importArchiveMarkSchemes(client, JSON.parse(await readFile(values.source, "utf8")),
      { assetRoot: values["asset-root"], pdfRoots: values["pdf-root"] }, values.apply);
    console.log(JSON.stringify(result, null, 2));
  } finally { await client.$disconnect(); }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main().catch(error => {
  const safe = error instanceof Error && /^(?:MS|SUPPORT)_[A-Z_]+$/.test(error.message) ? error.message : "MS_IMPORT_FAILED";
  console.error(safe); process.exitCode = 1;
});
