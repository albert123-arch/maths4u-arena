/** Dry-run or apply a pinned Mechanics edition on the curriculum QA fixture. */
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { parse } from "dotenv";
import mysql, { type RowDataPacket } from "mysql2/promise";

const cfg = parse(readFileSync(".local/arena-curriculum-release-20261204/qa.env"));
const destination = new URL(cfg.MATHS4U_DATABASE_URL);
assert(cfg.MATHS4U_ENV === "test" && destination.protocol === "mysql:" && destination.host === "127.0.0.1:33317"
  && /^\/maths4u_test_arena_curriculum_[a-f0-9]{10}$/.test(destination.pathname)
  && destination.pathname === "/" + cfg.MATHS4U_DATABASE_NAME && !destination.search && !destination.hash);
Object.assign(process.env, cfg, { MATHS4U_BUILD: "0" });

const { db } = await import("../../src/lib/prisma");
const { userSelect } = await import("../../src/lib/security");
const { applyContentPackage, planContentPackage } = await import("../../src/lib/content-packages");
const qa = JSON.parse(readFileSync(".local/stage2-accounts.json", "utf8"));
assert(qa.admin.username.startsWith("stage2.qa.admin."));
const sql = await mysql.createConnection({ host: destination.hostname, port: Number(destination.port),
  database: cfg.MATHS4U_DATABASE_NAME, user: decodeURIComponent(destination.username),
  password: decodeURIComponent(destination.password), connectTimeout: 5_000 });

const friction = process.argv.includes("--friction");
const connected = process.argv.includes("--connected");
const generalMotion = process.argv.includes("--general-motion");
const momentum = process.argv.includes("--momentum");
const workEnergy = process.argv.includes("--work-energy");
const power = process.argv.includes("--power");
const statisticsEditions = {
  representation: { baseline: "1.0.1", add: 32 },
  "central-tendency": { baseline: "1.0.3", add: 30 },
  variation: { baseline: "1.0.2", add: 34 },
  probability: { baseline: "1.0.0", add: 35 },
  counting: { baseline: "1.0.0", add: 35 },
  distributions: { baseline: "1.0.1", add: 35 },
  "binomial-geometric": { baseline: "1.0.1", add: 35 },
  normal: { baseline: "1.0.1", add: 35 },
};
const statisticsFlags = Object.entries(statisticsEditions).filter(([flag]) => process.argv.includes("--" + flag));
const statsEdition = statisticsFlags[0];
const pure3Editions = {
  algebra: { baseline: "1.0.0", keep: 55, add: 35 },
  logarithms: { baseline: "1.0.0", keep: 55, add: 35 },
  trigonometry: { baseline: "1.0.1", keep: 55, add: 35 },
  differentiation: { baseline: "1.0.0", keep: 55, add: 35 },
  integration: { baseline: "1.0.0", keep: 55, add: 35 },
  "numerical-methods": { baseline: "1.0.2", keep: 55, add: 35 },
  "algebra-extensions": { baseline: "1.0.0", keep: 22, add: 35 },
  vectors: { baseline: "1.0.1", keep: 55, add: 35 },
  "differential-equations": { baseline: "1.0.2", keep: 55, add: 35 },
  "complex-numbers": { baseline: "1.0.1", keep: 55, add: 35 },
};
const pure3Flags = Object.entries(pure3Editions).filter(([flag]) => process.argv.includes("--p3-" + flag));
const pure3Edition = pure3Flags[0];
const furtherCalculus = process.argv.includes("--p3-further-calculus");
const igcseEditions = {
  "number-types": { baseline: "1.1.0", version: "1.2.0", keep: 154, add: 94 },
  "number-sets": { baseline: "1.0.0", version: "1.1.0", keep: 120, add: 89 },
  "number-powers": { baseline: "1.0.1", version: "1.1.0", keep: 120, add: 84 },
  "number-equivalent-forms": { baseline: "1.0.0", version: "1.1.0", keep: 120, add: 85 },
  "number-ordering": { baseline: "1.0.0", version: "1.1.0", keep: 90, add: 72 },
  "number-four-operations": { baseline: "1.0.2", version: "1.1.0", keep: 180, add: 103 },
  "number-indices": { baseline: "1.0.0", version: "1.1.0", keep: 120, add: 85 },
  "number-standard-form": { baseline: "1.0.0", version: "1.1.0", keep: 120, add: 90 },
  "number-estimation": { baseline: "1.0.0", version: "1.1.0", keep: 120, add: 90 },
  "number-limits-of-accuracy": { baseline: "1.0.1", version: "1.1.0", keep: 120, add: 89 },
  "number-ratio-proportion": { baseline: "1.0.1", version: "1.1.0", keep: 120, add: 84 },
  "number-rates": { baseline: "1.0.0", version: "1.1.0", keep: 150, add: 86 },
  "number-percentages": { baseline: "1.0.1", version: "1.1.0", keep: 150, add: 87 },
  "number-calculator": { baseline: "1.0.0", version: "1.1.0", keep: 120, add: 88 },
  "number-time": { baseline: "1.0.0", version: "1.1.0", keep: 120, add: 90 },
  "number-money": { baseline: "1.0.0", version: "1.1.0", keep: 120, add: 89 },
  "number-exponential-growth-decay": { baseline: "1.0.0", version: "1.1.0", keep: 120, add: 90 },
  "number-surds": { baseline: "1.0.0", version: "1.1.0", keep: 150, add: 88 },
  "algebra-introduction": { baseline: "1.0.0", version: "1.1.0", keep: 90, add: 90 },
  "algebraic-manipulation": { baseline: "1.0.0", version: "1.1.0", keep: 240, add: 90 },
  "algebraic-fractions": { baseline: "1.0.0", version: "1.1.0", keep: 120, add: 89 },
  "algebra-indices-ii": { baseline: "1.0.0", version: "1.1.0", keep: 150, add: 88 },
  "algebra-equations": { baseline: "1.0.0", version: "1.1.0", keep: 240, add: 88 },
  "algebra-inequalities": { baseline: "1.0.0", version: "1.1.0", keep: 180, add: 89 },
  "sequences": { baseline: "1.0.0", version: "1.1.0", keep: 180, add: 120 },
  "algebra-proportion": { baseline: "1.0.0", version: "1.1.0", keep: 180, add: 120 },
  "algebra-practical-graphs": { baseline: "1.0.0", version: "1.1.0", keep: 150, add: 120 },
  "algebra-graphs-functions": { baseline: "1.0.0", version: "1.1.0", keep: 210, add: 140 },
  "algebra-sketching-curves": { baseline: "1.0.0", version: "1.1.0", keep: 180, add: 120 },
  "differentiation": { baseline: "1.0.0", version: "1.1.0", keep: 150, add: 120 },
  "functions": { baseline: "1.0.0", version: "1.1.0", keep: 180, add: 120 },
  "coordinate-geometry": { baseline: "1.1.0", version: "1.2.0", keep: 300, add: 168 },
  "geometry": { baseline: "1.0.2", version: "1.1.0", keep: 450, add: 198 },
  "mensuration": { baseline: "1.2.0", version: "1.3.0", keep: 394, add: 284 },
  "trigonometry": { baseline: "1.0.1", version: "1.1.0", keep: 300, add: 249 },
  "transformations-vectors": { baseline: "1.0.0", version: "1.1.0", keep: 300, add: 244 },
  probability: { baseline: "1.0.0", version: "1.1.0", keep: 270, add: 195 },
  statistics: { baseline:"1.0.0", version:"1.1.0", keep:360, add:212 },
};
const igcseFlags = Object.entries(igcseEditions).filter(([flag]) => process.argv.includes("--igcse-" + flag));
const igcseEdition = igcseFlags[0];
const revisedLesson = igcseEdition?.[0] === "trigonometry" ? "igcse-0580-trigonometry-sine-rule" : undefined;
const mensurationDiagrams = process.argv.includes("--mensuration-diagrams");
assert(!mensurationDiagrams || igcseEdition?.[0] === "mensuration");
const revisedDiagrams: string[] = mensurationDiagrams
  ? JSON.parse(readFileSync("content/original/0580/mensuration-stage12g-diagrams.json","utf8"))
    .map((patch:{asset:{question_uid:string}})=>patch.asset.question_uid)
  : [];
assert(!mensurationDiagrams || new Set(revisedDiagrams).size===4);
assert([friction, connected, generalMotion, momentum, workEnergy, power, furtherCalculus].filter(Boolean).length
  + statisticsFlags.length + pure3Flags.length + igcseFlags.length <= 1);
const editions = mensurationDiagrams ? [{ key:"0580-mensuration",baseline:"1.3.0",keep:678,add:0 }]
  : igcseEdition ? [{ key: "0580-" + igcseEdition[0], ...igcseEdition[1] }] : furtherCalculus ? [
  { key: "9709-p3-differentiation", baseline: "1.1.0", keep: 90, add: 8 },
  { key: "9709-p3-integration", baseline: "1.1.0", keep: 90, add: 27 },
] : pure3Edition ? [{ key: "9709-p3-" + pure3Edition[0], ...pure3Edition[1] }]
  : statsEdition ? [{ key: "9709-s1-" + statsEdition[0], keep: 240, ...statsEdition[1] }] : power ? [
  { key: "9709-m1-energy-work-power", baseline: "1.1.0", keep: 139, add: 26 },
] : workEnergy ? [
  { key: "9709-m1-energy-work-power", baseline: "1.0.1", keep: 55, add: 84 },
] : momentum ? [
  { key: "9709-m1-momentum", baseline: "1.0.1", keep: 55, add: 94 },
] : generalMotion ? [
  { key: "9709-m1-kinematics", baseline: "1.1.0", keep: 121, add: 101 },
] : connected ? [
  { key: "9709-m1-forces-and-equilibrium", baseline: "1.2.0", keep: 172, add: 3 },
  { key: "9709-m1-newtons-laws", baseline: "1.2.0", keep: 136, add: 95 },
] : friction ? [
  { key: "9709-m1-forces-and-equilibrium", baseline: "1.1.0", keep: 111, add: 61 },
  { key: "9709-m1-newtons-laws", baseline: "1.1.0", keep: 97, add: 39 },
] : [
  { key: "9709-m1-forces-and-equilibrium", baseline: "1.0.2", keep: 55, add: 56 },
  { key: "9709-m1-newtons-laws", baseline: "1.0.1", keep: 55, add: 42 },
];
const version = mensurationDiagrams ? "1.3.1" : igcseEdition?.[1].version ?? (connected ? "1.3.0" : friction || generalMotion || power || furtherCalculus ? "1.2.0" : "1.1.0");
const evidencePath = mensurationDiagrams ? ".local/stage12g-mensuration-diagrams"
  : igcseEdition ? ".local/stage12g-" + igcseEdition[0] : furtherCalculus ? ".local/stage12d-further-calculus" : pure3Edition ? ".local/stage12d-" + pure3Edition[0]
  : statsEdition ? ".local/stage12c-" + statsEdition[0] : ".local/stage12b-" +
  (power ? "power" : workEnergy ? "work-energy" : momentum ? "momentum" : generalMotion ? "general-motion" :
    connected ? "connected" : friction ? "friction" : "forces");
const planFile = evidencePath + "-plans.json";
const hash = (value: unknown) => createHash("sha256").update(JSON.stringify(value)).digest("hex");

async function digest(query: string, args: unknown[] = []) {
  const [rows] = await sql.query<RowDataPacket[]>(query, args);
  return { count: rows.length, sha256: hash(rows.map(hash).sort()) };
}

async function snapshot(taskIds: string[], acceptedLessonVersions: string[] = []) {
  const fullTables = ["Lesson", "LessonVersion", "LessonText", "LearningProgress", "IndependentCheck", "StudyCheckEvidence",
    "Attempt", "Answer", "AnswerFile", "Review", "PracticeStudy", "TaskBookmark", "Work", "WorkVersion", "WorkItem",
    "ArchiveChapterLink", "ArchiveLessonLink", "ArchiveTaskPlacement"];
  const results: Record<string, Awaited<ReturnType<typeof digest>>> = Object.fromEntries(
    await Promise.all(fullTables.map(async table => {
      const lessonVersionColumn = table==="LessonVersion" ? "id" : table==="LessonText" ? "versionId" : undefined;
      const where = lessonVersionColumn && acceptedLessonVersions.length ? " WHERE " + lessonVersionColumn + " IN (?)" : "";
      return [table,await digest("SELECT * FROM `" + table + "`" + where,where ? [acceptedLessonVersions] : [])];
    })));
  for (const [name, query] of [
    ["Task", "SELECT * FROM Task WHERE id IN (?)"],
    ["TaskVersion", "SELECT * FROM TaskVersion WHERE taskId IN (?)"],
    ["TaskText", "SELECT t.* FROM TaskText t JOIN TaskVersion v ON v.id=t.versionId WHERE v.taskId IN (?)"],
    ["TaskPart", "SELECT t.* FROM TaskPart t JOIN TaskVersion v ON v.id=t.versionId WHERE v.taskId IN (?)"],
    ["PartText", "SELECT t.* FROM PartText t JOIN TaskPart p ON p.id=t.partId JOIN TaskVersion v ON v.id=p.versionId WHERE v.taskId IN (?)"],
    ["AcceptedAnswer", "SELECT t.* FROM AcceptedAnswer t JOIN TaskPart p ON p.id=t.partId JOIN TaskVersion v ON v.id=p.versionId WHERE v.taskId IN (?)"],
    ["TaskOption", "SELECT t.* FROM TaskOption t JOIN TaskPart p ON p.id=t.partId JOIN TaskVersion v ON v.id=p.versionId WHERE v.taskId IN (?)"],
    ["TaskAsset", "SELECT t.* FROM TaskAsset t JOIN TaskVersion v ON v.id=t.versionId WHERE v.taskId IN (?)"],
    ["LessonTask", "SELECT * FROM LessonTask WHERE taskId IN (?)"],
    ["ImportRecord", "SELECT * FROM ImportRecord WHERE taskId IN (?)"],
  ]) results[name] = await digest(query, [taskIds]);
  results.ArchivedTasks = await digest("SELECT * FROM Task WHERE examArchivedAt IS NOT NULL");
  results.OtherPackages = await digest("SELECT * FROM ContentPackage WHERE `key` NOT IN (?)", [editions.map(e => e.key)]);
  results.PreviousReleases = await digest("SELECT * FROM ContentRelease WHERE `key` IN (?)",
    [editions.map(e => `pkg:${e.key}:${e.baseline}`)]);
  return results;
}

try {
  const [[target]] = await sql.query<RowDataPacket[]>("SELECT DATABASE() AS db, @@bind_address AS bindAddress, @@port AS port");
  assert(target.db === cfg.MATHS4U_DATABASE_NAME && target.bindAddress === "127.0.0.1" && Number(target.port) === 33317);
  const admin = await db().user.findUniqueOrThrow({ where: { username: qa.admin.username }, select: userSelect });
  const plans = await Promise.all(editions.map(async ({ key, baseline, keep, add }) => {
    const plan = await planContentPackage(admin, key, version);
    assert.deepEqual([plan.installed?.version, plan.state, plan.create, plan.update, plan.skip, plan.retire,
      plan.retiredProgress, plan.lessonChanges], [baseline, "DRY_RUN", add, revisedDiagrams.length, keep-revisedDiagrams.length, 0, 0, revisedLesson ? 1 : 0], key);
    return plan;
  }));
  if (!process.argv.includes("--apply")) {
    writeFileSync(planFile, JSON.stringify(plans, null, 2));
    console.log(JSON.stringify(plans, (key, value) => key === "token" ? undefined : value));
  } else {
    assert.deepEqual(plans, JSON.parse(readFileSync(planFile, "utf8")));
    const [old] = await sql.query<RowDataPacket[]>("SELECT taskId,legacyId FROM ImportRecord WHERE sourceProject IN (?)",
      [editions.map(e => "arena-package-" + e.key)]);
    assert.equal(old.length, editions.reduce((sum, edition) => sum + edition.keep, 0));
    const ids = old.filter(row=>!revisedDiagrams.includes(String(row.legacyId))).map(row=>String(row.taskId));
    const revisedIds = old.filter(row=>revisedDiagrams.includes(String(row.legacyId))).map(row=>String(row.taskId));
    assert.equal(revisedIds.length,revisedDiagrams.length);
    const [versions] = revisedIds.length ? await sql.query<RowDataPacket[]>(
      "SELECT id FROM TaskVersion WHERE taskId IN (?)",[revisedIds]) : [[]];
    const originalVersionIds = versions.map(row=>String(row.id));
    const diagramHistory = async ()=>originalVersionIds.length ? Promise.all([
      digest("SELECT * FROM TaskVersion WHERE id IN (?)",[originalVersionIds]),
      digest("SELECT * FROM TaskText WHERE versionId IN (?)",[originalVersionIds]),
      digest("SELECT * FROM TaskAsset WHERE versionId IN (?)",[originalVersionIds]),
      digest("SELECT * FROM TaskPart WHERE versionId IN (?)",[originalVersionIds]),
      digest("SELECT legacyId,taskId FROM ImportRecord WHERE taskId IN (?)",[revisedIds]),
    ]) : [];
    const historyBefore = await diagramHistory();
    const [lessonVersions] = revisedLesson ? await sql.query<RowDataPacket[]>("SELECT id FROM LessonVersion") : [[]];
    const lessonVersionIds = lessonVersions.map(row=>String(row.id));
    const before = await snapshot(ids,lessonVersionIds);
    assert.equal(before.PreviousReleases.count, editions.length);
    writeFileSync(evidencePath + "-db-before.json", JSON.stringify(before, null, 2));
    for (const { key, token } of plans) {
      const result = await applyContentPackage(admin, key, { token }, version);
      assert.equal(result.state, "APPLIED", key);
      const installed = await db().contentPackage.findUniqueOrThrow({ where: { key } });
      assert.deepEqual([installed.state, installed.version], ["PUBLISHED", version], key);
    }
    const after = await snapshot(ids,lessonVersionIds);
    if (revisedLesson) {
      const [addedLessons] = await sql.query<RowDataPacket[]>("SELECT lessonId FROM LessonVersion WHERE id NOT IN (?)",[lessonVersionIds]);
      assert.deepEqual(addedLessons.map(row=>row.lessonId),[revisedLesson]);
    }
    writeFileSync(evidencePath + "-db-after.json", JSON.stringify(after, null, 2));
    assert.deepEqual(after, before);
    assert.deepEqual(await diagramHistory(),historyBefore);
    for (const { key, keep, add } of editions) {
      const repeat = await planContentPackage(admin, key, version);
      assert.deepEqual([repeat.state, repeat.create, repeat.update, repeat.skip, repeat.retire], ["ALREADY_APPLIED", 0, 0, keep + add, 0]);
    }
    console.log(JSON.stringify({ published: editions.map(e => e.key), added: editions.reduce((sum, edition) => sum + edition.add, 0), retained: old.length,
      ...(revisedIds.length && {revised:revisedIds.length,immutableDiagramSnapshots:historyBefore.length}),
      checks: Object.keys(before).length, checkedRows: Object.values(before).reduce((sum, entry) => sum + entry.count, 0) }));
  }
} finally {
  await sql.end();
  await db().$disconnect();
}
