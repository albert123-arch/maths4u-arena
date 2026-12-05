import { readFile } from "node:fs/promises";
import { parseArgs } from "node:util";
import { pathToFileURL } from "node:url";
import { parse } from "dotenv";
import { databaseConfig } from "../src/lib/database-url";
import { db } from "../src/lib/prisma";
import { archiveSupportHash, archiveSupportSourceHash, archiveSupportPackSchema, assembleArchiveAnswers,
  checkArchiveStatementImageReplacements, type ArchiveSupportPack } from "../src/lib/exam-archive-support";

import { reviewedMarkSchemeTranscription } from "../src/lib/exam-archive-mark-schemes";

import { checkArchiveDiagramReferences } from "../src/lib/exam-archive-diagrams";

type Client = ReturnType<typeof db>;

export async function importArchiveSupport(client: Client, input: unknown, applyHash?: string) {
  const pack = archiveSupportPackSchema.parse(input);
  const hash = archiveSupportHash(pack);
  if (applyHash && applyHash !== hash) throw new Error("SUPPORT_PLAN_CHANGED");
  return client.$transaction(async tx => {
    const changes: { questionId: string; revision: number; contentHash: string }[] = [];
    let existing = 0;
    for (const row of [...pack.questions].sort((a, b) => a.questionId.localeCompare(b.questionId))) {
      // Serialize concurrent editorial imports on the existing canonical source row.
      await tx.$queryRaw`SELECT questionId FROM ExamArchiveInternalContent WHERE questionId=${row.questionId} FOR UPDATE`;
      const question = await tx.examArchiveQuestion.findFirst({ where: {
        id: row.questionId, syllabus: pack.scope.syllabus,
        topics: { some: { topic: { courseKey: pack.scope.courseKey, chapterKey: pack.scope.chapterKey,
          syllabus: pack.scope.syllabus } } },
      }, select: { internalContent: true, supportRevisions: { orderBy: { revision: "desc" }, take: 1 } } });
      const source = question?.internalContent;
      if (!source) throw new Error("SUPPORT_SCOPE_MISMATCH");
      if (archiveSupportSourceHash(source) !== row.sourceHash) throw new Error("SUPPORT_SOURCE_CHANGED");
      const schemes = source.markSchemes;
      const scheme = Array.isArray(schemes) ? schemes.find(item => item && typeof item === "object" && !Array.isArray(item)
        && item.format === "verified-html" && typeof item.html === "string") : null;
      const originalMS = scheme && typeof scheme === "object" && !Array.isArray(scheme) ? scheme.html : null;
      // Official marking is retained byte for byte, never inferred from a worked solution.
      if (row.markSchemeHtml !== (originalMS ?? null)) throw new Error("SUPPORT_MS_CHANGED");
      checkArchiveStatementImageReplacements(row, source.images);
      const answerHtml = assembleArchiveAnswers(row.parts);
      const contentHash = archiveSupportHash({ ...row, answerHtml, batch: pack.key });
      const previous = question.supportRevisions[0];
      const transcription = reviewedMarkSchemeTranscription(previous);
      // Replaying an earlier answer/solution pack must not demote a source-checked text MS.
      if (previous?.contentHash === contentHash || previous?.sourceHash === row.sourceHash
          && transcription?.baseSupportHash === contentHash) { existing++; continue; }
      if (previous?.markSchemeHtml && previous.markSchemeHtml !== originalMS && !transcription) {
        throw new Error("SUPPORT_MS_PROOF_INVALID");
      }
      const markSchemeHtml = transcription ? previous!.markSchemeHtml : row.markSchemeHtml;
      checkArchiveDiagramReferences([row.statementHtml, answerHtml, row.hintHtml, row.solutionHtml, markSchemeHtml],
        source.images, row.review.diagrams);
      const finalHash = transcription ? archiveSupportHash({ contentHash, markSchemeHtml }) : contentHash;
      const markSchemeReview = transcription
        ? { markSchemeTranscription: { ...transcription, baseSupportHash: contentHash } } : {};
      const revision = (previous?.revision ?? 0) + 1;
      changes.push({ questionId: row.questionId, revision, contentHash: finalHash });
      if (applyHash) await tx.examArchiveSupportRevision.create({ data: {
        id: "exam_support_" + archiveSupportHash([row.questionId, revision, finalHash]).slice(0, 40),
        questionId: row.questionId, revision, sourceHash: row.sourceHash, contentHash: finalHash, statementHtml: row.statementHtml, answerHtml,
        hintHtml: row.hintHtml, solutionHtml: row.solutionHtml, markSchemeHtml,
        parts: row.parts, review: { ...row.review, batch: pack.key, ...markSchemeReview },
      } });
    }
    return { hash, mode: applyHash ? "applied" : "dry-run", scope: pack.scope,
      questions: pack.questions.length, existing, inserted: applyHash ? changes.length : 0,
      pending: applyHash ? 0 : changes.length, changes };
  }, { timeout: 120_000 });
}

export async function localArchiveSupportClient(envFile: string) {
  const env = parse(await readFile(envFile));
  for (const key of ["MATHS4U_ENV", "MATHS4U_DATABASE_URL", "MATHS4U_DATABASE_NAME"]) {
    if (!env[key]) throw new Error("SUPPORT_LOCAL_ONLY");
    process.env[key] = env[key];
  }
  const config = databaseConfig();
  if (env.MATHS4U_ENV !== "test" || config.host !== "127.0.0.1" || config.port !== 33317
      || !/^maths4u_test_[a-zA-Z0-9_]+$/.test(config.database)) throw new Error("SUPPORT_LOCAL_ONLY");
  return db();
}

async function main() {
  const { values } = parseArgs({ options: {
    source: { type: "string" }, "env-file": { type: "string" }, apply: { type: "string" },
  } });
  if (!values.source || !values["env-file"] || values.apply && !/^[a-f0-9]{64}$/.test(values.apply)) {
    throw new Error("SUPPORT_USAGE");
  }
  const input = JSON.parse(await readFile(values.source, "utf8")) as ArchiveSupportPack;
  const client = await localArchiveSupportClient(values["env-file"]);
  try {
    const result = await importArchiveSupport(client, input, values.apply);
    // Only identities and hashes are logged. Private question/answer content stays local.
    console.log(JSON.stringify(result, null, 2));
  } finally { await client.$disconnect(); }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main().catch(error => {
  const safe = error instanceof Error && /^SUPPORT_[A-Z_]+$/.test(error.message) ? error.message : "SUPPORT_IMPORT_FAILED";
  console.error(safe); process.exitCode = 1;
});
