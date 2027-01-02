/** Run once on a fresh schema. No import of users, credentials or student work. */
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { realpath, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { db } from "../../src/lib/prisma";
import { digest } from "../../src/lib/security";
import { archiveSupportSourceHash } from "../../src/lib/exam-archive-support";
import { examArchiveSyllabuses } from "../../src/lib/exam-archive-access";

const env = process.env;
assert.equal(env.MATHS4U_ENV, "test");
const target = new URL(env.MATHS4U_DATABASE_URL!);
assert.equal(target.host, "127.0.0.1:33321");
assert.equal(target.pathname, "/maths4u_test_access_03");
assert.equal(env.MATHS4U_DATABASE_NAME, target.pathname.slice(1));
assert.equal(env.APP_URL, "http://127.0.0.1:3163");
const storage = resolve(".local/0606-public-lessons/pre-move-access/assets");
assert.equal(await realpath(env.PRIVATE_STORAGE_PATH!), storage);
assert.match(env.QA_ACCESS_KEY ?? "", /^[a-f0-9]{32}$/);
assert.match(env.QA_FURTHER_CLASS ?? "", /^[a-z0-9]{20,32}$/);

const ago = new Date(Date.now() - 3600_000), later = new Date(Date.now() + 3600_000);
const client = db();
try {
  await client.$transaction(async tx => {
    for (const count of await Promise.all([tx.user.count(), tx.examArchiveQuestion.count(),
      tx.task.count(), tx.classPresentationLibrary.count(), tx.auditEvent.count()])) assert.equal(count, 0);
    const students = ["room", "student", "blocked", "expired", "revoked", "limited", "future", "further", "former", "slides"];
    for (const id of ["owner", "admin", "teacher", ...students]) {
      const role = id === "teacher" ? "TEACHER" : students.includes(id) ? "STUDENT" : "ADMIN";
      await tx.user.create({ data: { id, username: "fixture_" + id, displayName: "Fixture " + id,
        status: id === "blocked" ? "BLOCKED" : "ACTIVE", passwordHash: "unused", roles: { create: { role } } } });
    }
    await tx.classPresentationLibrary.create({ data: { id: "classroom", ownerId: "owner", roomId: "room", roomEnabled: true } });
    await tx.classroom.create({ data: { id: env.QA_FURTHER_CLASS, teacherId: "owner", title: "Fixture", joinCode: "unused",
      members: { create: [{ userId: "further" }, { userId: "slides" }, { userId: "former", removedAt: ago }] } } });
    for (const userId of ["room", "blocked", "expired", "revoked", "limited", "future", "further"]) {
      await tx.examArchiveGrant.create({ data: { userId, issuerId: "owner",
        startsAt: userId === "future" ? later : ago, revokedAt: userId === "revoked" ? ago : null,
        expiresAt: userId === "expired" ? ago : new Date(later.getTime() + 3600_000),
        syllabuses: userId === "limited" ? ["9709"] : userId === "further" ? ["9231"] : [] } });
    }
    // Distinct sessions allow role switches and logouts without changing a single grant.
    for (const name of ["owner", "admin", "teacher", ...students, "asStudent", "asRoom", "ended", "signedOut",
      "room375", "room1280", "room1920"]) {
      const preview = name.startsWith("as");
      const userId = preview ? "owner" : /^(room|ended|signedOut)/.test(name) ? "room" : name;
      await tx.session.create({ data: { userId, tokenHash: digest(digest(env.QA_ACCESS_KEY + name)),
        expiresAt: name === "ended" ? ago : later, revokedAt: name === "signedOut" ? ago : null,
        ...(preview && { lensMode: name === "asRoom" ? "USER" : "ROLE", lensRole: "STUDENT",
          lensTargetId: name === "asRoom" ? "room" : null, lensTouchedAt: new Date(), lensNonce: randomBytes(16).toString("hex") }) } });
    }
    for (const code of examArchiveSyllabuses) {
      const key = randomBytes(32).toString("base64url");
      const marker = "RestrictedFixture" + code;
      const image = { id: "typed-diagram-check", caption: marker,
        svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><title>' + marker + '</title><path d="M0 50L100 50" fill="none" stroke="#222"/></svg>' };
      const bytes = Buffer.from(image.svg);
      await writeFile(join(storage, key), bytes, { flag: "wx" });
      await tx.task.create({ data: { id: "legacy" + code, ownerId: "owner", visibility: "PUBLIC", origin: "CAMBRIDGE_EXAM",
        examArchivedAt: ago, versions: { create: { id: "version" + code, number: 1, syllabus: code,
          texts: { create: { locale: "en", title: marker, statement: marker, hint: marker, solution: marker, teacherNote: "StaffOnly" } },
          assets: { create: { id: "asset" + code, role: "STATEMENT", caption: marker, file: { create: {
            id: "file" + code, ownerId: "owner", originalName: "test.svg", storageKey: key, size: bytes.length,
            mimeType: "image/svg+xml", sha256: digest(bytes) } } } } } } } });
      const source = { questionId: "q" + code, statementHtml: "<p>" + marker + "</p><p>[[diagram:typed-diagram-check]]</p>",
        images: [image], solutionImages: [], markSchemes: [] };
      await tx.examArchiveQuestion.create({ data: { id: source.questionId, syllabus: code, marks: 1,
        taskVersionId: "version" + code, studentApproved: true, approvalReference: "fixture",
        statementAllowed: true, assetsAllowed: true, solutionAllowed: true, markSchemeAllowed: true,
        papers: { create: { number: "1", paper: { create: { id: "p" + code, year: 2025, session: "May/June",
          paperCode: "11", syllabus: code, documents: { create: ["question", "mark-scheme"].map(kind => {
            const pdf = Buffer.from("%PDF-1.7\n%" + marker + kind + "\n%%EOF");
            return { kind, name: code + "_s25_" + (kind === "question" ? "qp" : "ms") + "_11.pdf",
              bytes: pdf, size: pdf.length, sha256: digest(pdf) };
          }) } } } } },
        topics: { create: { topic: { create: { id: "t" + code, syllabus: code, title: marker, courseKey: code,
          courseTitle: "Course " + code, chapterKey: "unit", chapterTitle: "Unit", chapterOrder: 1, position: 1 } } } } } });
      await tx.examArchiveInternalContent.create({ data: source });
      await tx.examArchiveSupportRevision.create({ data: { id: "s" + code, revision: 1, questionId: source.questionId,
        sourceHash: archiveSupportSourceHash(source), contentHash: digest(marker), parts: [], review: {},
        answerHtml: marker + "answer", hintHtml: marker + "hint", solutionHtml: marker + "solution", markSchemeHtml: marker + "scheme" } });
    }
  }, { timeout: 30000 });
} finally { await client.$disconnect(); }
