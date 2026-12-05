import assert from "node:assert/strict";
import test from "node:test";
import { createHash, randomUUID } from "node:crypto";
import { db } from "../src/lib/prisma";
import { bankRevision, contentPackage } from "../src/lib/content-package-content";
import { resetRetiredPracticeProgress } from "../src/lib/content-packages";
import { userSelect } from "../src/lib/security";

const raw = process.env.MATHS4U_DATABASE_URL;
const target = raw ? new URL(raw) : null;
const localFixture = process.env.MATHS4U_ENV === "test" && target?.hostname === "127.0.0.1"
  && target.port === "33317" && /^\/maths4u_test_arena_curriculum_[a-f0-9]{10}$/.test(target.pathname);
const digest = (value: unknown) => createHash("sha256").update(JSON.stringify(value)).digest("hex");

test("Rational owner-approved reset deletes only retired practice evidence, never retained task results", { skip: !localFixture }, async () => {
  const client = db(), p = contentPackage("9231-fp1-rational");
  const retired = bankRevision(p.key)!.retired!;
  try {
    const actor = await client.user.findFirstOrThrow({ where: { status: "ACTIVE", roles: { some: { role: "ADMIN" } } }, select: userSelect });
    const before = digest(await client.independentCheck.findMany({ orderBy: { id: "asc" } }));
    const refs = await client.importRecord.findMany({ where: { sourceProject: "arena-package-" + p.key },
      include: { task: { include: { versions: { orderBy: { number: "desc" }, take: 1 } } } } });
    const uids = [refs.find(r => retired.has(r.legacyId))!.legacyId,
      p.questions.find(q => q.collection === "short")!.id, p.questions.find(q => q.collection === "exam")!.id];
    const versions = uids.map(uid => refs.find(r => r.legacyId === uid)!.task.versions[0].id);
    const rollback = Error("ROLL_BACK_OWN_RESET_FIXTURE");
    try {
      await client.$transaction(async tx => {
        const rows = [];
        for (const taskVersionId of versions) rows.push(await tx.independentCheck.create({ data: {
          userId: actor.id, taskVersionId, eventKey: randomUUID(), contentVersion: "qa-reset-fixture",
          answers: {}, correct: true, helpUsed: false,
        } }));
        assert.equal(await resetRetiredPracticeProgress(tx, p), 1);
        assert.equal(await tx.independentCheck.count({ where: { id: rows[0].id } }), 0);
        assert.equal(await tx.independentCheck.count({ where: { id: { in: rows.slice(1).map(row => row.id) } } }), 2);
        throw rollback;
      }, { timeout: 30000 });
      assert.fail("The test fixture must roll back");
    } catch (error) { assert.equal(error, rollback); }
    assert.equal(digest(await client.independentCheck.findMany({ orderBy: { id: "asc" } })), before);
  } finally { await client.$disconnect(); }
});
