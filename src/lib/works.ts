import { restrictedMaterial, restrictedWhere, approvedWhere } from "./content-access";
import { checkExact } from "./exact-answer";
import { gradeTransformationDrawing } from "./transformation-drawing";
import { gradeProbabilityDiagram } from "./igcse-probability-answer";
import { gradeStatisticsChart } from "./igcse-statistics-chart";
import { igcseNumberInput } from "./igcse-number-input";
import { gradeRequiredAnswer } from "./answer-requirement";
import { requireVisibleTasks, requireVisibleWork } from "./cambridge-access";
import { z } from "zod";
import { db } from "./prisma";
import { AppError, ensure } from "./errors";
import { type Actor, isAdmin, isTeacher, teacher, transaction, lockUser } from "./security";
import { publicVersion, versionInclude, localized, renderContent, availableHelp } from "./content";
import { hasFeature } from "./subscriptions";
import type { Prisma } from "../generated/prisma/client";
import { mayReviewPractice } from "./practice-access";
import { isPure1ShortUid, pure1PracticeNumber } from "./pure1-practice-number";
import { displayTeacherNote } from "./public-presentation";
import { requestView, userViewTeacher, lensAttemptScope } from "./request-view";
import { hiddenMaterial, unavailableVersion, unavailableMessage } from "./content-access";
import { canUseTeacherLibrary } from "./teacher-account";

const contextInclude = { classroom: true, round: { include: { olympiad: true } } } satisfies Prisma.WorkInclude;
type Context = Prisma.WorkGetPayload<{ include: typeof contextInclude }>;
export const workSchema = z.object({
  title: z.string().trim().min(2).max(191), classId: z.string().optional(), kind: z.enum(["HOMEWORK", "TEST", "PRACTICE", "OLYMPIAD"]).default("HOMEWORK"),
  taskIds: z.array(z.string()).min(1).max(50).refine(v => new Set(v).size === v.length),
  opensAt: z.coerce.date(), dueAt: z.coerce.date(), timeLimitSeconds: z.number().int().min(30).max(86400).nullable().default(null),
  attemptsAllowed: z.number().int().min(1).max(10).default(1), resultPolicy: z.enum(["AFTER_SUBMIT", "AFTER_DEADLINE", "MANUAL"]).default("MANUAL"),
  revealSolutions: z.boolean().default(false), allowFiles: z.boolean().default(true),
}).refine(d => d.dueAt > d.opensAt, "Deadline must follow opening");
export type WorkInput = z.infer<typeof workSchema>;
export async function ownClass(actor: Actor, id: string, tx: Prisma.TransactionClient = db()) {
  teacher(actor);
  const classroom = await tx.classroom.findUnique({ where: { id } });
  ensure(classroom && (classroom.teacherId === actor.id || isAdmin(actor)), 404, "NOT_FOUND");
  return classroom;
}
export async function ownWork(actor: Actor, id: string, tx: Prisma.TransactionClient = db()) {
  teacher(actor);
  const work = await tx.work.findUnique({ where: { id }, include: contextInclude });
  ensure(work && (work.ownerId === actor.id || isAdmin(actor)), 404, "NOT_FOUND");
  return work;
}
export async function workAccess(actor: Actor, work: Context, tx: Prisma.TransactionClient = db()) {
  const viewer = userViewTeacher();
  if (viewer && work.kind !== "PRACTICE") ensure(work.ownerId === viewer.id, 404, "NOT_FOUND");
  if (work.kind === "PRACTICE") { ensure(work.ownerId === actor.id || isAdmin(actor), 404, "NOT_FOUND"); return; }
  if (work.classId) {
    const membership = await tx.classMembership.findUnique({ where: { classId_userId: { classId: work.classId, userId: actor.id } } });
    ensure(membership && !membership.removedAt && !work.classroom?.archivedAt, 404, "NOT_FOUND");
  } else if (work.round) {
    const registration = await tx.olympiadRegistration.findUnique({ where: { olympiadId_userId: { olympiadId: work.round.olympiadId, userId: actor.id } } });
    ensure(registration && !registration.withdrawnAt && registration.groupId === work.round.groupId && !work.round.olympiad.archivedAt, 404, "NOT_FOUND");
  } else throw new AppError(404, "NOT_FOUND");
}
export async function createWork(tx: Prisma.TransactionClient, actor: Actor, data: WorkInput) {
  if (data.classId) {
    const classroom = await ownClass(actor, data.classId, tx);
    ensure(!classroom.archivedAt, 400, "CLASS_ARCHIVED");
  }
  await requireVisibleTasks(actor, data.taskIds, tx);
  const tasks = await tx.task.findMany({ where: { id: { in: data.taskIds }, archivedAt: null, examArchivedAt: null, ...approvedWhere }, include: {
    versions: { orderBy: { number: "desc" }, take: 1, include: versionInclude },
  } });
  ensure(tasks.length === data.taskIds.length, 400, "TASK_UNAVAILABLE");
  for (const task of tasks) {
    ensure(task.visibility === "PUBLIC" || task.ownerId === actor.id || isAdmin(actor), 403, "TASK_UNAVAILABLE");
    if (task.featureKey && (data.kind === "PRACTICE" || (!canUseTeacherLibrary(actor) && task.ownerId !== actor.id)))
      ensure(await hasFeature(actor, task.featureKey), 403, "SUBSCRIPTION_REQUIRED");
    if (data.kind === "OLYMPIAD") ensure(!await tx.lessonTask.count({ where: { taskId: task.id, lessonId: "pilot_f2da4f4d6de9a3f01df74fffaacdbcf3792b3e29" } }), 409, "PROVISIONAL_OLYMPIAD_SCORE");
  }
  const work = await tx.work.create({ data: { title: data.title, ownerId: actor.id, kind: data.kind, classId: data.classId,
    versions: { create: { opensAt: data.opensAt, dueAt: data.dueAt, timeLimitSeconds: data.timeLimitSeconds, attemptsAllowed: data.attemptsAllowed,
      resultPolicy: data.resultPolicy, revealSolutions: data.revealSolutions, allowFiles: data.allowFiles,
      items: { create: data.taskIds.map((id, position) => {
        const v = tasks.find(t => t.id === id)!.versions[0];
        return { taskVersionId: v.id, position, maxPoints: v.parts.reduce((s, p) => s + p.maxPoints, 0) };
      }) } } },
  }, include: { versions: true } });
  if (data.kind === "PRACTICE") for (const featureKey of new Set(tasks.map(t => t.featureKey).filter((k): k is string => !!k))) {
    await tx.usageEvent.create({ data: { userId: actor.id, featureKey, units: 1, requestKey: "practice:" + work.id + ":" + featureKey } });
  }
  return work;
}
export async function publishWork(actor: Actor, input: unknown) {
  teacher(actor);
  const data = workSchema.parse(input);
  ensure(["HOMEWORK", "TEST"].includes(data.kind) && data.classId, 400, "CLASS_REQUIRED");
  return transaction(tx => createWork(tx, actor, data));
}
export async function practice(actor: Actor, taskId: string) {
  ensure(await db().task.count({where:{id:taskId,examArchivedAt:null,archivedAt:null,...approvedWhere}}),404,"NOT_FOUND");
  return transaction(async tx => {
    await lockUser(tx, actor.id);
    const previous = await tx.work.findFirst({ where: { ownerId: actor.id, kind: "PRACTICE",
      versions: { some: { items: { some: { taskVersion: { taskId } } }, attempts: { some: { status: "IN_PROGRESS", expiresAt: { gt: new Date() } } } } } } });
    if (previous) return previous;
    return createWork(tx, actor, workSchema.parse({ title: "Практика / Practice", kind: "PRACTICE", taskIds: [taskId], opensAt: new Date(),
      dueAt: new Date(Date.now() + 86400000), resultPolicy: "AFTER_SUBMIT", revealSolutions: true }));
  });
}
export const attemptInclude = {
  study: { include: { lesson: { include: { topic: { include: { course: { select: { slug: true } } } } } } } },
  workVersion: { include: { work: { include: contextInclude }, items: { orderBy: { position: "asc" }, include: { taskVersion: { include: { ...versionInclude, task: { include: { versions: { select: { examBoard: true, source: { select: { name: true } } } } } } } } } } } },
  answers: { include: { review: true, files: { include: { file: { select: { id: true, originalName: true, size: true, mimeType: true, width: true, height: true, previewError: true, derivatives: { select: { kind: true } } } } } } } },
} satisfies Prisma.AttemptInclude;
export type FullAttempt = Prisma.AttemptGetPayload<{ include: typeof attemptInclude }>;
export function independentPractice(a: FullAttempt) { return a.workVersion.work.kind === "PRACTICE" && a.workVersion.work.ownerId === a.userId && !a.workVersion.work.classId && !a.workVersion.work.round; }
export async function lockAttempt(tx: Prisma.TransactionClient, id: string) {
  await tx.$queryRawUnsafe("SELECT id FROM Attempt WHERE id = ? FOR UPDATE", id);
  return tx.attempt.findUnique({ where: { id }, include: attemptInclude });
}
export const responseSchema = z.object({ value: z.string().max(30000).default(""), optionId: z.string().max(100).optional() }).strict();
const saveSchema = z.object({ revision: z.number().int().min(0), answers: z.array(z.object({ partId: z.string(), response: responseSchema })).max(1500) }).strict();
type ScorablePart = Pick<FullAttempt["workVersion"]["items"][number]["taskVersion"]["parts"][number],
  "kind" | "maxPoints" | "numericAnswer" | "tolerance" | "caseSensitive"> & {
    acceptedAnswers: { value:string }[];
    options: { id:string; correct:boolean }[];
  };
export function automaticPoints(part: ScorablePart, response: z.infer<typeof responseSchema>, sourceUid?: string | null) {
  if (part.kind === "MANUAL") return null;
  if (part.kind === "CHOICE") return part.options.some(o => o.id === response.optionId && o.correct) ? part.maxPoints : 0;
  const value = response.value.trim();
  if (!value) return 0;
  // The checker descriptor lives in the assigned immutable TaskPart, not the
  // current JSON package, so a later package cannot regrade an old assignment.
  if(part.kind==="SHORT"&&part.acceptedAnswers.length===1&&part.acceptedAnswers[0].value.startsWith('{"checker":"arena-exact-v1"')){
    try {
      const { field } = JSON.parse(part.acceptedAnswers[0].value);
      if (field.answer_requirement) {
        return gradeRequiredAnswer(field.answer_requirement, field.expected, value).status === "correct" ? part.maxPoints : 0;
      }
      if (field.igcse_format?.kind==="statistics-chart") {
        return gradeStatisticsChart(field.igcse_format.chart,field.expected,value).automaticPoints;
      }
      if (field.igcse_format?.kind==="probability-diagram") {
        const grade=gradeProbabilityDiagram(field.igcse_format.diagram,field.expected,value);
        return Math.min(part.maxPoints,grade.automaticPoints);
      }
      if (field.igcse_format?.kind==="transformation-drawing") {
        const mark=gradeTransformationDrawing(field.igcse_format.grid,field.expected,value);
        return Number(!!mark?.correct)+Number(part.maxPoints===2 && mark?.verticesCorrect===true);
      }
      const answer = sourceUid?.startsWith("lower-0862-") ? igcseNumberInput(field, value) : value;
      return checkExact(field, answer) ? part.maxPoints : 0;
    } catch { return 0; }
  }
  if (part.kind === "NUMERIC") {
    if (isPure1ShortUid(sourceUid)) {
      const actual=pure1PracticeNumber(value);
      return actual!==null && part.numericAnswer!==null && Math.abs(actual-part.numericAnswer)<=part.tolerance ? part.maxPoints : 0;
    }
    // Decimal notation only, with optional scientific exponent; no eval or blank-to-zero.
    if (!/^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:[eE][+-]?\d+)?$/.test(value)) return 0;
    const actual = Number(value.replace(",", "."));
    return Number.isFinite(actual) && part.numericAnswer !== null && Math.abs(actual - part.numericAnswer) <= part.tolerance ? part.maxPoints : 0;
  }
  const normalize = (s: string) => part.caseSensitive ? s.trim() : s.trim().toLowerCase();
  return part.acceptedAnswers.some(a => normalize(a.value) === normalize(value)) ? part.maxPoints : 0;
}
export async function finalize(tx: Prisma.TransactionClient, attempt: FullAttempt, timedOut: boolean) {
  if (attempt.status !== "IN_PROGRESS") return;
  if (attempt.workVersion.items.some(i => restrictedMaterial(i.taskVersion.task))) return;
  if (attempt.study?.selfDirected) return; // No fabricated submissions or grades for paper self-study.
  let manual = false;
  for (const item of attempt.workVersion.items) for (const part of item.taskVersion.parts) {
    const answer = attempt.answers.find(a => a.partId === part.id);
    const response = responseSchema.parse(answer?.response ?? { value: "" });
    const autoPoints = automaticPoints(part, response, item.taskVersion.sourceUid);
    if (autoPoints === null) manual = true;
    await tx.answer.upsert({ where: { attemptId_partId: { attemptId: attempt.id, partId: part.id } },
      create: { attemptId: attempt.id, partId: part.id, response, autoPoints }, update: { autoPoints } });
  }
  await tx.attempt.update({ where: { id: attempt.id }, data: { status: manual ? "SUBMITTED" : "GRADED",
    submittedAt: timedOut ? attempt.expiresAt : new Date(), timedOut, gradedAt: manual ? null : new Date(), revision: { increment: 1 } } });
}
export async function startAttempt(actor: Actor, workId: string, newAttempt = false) {
  return transaction(async tx => {
    await lockUser(tx, actor.id);
    await requireVisibleWork(actor,workId,tx);
    const work = await tx.work.findUnique({ where: { id: workId }, include: { ...contextInclude, versions: { take: 1, orderBy: { number: "desc" } } } });
    ensure(work, 404, "NOT_FOUND");
    await workAccess(actor, work, tx);
    ensure(!await tx.workItem.count({where:{workVersion:{workId},taskVersion:{task:restrictedWhere}}}), 410, "MATERIAL_UNAVAILABLE");
    const v = work.versions[0], now = new Date();
    const last = await tx.attempt.findFirst({ where: { workVersionId: v.id, userId: actor.id }, orderBy: { number: "desc" } });
    if (last) {
      const locked = (await lockAttempt(tx, last.id))!;
      if (locked.status === "IN_PROGRESS" && locked.expiresAt <= now) await finalize(tx, locked, true);
      if ((locked.status === "IN_PROGRESS" && locked.expiresAt > now) || !newAttempt) return { id: last.id };
    }
    ensure(!work.archivedAt && v.opensAt <= now, 403, "WORK_NOT_OPEN");
    ensure(v.dueAt > now, 409, "WORK_CLOSED");
    ensure((last?.number ?? 0) < v.attemptsAllowed, 409, "ATTEMPT_LIMIT");
    const expiresAt = new Date(Math.min(v.dueAt.getTime(), now.getTime() + (v.timeLimitSeconds ?? 10 * 365 * 86400) * 1000));
    const attempt = await tx.attempt.create({ data: { userId: actor.id, workVersionId: v.id, number: (last?.number ?? 0) + 1, startedAt: now, expiresAt } });
    return { id: attempt.id };
  });
}
export async function mutateAttempt(actor: Actor, id: string, input: unknown, submit = false) {
  const data = saveSchema.parse(input);
  const outcome = await transaction(async tx => {
    const a = await lockAttempt(tx, id);
    if(a) await requireVisibleWork(actor,a.workVersion.workId,tx);
    ensure(a && a.userId === actor.id, 404, "NOT_FOUND");
    ensure(!independentPractice(a) || (!a.study?.selfDirected && !a.workVersion.items.some(i => i.taskVersion.parts.some(p => p.kind === "MANUAL"))), 403, "ASSIGNMENT_REQUIRED");
    // Repeated submissions cannot change a finished attempt, even with stale revisions.
    if (a.status !== "IN_PROGRESS") { ensure(submit, 409, "ATTEMPT_FINISHED"); return { id }; }
    ensure(!a.workVersion.items.some(i => restrictedMaterial(i.taskVersion.task)), 410, "MATERIAL_UNAVAILABLE");
    await workAccess(actor, a.workVersion.work, tx);
    if (a.expiresAt <= new Date()) { await finalize(tx, a, true); return { id, expired: true }; }
    ensure(!a.workVersion.work.archivedAt, 409, "WORK_CLOSED");
    ensure(a.revision === data.revision, 409, "STALE_REVISION");
    const parts = new Map(a.workVersion.items.flatMap(i => i.taskVersion.parts).map(p => [p.id, p]));
    ensure(new Set(data.answers.map(x => x.partId)).size === data.answers.length, 400, "DUPLICATE_ANSWER");
    for (const row of data.answers) {
      const part = parts.get(row.partId);
      ensure(part, 400, "INVALID_PART");
      if (row.response.optionId) ensure(part.options.some(o => o.id === row.response.optionId), 400, "INVALID_OPTION");
      await tx.answer.upsert({ where: { attemptId_partId: { attemptId: id, partId: row.partId } }, create: { attemptId: id, ...row, savedAt: new Date() },
        update: { response: row.response, savedAt: new Date() } });
    }
    if (submit) await finalize(tx, (await tx.attempt.findUnique({ where: { id }, include: attemptInclude }))!, false);
    else await tx.attempt.update({ where: { id }, data: { revision: { increment: 1 } } });
    return { id };
  });
  // Outside the transaction: expiry finalization must remain committed.
  if (outcome.expired) throw new AppError(409, "TIME_EXPIRED");
  return outcome;
}
export function maySeeResult(a: { status: string; workVersion: { dueAt: Date; resultPolicy: string; work: { kind: string; resultsPublishedAt: Date | null } } }, now = new Date()) {
  if (a.status === "IN_PROGRESS") return false;
  const v = a.workVersion;
  if (v.work.kind === "OLYMPIAD") return !!v.work.resultsPublishedAt && now >= v.dueAt;
  return v.resultPolicy === "AFTER_SUBMIT" || (v.resultPolicy === "AFTER_DEADLINE" && now >= v.dueAt) || (v.resultPolicy === "MANUAL" && !!v.work.resultsPublishedAt);
}
export function maySeeSolutions(a: FullAttempt, now = new Date()) {
  if (a.study) return false; // Independent practice uses explicit, per-material reveals.
  return maySeeResult(a, now) && a.workVersion.revealSolutions && (a.number >= a.workVersion.attemptsAllowed || now >= a.workVersion.dueAt);
}
export function studyHelp(a: FullAttempt) { return { hint: !!a.study?.hintAt, answer: !!a.study?.answerAt, solution: !!a.study?.solutionAt, markScheme: !!a.study?.markSchemeAt }; }
export function maySeeMaterialFile(a: FullAttempt, role: string) {
  if (role === "STATEMENT") return true;
  if (role === "TEACHER") return false;
  if (!a.study) return maySeeSolutions(a);
  const flags = studyHelp(a);
  return (role === "ANSWER" && flags.answer) || (role === "HINT" && flags.hint) || (role === "SOLUTION" && flags.solution) || (role === "MARK_SCHEME" && flags.markScheme);
}
export async function getAttempt(actor: Actor, id: string, lang = "ru") {
  const { a, practiceReview } = await transaction(async tx => {
    let row = await lockAttempt(tx, id);
    const practiceReview = !!row && await mayReviewPractice(actor, id, tx);
    ensure(row && (row.userId === actor.id || isAdmin(actor) || (isTeacher(actor) && row.workVersion.work.ownerId === actor.id) || practiceReview), 404, "NOT_FOUND");
    if (userViewTeacher()) ensure(await tx.attempt.count({ where: { id, AND: [lensAttemptScope()] } }), 404, "NOT_FOUND");
    if (row.status === "IN_PROGRESS" && row.expiresAt > new Date() && row.userId === actor.id) await workAccess(actor, row.workVersion.work, tx);
    if (!requestView()?.lens && !row.workVersion.items.some(i => restrictedMaterial(i.taskVersion.task)) && row.status === "IN_PROGRESS" && row.expiresAt <= new Date()) { await finalize(tx, row, true); row = (await tx.attempt.findUnique({ where: { id }, include: attemptInclude }))!; }
    return { a: row, practiceReview };
  });
  const containsUnavailable = a.workVersion.items.some(i => hiddenMaterial(actor, i.taskVersion.task));
  const manager = isAdmin(actor) || (isTeacher(actor) && a.workVersion.work.ownerId === actor.id && a.userId !== actor.id);
  const reviewer = manager || practiceReview;
  const reviewStudent = reviewer ? await db().user.findUniqueOrThrow({ where: { id: a.userId }, select: { displayName: true, username: true } }) : null;
  const resultVisible = reviewer || maySeeResult(a), solutions = reviewer || maySeeSolutions(a);
  const revealed = a.study && !reviewer ? studyHelp(a) : undefined;
  const sourcesHidden = !manager && a.status === "IN_PROGRESS" && ["HOMEWORK", "TEST"].includes(a.workVersion.work.kind);
  const maxPoints = a.workVersion.items.reduce((s, i) => s + i.maxPoints, 0);
  const score = a.answers.reduce((s, r) => s + (r.review?.points ?? r.autoPoints ?? 0), 0);
  return { containsUnavailable, id: a.id, userId: a.userId, workId: a.workVersion.workId, title: containsUnavailable ? unavailableMessage(lang) : a.study ? localized(a.workVersion.items[0].taskVersion.texts, lang).title : a.workVersion.work.title, number: a.number, status: a.status,
    startedAt: a.startedAt, expiresAt: a.expiresAt, submittedAt: a.submittedAt, timedOut: a.timedOut, revision: a.revision,
    serverTime: new Date(), allowFiles: a.workVersion.allowFiles && !independentPractice(a), independent: independentPractice(a), resultVisible, solutionsVisible: solutions, manager, practiceReview, reviewStudent, sourcesHidden, kind: a.workVersion.work.kind,
    study: a.study ? { taskId: a.study.taskId, lessonId: a.study.lessonId, courseSlug: a.study.lesson?.topic.course.slug, help: studyHelp(a), selfCheckedAt: a.study.selfCheckedAt, needsRepeat: a.study.needsRepeat,
      selfDirected: a.study.selfDirected, selfSolved: a.study.selfSolved, selfPoints: a.study.selfPoints, maximum: maxPoints } : null,
    ...(resultVisible && !a.study?.selfDirected ? { score, maxPoints, pendingReview: a.answers.some(r => r.autoPoints === null && r.review?.points == null) } : {}),
    questions: a.workVersion.items.map((i, index) => ({ ...(hiddenMaterial(actor,i.taskVersion.task) ? unavailableVersion(i.taskVersion,lang) : publicVersion(i.taskVersion, lang, solutions || !!revealed, revealed,
      sourcesHidden ? (lang === "en" ? "Problem " : "Задача ") + (index + 1) : undefined, isAdmin(actor))),
      ...(a.study && !hiddenMaterial(actor,i.taskVersion.task) ? { availableHelp: availableHelp(i.taskVersion, lang) } : {}),
      ...(reviewer && !hiddenMaterial(actor,i.taskVersion.task) ? { teacherNote: renderContent(displayTeacherNote(localized(i.taskVersion.texts, lang).teacherNote, isAdmin(actor))) } : {}) })),
    answers: a.answers.map(r => ({ id: r.id, partId: r.partId, response: r.response, savedAt: r.savedAt, savedChoiceLabel: (()=>{const p=a.workVersion.items.flatMap(i=>i.taskVersion.parts).find(p=>p.id===r.partId);const id=(r.response as {optionId?:string}).optionId;const index=p?.options.findIndex(o=>o.id===id)??-1;return index<0?null:"Option "+(index<26?String.fromCharCode(65+index):index+1);})(), files: r.files.map(f => f.file),
      ...(resultVisible ? { points: r.review?.points ?? r.autoPoints, comment: r.review?.comment ?? "", ...(reviewer ? { autoPoints: r.autoPoints, reviewRevision: r.review?.revision ?? 0 } : {}) } : {}) })),
  };
}
export async function gradeAttempt(actor: Actor, id: string, input: unknown) {
  teacher(actor);
  const data = z.object({ reviews: z.array(z.object({ partId: z.string(), points: z.number().finite().min(0).nullable(), comment: z.string().max(10000).default(""), revision: z.number().int().nonnegative().optional() })).min(1).max(1500) }).parse(input);
  ensure(new Set(data.reviews.map(r => r.partId)).size === data.reviews.length, 400, "DUPLICATE_REVIEW");
  return transaction(async tx => {
    const a = await lockAttempt(tx, id);
    if(a) await requireVisibleWork(actor,a.workVersion.workId,tx);
    ensure(a && (isAdmin(actor) || (a.workVersion.work.ownerId === actor.id && a.userId !== actor.id) || await mayReviewPractice(actor, id, tx)), 404, "NOT_FOUND");
    ensure(!a.workVersion.items.some(i => restrictedMaterial(i.taskVersion.task)), 410, "MATERIAL_UNAVAILABLE");
    ensure(!a.study?.selfDirected, 403, "SELF_STUDY_NOT_GRADED");
    if (a.status === "IN_PROGRESS" && a.expiresAt <= new Date()) await finalize(tx, a, true);
    else ensure(a.status !== "IN_PROGRESS", 409, "NOT_SUBMITTED");
    const current = (await tx.attempt.findUnique({ where: { id }, include: attemptInclude }))!;
    const parts = current.workVersion.items.flatMap(i => i.taskVersion.parts);
    for (const review of data.reviews) {
      const part = parts.find(p => p.id === review.partId);
      const answer = current.answers.find(r => r.partId === review.partId);
      ensure(part && answer && (review.points === null || review.points <= part.maxPoints), 400, "INVALID_POINTS");
      ensure(review.revision === undefined || review.revision === (answer.review?.revision ?? 0), 409, "STALE_REVIEW");
      await tx.review.upsert({ where: { answerId: answer.id }, create: { answerId: answer.id, reviewerId: actor.id, points: review.points, comment: review.comment, revision: 1 },
        update: { reviewerId: actor.id, points: review.points, comment: review.comment, reviewedAt: new Date(), revision: { increment: 1 } } });
    }
    const pending = await tx.answer.count({ where: { attemptId: id, autoPoints: null, OR: [{ review: null }, { review: { points: null } }] } });
    await tx.attempt.update({ where: { id }, data: { status: pending ? "SUBMITTED" : "GRADED", gradedAt: pending ? null : new Date() } });
    await tx.auditEvent.create({ data: { actorId: actor.id, action: "ATTEMPT_REVIEWED", targetId: id } });
    return { id, pending };
  });
}
export async function publishResults(actor: Actor, id: string) {
  const work = await ownWork(actor, id);
  ensure(!await db().workItem.count({where:{workVersion:{workId:id},taskVersion:{task:restrictedWhere}}}),410,"MATERIAL_UNAVAILABLE");
  const version = await db().workVersion.findFirstOrThrow({ where: { workId: id } });
  ensure(work.kind !== "OLYMPIAD" || version.dueAt <= new Date(), 409, "ROUND_NOT_FINISHED");
  const expired = await db().attempt.findMany({ where: { workVersionId: version.id, status: "IN_PROGRESS", expiresAt: { lte: new Date() } }, select: { id: true } });
  for (const attempt of expired) await transaction(async tx => {
    const row = await lockAttempt(tx, attempt.id);
    if (row?.status === "IN_PROGRESS" && row.expiresAt <= new Date()) await finalize(tx, row, true);
  });
  return db().work.update({ where: { id }, data: { resultsPublishedAt: new Date() } });
}
export async function workSummary(actor: Actor, id: string) {
  const work = await db().work.findUnique({ where: { id }, include: { ...contextInclude, versions: { orderBy: { number: "desc" }, take: 1, include: {
    attempts: { where: { userId: actor.id, AND: [lensAttemptScope()] }, select: { id: true, number: true, status: true }, orderBy: { number: "desc" } },
    _count: { select: { items: true } },
  } } } });
  ensure(work, 404, "NOT_FOUND");
  const viewer = userViewTeacher();
  if (viewer) ensure(work.ownerId === viewer.id || work.kind === "PRACTICE" && await db().attempt.count({ where: { userId: actor.id, workVersion: { workId: id }, AND: [lensAttemptScope()] } }), 404, "NOT_FOUND");
  const manager = isAdmin(actor) || (isTeacher(actor) && work.ownerId === actor.id);
  if (!manager && !work.versions[0].attempts.length) await workAccess(actor, work);
  const containsArchived=!!await db().workItem.count({where:{workVersion:{workId:id},taskVersion:{task:restrictedWhere}}});
  return { containsArchived, id, title: work.title, kind: work.kind, classTitle: work.classroom?.title, version: work.versions[0], manager, archived: !!work.archivedAt, resultsPublished: !!work.resultsPublishedAt };
}
export async function listWorks(actor: Actor, manage = false) {
  if (manage) teacher(actor);
  const rows = await db().work.findMany({ where: manage ? { ownerId: isAdmin(actor) ? undefined : actor.id, kind: { not: "PRACTICE" } } : { ...(userViewTeacher() ? { AND: [{ OR: [{ ownerId: userViewTeacher()!.id, kind: { not: "PRACTICE" } }, { kind: "PRACTICE", versions: { some: { attempts: { some: { userId: actor.id, AND: [lensAttemptScope()] } } } } }] }] } : {}), OR: [
    { classId: { not: null }, archivedAt: null, classroom: { archivedAt: null, members: { some: { userId: actor.id, removedAt: null } } } },
    { versions: { some: { attempts: { some: { userId: actor.id } } } } },
    { round: { olympiad: { registrations: { some: { userId: actor.id, withdrawnAt: null } } } }, archivedAt: null },
  ] }, take: 100, orderBy: { createdAt: "desc" }, include: { classroom: true, versions: { take: 1, orderBy: { number: "desc" }, include: { attempts: {
    where: manage ? undefined : { userId: actor.id, AND: [lensAttemptScope()] }, select: { id: true, status: true, expiresAt: true, number: true, user: { select: { displayName: true } } } },
  } } } });
  return rows.map(w => ({ id: w.id, title: w.title, kind: w.kind, archived: !!w.archivedAt, classTitle: w.classroom?.title,
    opensAt: w.versions[0].opensAt, dueAt: w.versions[0].dueAt, attempts: w.versions[0].attempts, resultsPublished: !!w.resultsPublishedAt }));
}
export async function workResults(actor: Actor, id: string) {
  await ownWork(actor, id);
  const attempts = await db().attempt.findMany({ where: { workVersion: { workId: id } }, include: { user: { select: { displayName: true, username: true } } }, orderBy: [{ userId: "asc" }, { number: "asc" }] });
  return Promise.all(attempts.map(async a => ({ ...await getAttempt(actor, a.id), student: a.user })));
}
export type AttemptDto = Awaited<ReturnType<typeof getAttempt>>;
