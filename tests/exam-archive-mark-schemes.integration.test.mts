import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { archiveMarkSchemePackSchema, reviewedMarkSchemeTranscription } from "../src/lib/exam-archive-mark-schemes";
import { archiveSupportHash } from "../src/lib/exam-archive-support";
import { importArchiveMarkSchemes, type MSSourceRoots } from "../scripts/exam-archive-mark-scheme-import.mjs";
import { importArchiveSupport, localArchiveSupportClient } from "../scripts/exam-archive-support-import.mjs";

const envFile = process.env.ARENA_ARCHIVE_SUPPORT_TEST_ENV;
const msFile = process.env.ARENA_ARCHIVE_MS_TEST_PACK;
const baseFile = process.env.ARENA_ARCHIVE_SUPPORT_TEST_PACK;
const assetRoot = process.env.ARENA_ARCHIVE_MS_ASSET_ROOT;
const pdfRoots = process.env.ARENA_ARCHIVE_MS_PDF_ROOTS?.split("|").filter(Boolean);

test("source-checked MS append atomically without changing answers, sources, native MS or learner data", {
  skip: !envFile || !msFile || !baseFile || !assetRoot || !pdfRoots?.length, timeout: 120_000,
}, async () => {
  const client = await localArchiveSupportClient(envFile!);
  const roots: MSSourceRoots = { assetRoot: assetRoot!, pdfRoots: pdfRoots! };
  try {
    const pack = archiveMarkSchemePackSchema.parse(JSON.parse(await readFile(msFile!, "utf8")));
    const base = JSON.parse(await readFile(baseFile!, "utf8"));
    assert(pack.questions.length >= 2);
    const ids = base.questions.map((q: { questionId: string }) => q.questionId);
    const questionsBefore = await client.examArchiveQuestion.findMany({ where: { id: { in: ids } }, orderBy: { id: "asc" },
      include: { internalContent: true, papers: { orderBy: { paperId: "asc" } }, topics: { orderBy: { topicId: "asc" } } } });
    const revisionsBefore = await client.examArchiveSupportRevision.findMany({ orderBy: { id: "asc" } });
    const latestBefore = await client.examArchiveQuestion.findMany({ where: { id: { in: ids } }, select: {
      id: true, supportRevisions: { orderBy: { revision: "desc" }, take: 1 } } });
    const protectedBefore = await Promise.all([client.taskVersion.count(), client.taskText.count(),
      client.learningProgress.count(), client.attempt.count(), client.answer.count(), client.review.count(),
      client.work.count(), client.workItem.count(), client.examArchiveGrant.count()]);
    const dry = await importArchiveMarkSchemes(client, pack, roots);
    const applied = await importArchiveMarkSchemes(client, pack, roots, dry.hash);
    assert.equal(applied.inserted, dry.pending);
    const repeat = await importArchiveMarkSchemes(client, pack, roots, dry.hash);
    assert.equal(repeat.inserted, 0); assert.equal(repeat.existing, pack.questions.length);

    const after = await client.examArchiveQuestion.findMany({ where: { id: { in: ids } }, select: {
      id: true, supportRevisions: { orderBy: { revision: "desc" }, take: 1 } } });
    for (const saved of latestBefore) {
      const prior = saved.supportRevisions[0], current = after.find(q => q.id === saved.id)!.supportRevisions[0];
      for (const field of ["sourceHash", "statementHtml", "answerHtml", "hintHtml", "solutionHtml", "parts"] as const) {
        assert.deepEqual(current[field], prior[field], saved.id + " " + field);
      }
      const updated = pack.questions.find(q => q.questionId === saved.id);
      if (updated) {
        assert.equal(current.markSchemeHtml, updated.markSchemeHtml);
        assert(reviewedMarkSchemeTranscription(current), saved.id);
      } else assert.deepEqual(current, prior, "Other typed MS must be byte-for-byte unchanged.");
    }
    assert.equal(after.filter(q => q.supportRevisions[0].markSchemeHtml).length, ids.length);
    assert.deepEqual(await client.examArchiveSupportRevision.findMany({
      where: { id: { in: revisionsBefore.map(r => r.id) } }, orderBy: { id: "asc" } }), revisionsBefore);

    const stable = await client.examArchiveSupportRevision.findMany({ orderBy: { id: "asc" } });
    async function rejected(input: unknown, message: RegExp) {
      await assert.rejects(importArchiveMarkSchemes(client, input, roots, archiveSupportHash(input)), message);
      assert.deepEqual(await client.examArchiveSupportRevision.findMany({ orderBy: { id: "asc" } }), stable);
    }
    await assert.rejects(importArchiveMarkSchemes(client, pack, roots, "0".repeat(64)), /MS_PLAN_CHANGED/);
    const stale = structuredClone(pack); stale.questions[0].sourceHash = "0".repeat(64);
    await rejected(stale, /MS_SOURCE_CHANGED/);
    const native = pack.questions.find(q => q.evidence.nativeSourceHtmlHash);
    if (native) {
      const changedPin = structuredClone(pack);
      changedPin.questions.find(q => q.questionId === native.questionId)!.evidence.nativeSourceHtmlHash = "0".repeat(64);
      await rejected(changedPin, /MS_NATIVE_SOURCE_CHANGED/);
      const changedPages = structuredClone(pack);
      changedPages.questions.find(q => q.questionId === native.questionId)!.evidence.sourcePdf.checkedPages = [];
      await rejected(changedPages, /MS_NATIVE_SOURCE_CHANGED/);
    }
    const parent = structuredClone(pack); parent.questions[0].expectedSupportHash = "0".repeat(64);
    await rejected(parent, /MS_SUPPORT_CHANGED/);
    const file = structuredClone(pack); file.questions[0].evidence.sourceAssets[0].sha256 = "0".repeat(64);
    await rejected(file, /MS_SOURCE_FILE_CHANGED/);
    const scope = structuredClone(pack); scope.scope.chapterKey = "wrong-chapter";
    await rejected(scope, /MS_SCOPE_MISMATCH/);
    const foreign = structuredClone(pack);
    const other = pack.questions.find(q => q.evidence.sourceAssets[0].href !== foreign.questions[0].evidence.sourceAssets[0].href)!;
    foreign.questions[0].evidence.sourceAssets = other.evidence.sourceAssets;
    await rejected(foreign, /MS_ASSET_NOT_IN_SOURCE/);
    const pdf = structuredClone(pack);
    pdf.questions[0].evidence.sourcePdf = pack.questions.find(q => q.evidence.sourcePdf.sha256 !== pdf.questions[0].evidence.sourcePdf.sha256)!.evidence.sourcePdf;
    await rejected(pdf, /MS_PAPER_MISMATCH/);
    const outsideRoots = { assetRoot: roots.assetRoot, pdfRoots: [roots.assetRoot] };
    await assert.rejects(importArchiveMarkSchemes(client, pack, outsideRoots), /MS_SOURCE_OUTSIDE_ROOT/);

    // Exercise an actual preceding INSERT, then a later source failure, in one transaction.
    const broken = structuredClone(pack);
    broken.key += "-rollback";
    broken.questions.sort((a, b) => a.questionId.localeCompare(b.questionId));
    const first = broken.questions[0];
    first.expectedSupportHash = after.find(q => q.id === first.questionId)!.supportRevisions[0].contentHash;
    first.markSchemeHtml += '<div class="archive-ms-note"><p>Rollback probe.</p></div>';
    broken.questions[1].sourceHash = "0".repeat(64);
    await rejected(broken, /MS_SOURCE_CHANGED/);

    // Older answer/solution imports remain idempotent and cannot remove the new text MS.
    const replay = await importArchiveSupport(client, base, archiveSupportHash(base));
    assert.equal(replay.inserted, 0); assert.equal(replay.existing, ids.length);
    assert.deepEqual(await client.examArchiveSupportRevision.findMany({ orderBy: { id: "asc" } }), stable);
    assert.deepEqual(await client.examArchiveQuestion.findMany({ where: { id: { in: ids } }, orderBy: { id: "asc" },
      include: { internalContent: true, papers: { orderBy: { paperId: "asc" } }, topics: { orderBy: { topicId: "asc" } } } }), questionsBefore);
    assert.deepEqual(await Promise.all([client.taskVersion.count(), client.taskText.count(),
      client.learningProgress.count(), client.attempt.count(), client.answer.count(), client.review.count(),
      client.work.count(), client.workItem.count(), client.examArchiveGrant.count()]), protectedBefore);
    console.log(JSON.stringify({ msQuestions: pack.questions.length, inserted: applied.inserted, allTypedMS: ids.length,
      existingNativePreserved: ids.length - pack.questions.length, repeatInserted: 0, oldPackReplayInserted: 0, guards: 9,
      originalSourceAndLearnerData: "unchanged", hash: dry.hash }));
  } finally { await client.$disconnect(); }
});
