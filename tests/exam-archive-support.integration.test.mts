import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { parse } from "dotenv";
import { importArchiveSupport } from "../scripts/exam-archive-support-import.mjs";
import { archiveSupportPackSchema, archiveSupportHash } from "../src/lib/exam-archive-support";
import { db } from "../src/lib/prisma";

const envFile = process.env.ARENA_ARCHIVE_SUPPORT_TEST_ENV;
const packFile = process.env.ARENA_ARCHIVE_SUPPORT_TEST_PACK;

test("reviewed support imports are isolated, atomic, immutable and idempotent", {
  skip: !envFile || !packFile, timeout: 120_000,
}, async () => {
  const env = parse(await readFile(envFile!));
  const url = new URL(env.MATHS4U_DATABASE_URL);
  assert.equal(env.MATHS4U_ENV, "test");
  assert.equal(url.hostname, "127.0.0.1"); assert.equal(url.port, "33317");
  assert.match(url.pathname, /^\/maths4u_test_[a-zA-Z0-9_]+$/);
  assert.equal(env.MATHS4U_DATABASE_NAME, url.pathname.slice(1));
  Object.assign(process.env, env);
  const client = db();
  try {
    const pack = archiveSupportPackSchema.parse(JSON.parse(await readFile(packFile!, "utf8")));
    const sourcesBefore = await client.examArchiveInternalContent.findMany({
      where: { questionId: { in: pack.questions.map(q => q.questionId) } }, orderBy: { questionId: "asc" },
    });
    const taskVersionsBefore = await client.taskVersion.count();
    const progressBefore = await client.learningProgress.count();
    const dry = await importArchiveSupport(client, pack);
    const applied = await importArchiveSupport(client, pack, dry.hash);
    const revisionsAfter = await client.examArchiveSupportRevision.findMany({ orderBy: { id: "asc" } });
    assert.equal(applied.inserted, dry.pending);
    const repeat = await importArchiveSupport(client, pack, dry.hash);
    assert.equal(repeat.inserted, 0); assert.equal(repeat.existing, pack.questions.length);

    const paired = pack.questions.find(q => q.review.statementImageReplacements?.length);
    if (paired) {
      const invalidReplacement = structuredClone(pack);
      invalidReplacement.questions = [structuredClone(paired)];
      invalidReplacement.questions[0].review.statementImageReplacements![0].sourceHref += ".not-a-source";
      await assert.rejects(importArchiveSupport(client, invalidReplacement, archiveSupportHash(invalidReplacement)),
        /SUPPORT_STATEMENT_IMAGE_REPLACEMENT_INVALID/);
      assert.deepEqual(await client.examArchiveSupportRevision.findMany({ orderBy: { id: "asc" } }), revisionsAfter);
    }

    await assert.rejects(importArchiveSupport(client, pack, "0".repeat(64)), /SUPPORT_PLAN_CHANGED/);
    const stale = structuredClone(pack); stale.questions[0].sourceHash = "0".repeat(64);
    await assert.rejects(importArchiveSupport(client, stale, archiveSupportHash(stale)), /SUPPORT_SOURCE_CHANGED/);
    const other = structuredClone(pack); other.scope.chapterKey = "wrong-chapter";
    await assert.rejects(importArchiveSupport(client, other, archiveSupportHash(other)), /SUPPORT_SCOPE_MISMATCH/);
    const broken = structuredClone(pack);
    // Native typed MS are unchanged by the separate transcription stage.
    // Use two of them so this still exercises a real first write before rollback.
    broken.questions = broken.questions.filter(q => q.markSchemeHtml);
    broken.questions.sort((a, b) => a.questionId.localeCompare(b.questionId));
    assert(broken.questions.length >= 2, "The rehearsal pack must contain at least two questions.");
    // The first write must roll back when a later official-MS check fails.
    broken.questions[0].solutionHtml += "<p>Rollback probe.</p>";
    broken.questions[1].markSchemeHtml = "<p>Unauthorised MS alteration.</p>";
    await assert.rejects(importArchiveSupport(client, broken, archiveSupportHash(broken)), /SUPPORT_MS_CHANGED/);
    assert.deepEqual(await client.examArchiveSupportRevision.findMany({ orderBy: { id: "asc" } }), revisionsAfter);
    assert.deepEqual(await client.examArchiveInternalContent.findMany({
      where: { questionId: { in: pack.questions.map(q => q.questionId) } }, orderBy: { questionId: "asc" },
    }), sourcesBefore);
    assert.equal(await client.taskVersion.count(), taskVersionsBefore);
    assert.equal(await client.learningProgress.count(), progressBefore);
  } finally { await client.$disconnect(); }
});
