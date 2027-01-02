import {canUseTeacherLibrary} from "@/lib/teacher-account-model";
import { z, ZodError } from "zod";
import { archiveNavigation } from "@/lib/exam-archive-access";
import { canOpenPresentations } from "@/lib/presentation-access";
import { db } from "@/lib/prisma";
import { AppError, ensure } from "@/lib/errors";
import { actorForToken, tokenFrom, register, login, logout, sessionCookie, requireActor, admin, teacher, changeUser, issueRecovery, recover, rateLimit, userSelect } from "@/lib/security";
import { library, saveTask, editorTask, exportTask, renderContent } from "@/lib/content";
import { gradeStatisticsChart, readStatisticsDraft, statisticsChart, statisticsDraftLimit } from "@/lib/igcse-statistics-chart";
import { catalogSupport, saveSelfMarks, squareSelfMarks } from "@/lib/question-support";
import { teacherTaskPreview, teacherPackageTaskPreview } from "@/lib/teacher-task-preview";
import { createClass, listClasses, classDetail, joinClass, editClass } from "@/lib/classrooms";
import { listWorks, publishWork, workSummary, startAttempt, getAttempt, mutateAttempt, gradeAttempt, workResults, publishResults, ownWork, practice } from "@/lib/works";
import { createOlympiad, listOlympiads, registerOlympiad, olympiadResults } from "@/lib/olympiads";
import { savePlan, grantSubscription, revokeSubscription } from "@/lib/subscriptions";
import { courses, saveCourse, progress } from "@/lib/courses";
import { importMaterials, importStatus } from "@/lib/importer";
import { upload, download, removeAnswerFile, MAX_FILE_BYTES } from "@/lib/files";
import { checkPilotPublication, stagePilotAsset, publishPilot } from "@/lib/pilot-publish";
import { checkPilotCorrection, applyPilotCorrection } from "@/lib/pilot-correction";
import { catalog, courseCatalog, topicContent, basket, saveBasket } from "@/lib/catalog";
import { structure, saveStructure } from "@/lib/structure";
import { beginStudy, revealStudyHelp, selfCheckStudy, topicStudy } from "@/lib/study";
import { auditStorage, retryDeletedCleanup } from "@/lib/storage-maintenance";
import { checkBankStructure, beginBank, bankStatus, stageBankBatch, bankAssetStatus, stageBankFile, checkBankTasks, applyBankTasks, applyBankStructure } from "@/lib/bank-import";
import { requestDiagnostic } from "@/lib/request-diagnostic";
import { lessonPresentations, changePresentation } from "@/lib/presentations";
import { classroomLesson, classroomLessonSolution, classroomSelection } from "@/lib/classroom-presentation";
import { studentProgress, myProgress } from "@/lib/student-progress";
import { classProgress } from "@/lib/class-progress";
import { bookmarkTask, followCourse } from "@/lib/personal-learning";
import { pure1Review } from "@/lib/pure1-review";
import { checkSquare, helpSquare, squareProgress, importSquareProgress, squareMappings, visibleSquareMappings } from "@/lib/square-learning";
import { courseChoices, learningHome, openSquareLesson } from "@/lib/learning-home";

import { archiveOverview, changeContentAccess, classifyImportBatch } from "@/lib/content-archive";
import { igcsePaperFilter, igcsePaperNumbers, quadraticTopics } from "@/lib/square-model";
import { contentPackage, packageTopic, selectableImportVersion } from "@/lib/content-package-content";
import { contentPackageStatus, planContentPackage, applyContentPackage, changeContentPackage } from "@/lib/content-packages";
import { adminArchiveContext, planCourseTree, applyCourseTree, disableCourseTree, archivePresentationLessons } from '@/lib/course-tree';
import { squarePublicLesson, squarePublicQuestion } from "@/lib/square-content";
import { questionBatchSize, usesExamQuestionViewer, type QuestionAccountStatus } from "@/lib/question-viewer-model";
import { activeBankTopic, publicLearningTopic } from "@/lib/public-learning-topic";
import { assertLessonVisible } from "@/lib/content-access";
import { gradeStudyCheck, hasOriginalRevisionStudy, studyCheckSolution, studyPaperSolutions } from "@/lib/authored-study";
import { readStudyCheckpoints, recordStudyCheckpoint, studyCheckpointLesson, studyCheckpointRequest } from "@/lib/study-checkpoints";
import { coneLessonId } from "@/lib/cone-lesson";
import { checkConeStep } from "@/lib/cone-lesson-check";
import { publicPilot } from "@/lib/lesson-pilots";
import { checkInvestigation } from "@/lib/number-path-check";
import { checkPilotStep } from "@/lib/lesson-pilot-check";
import { checkMeasurement } from "@/lib/measurement-check";
import { inRequestView, requestView, rolePreview } from "@/lib/request-view";
import { grant as tutorGrant } from "@/lib/tutor-access";
import { resolveRequestView, guardViewRequest, enterView, exitView, touchView } from "@/lib/view-lens";
import { previewMaterial, checkPreview } from "@/lib/view-preview";
import { studentDashboard, teacherDashboard, teacherDashboardCounts, adminDashboard } from "@/lib/dashboards";
import { addmathsStaffAssessments } from "@/lib/addmaths-staff-assessments";

import {adminOverview} from "@/lib/admin-overview";
import {createTaskReport,listTaskReports,getTaskReport,changeTaskReport} from "@/lib/task-reports";
import {taskReportContext} from "@/lib/task-report-context";

import {listTeacherAuthoredTasks,getTeacherAuthoredTask,createTeacherAuthoredTask,saveTeacherAuthoredTask,submitTeacherAuthoredTask,withdrawTeacherAuthoredTask,listAuthoringSubmissions,getAuthoringSubmission,decideAuthoringSubmission} from "@/lib/teacher-authoring";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "private, no-store, max-age=0", "X-Content-Type-Options": "nosniff", "Vary": "Cookie" };
function json(data: unknown, status = 200, extra: Record<string, string> = {}) { return Response.json(data, { status, headers: { ...headers, ...extra } }); }
async function boundedBody(request: Request, max: number) {
  ensure(Number(request.headers.get("content-length") ?? 0) <= max, 413, "BODY_TOO_LARGE");
  const reader = request.body?.getReader();
  if (!reader) return Buffer.alloc(0);
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > max) { await reader.cancel(); throw new AppError(413, "BODY_TOO_LARGE"); }
    chunks.push(value);
  }
  return Buffer.concat(chunks);
}
function csvCell(value: unknown) {
  const s = String(value ?? "");
  return '"' + (/^[=+\-@\t\r]/.test(s) ? "'" : "") + s.replace(/"/g, '""') + '"';
}
const staffStudyPapers = new Map([
  ["learning/differentiation-assessments", {
    anchor: "igcse-0580-diff-tangent-estimates", packageKey: "0580-differentiation", version: "1.1.0",
    load: () => import("../../../../content/original/0580/differentiation-stage12g-assessments.json"),
  }],
  ["learning/functions-assessments", {
    anchor: "igcse-0580-functions-notation", packageKey: "0580-functions", version: "1.1.0",
    load: () => import("../../../../content/original/0580/functions-stage12g-assessments.json"),
  }],
  ["learning/coordinate-geometry-assessments", {
    anchor: "igcse-0580-coordinate-coordinates", packageKey: "0580-coordinate-geometry", version: "1.2.0",
    load: () => import("../../../../content/original/0580/coordinate-geometry-stage12g-assessments.json"),
  }],
  ["learning/geometry-assessments", {
    anchor: "igcse-0580-geometry-plane-figures", packageKey: "0580-geometry", version: "1.1.0",
    load: () => import("../../../../content/original/0580/geometry-stage12g-assessments.json"),
  }],
  ["learning/mensuration-assessments", {
    anchor: "igcse-0580-mensuration-metric", packageKey: "0580-mensuration", version: "1.3.1",
    load: () => import("../../../../content/original/0580/mensuration-stage12g-assessments.json"),
  }],
  ["learning/trigonometry-assessments", {
    anchor: "igcse-0580-trigonometry-pythagoras", packageKey: "0580-trigonometry", version: "1.1.0",
    load: () => import("../../../../content/original/0580/trigonometry-stage12g-assessments.json"),
  }],
  ["learning/transformations-vectors-assessments", {
    anchor: "igcse-0580-tv-translations", packageKey: "0580-transformations-vectors", version: "1.1.0",
    load: () => import("../../../../content/original/0580/transformations-vectors-stage12g-assessments.json"),
  }],
  ["learning/probability-assessments", {
    anchor: "igcse-0580-prob-single-events", packageKey: "0580-probability", version: "1.1.0",
    load: () => import("../../../../content/original/0580/probability-stage12g-assessments.json"),
  }],
  ["learning/statistics-assessments", {
    anchor: "igcse-0580-statistics-data-and-tables", packageKey: "0580-statistics", version: "1.1.0",
    load: () => import("../../../../content/original/0580/statistics-stage12g-assessments.json"),
  }],
]);
async function dispatch(request: Request, context: { params: Promise<{ path: string[] }> }) {
  let administrative = false;
  try {
    const parts = (await context.params).path, route = parts.join("/"), method = request.method;
    guardViewRequest(request, route);
    const topic = parts[0] === "learning" && parts[1] === "quadratics" && parts.length === 4 ? quadraticTopics.find(t => t.key === parts[2]) : parts[0]==="learning"&&parts[1]==="packages"&&parts.length===4&&!["question", "question-bookmark"].includes(parts[3])?await activeBankTopic(packageTopic(parts[2])):undefined;
    const action = topic ? parts[3] : "";
    const url = new URL(request.url), lang = url.searchParams.get("lang") === "ru" ? "ru" : "en";
    let input: unknown = {};
    if (method !== "GET") {
      const expectedOrigin = new URL(process.env.APP_URL || "http://localhost:3000").origin;
      ensure(request.headers.get("origin") === expectedOrigin, 403, "INVALID_ORIGIN");
      if (!route.startsWith("files")) {
        ensure(request.headers.get("content-type")?.startsWith("application/json"), 415, "JSON_REQUIRED");
        try { input = JSON.parse((await boundedBody(request, route.startsWith("tutor/") ? 1024 : 2 * 1024 * 1024)).toString() || "{}"); }
        catch (e) { if (e instanceof AppError) throw e; throw new AppError(400, "INVALID_JSON"); }
      }
    }
    if (method === "GET" && route === "health") {
      await db().$queryRawUnsafe("SELECT 1");
      return json({ status: "ok", application: "Maths4U" });
    }
    if (method === "GET" && route === "learning/search-index") {
      // The home page only needs this public navigation index after the first search.
      const { publicDiscovery } = await import("@/lib/discovery");
      const { discoverySearch } = await import("@/lib/discovery-search");
      const { data: { items }, selectedCourses } = await discoverySearch(await publicDiscovery(), false);
      return json({ items, selectedCourses }, 200, { "Cache-Control": "private, no-store" });
    }
    if (route === "auth/register" && method === "POST") {
      await rateLimit("registration:global", 100, 3600);
      return json(await register(input), 201);
    }
    if (route === "auth/login" && method === "POST") {
      await rateLimit("login:global", 200, 60);
      const result = await login(input);
      return json(result.user, 200, { "Set-Cookie": sessionCookie(result.token) });
    }
    if (route === "auth/recover" && method === "POST") {
      await rateLimit("recovery:global", 30, 60);
      await recover(input); return json({ ok: true });
    }
    if (route === "auth/logout" && method === "POST") {
      if (requestView()?.lens) await exitView("EXIT_LOGOUT");
      await logout(tokenFrom(request)); return json({ ok: true }, 200, { "Set-Cookie": sessionCookie("", true) });
    }
    if (method === "GET" && route === "auth/me") {
      const user = await actorForToken(tokenFrom(request));
      const lens = requestView()?.lens ?? null;
      const [archive, presentations] = await Promise.all([
        archiveNavigation(user, !!lens || !!request.headers.get("x-arena-view")).catch(() => ({ examArchive: false })),
        canOpenPresentations(user, !!lens || !!request.headers.get("x-arena-view")).catch(() => false),
      ]);
      const furtherTutor = !!tutorGrant(requestView(), Date.now())?.courses.includes("9231");
      return json({ user: user && furtherTutor ? { ...user, furtherTutor: true } : user, lens, ...archive, presentations }, 200, { "Cache-Control": "private, no-store" });
    }
    if (route === "tutor/further/open" && method === "POST") {
      const view = requestView();
      const headers = { "Cache-Control": "private, no-store" };
      if (!tutorGrant(view, Date.now())?.courses.includes("9231")) return json(null, 200, headers);
      const { openFurther } = await import("@/lib/tutor-further");
      return json(await openFurther(view, tokenFrom(request), input), 200, headers);
    }
    if (route === "view/enter" && method === "POST") return json(await enterView(input));
    if (route === "view/exit" && method === "POST") return json(await exitView());
    if (route === "view/touch" && method === "POST") return json(await touchView());
    if (parts[0] === "view" && parts[1] === "preview" && ["tasks", "works"].includes(parts[2])) {
      if (parts.length === 4 && method === "GET") return json(await previewMaterial(parts[2], parts[3], lang));
      if (parts.length === 5 && parts[4] === "check" && method === "POST") return json(await checkPreview(parts[2], parts[3], input, lang));
    }
    if (method === "GET" && route === "learning/course-choices") return json(await courseChoices(await actorForToken(tokenFrom(request)), url.searchParams.get("counts") === "lessons"));
    const staffPaper = method === "GET" ? staffStudyPapers.get(route) ?? addmathsStaffAssessments.get(route) : undefined;
    if (staffPaper) {
      ensure(!requestView()?.lens, 403, "FORBIDDEN");
      const staff=await requireActor(request);
      teacher(staff);
      if ("protectedForm" in staffPaper && staffPaper.protectedForm) ensure(canUseTeacherLibrary(staff),403,"FORBIDDEN");
      const { anchor, packageKey, version } = staffPaper;
      const lesson = await publicLearningTopic(anchor);
      ensure(lesson?.packageKey === packageKey && lesson.version === version, 404, "NOT_FOUND");
      await assertLessonVisible(null, anchor);
      const { default: papers } = await staffPaper.load();
      return json(papers.map(paper => ({ ...paper, questions: paper.questions.map(question => ({
        ...question, question: renderContent(question.question), solution: renderContent(question.solution),
        ...(question.marking && { marking: renderContent(question.marking) }),
      })) })), 200, { "Cache-Control": "private, no-store" });
    }
    if (route === "learning/study-solution" && method === "POST") {
      const { lessonId, id, completedPaper } = z.object({
        lessonId: studyCheckpointLesson, id: z.string().min(1).max(128), completedPaper: z.literal(true).optional(),
      }).strict().parse(input);
      const lesson = await publicLearningTopic(lessonId);
      ensure(lesson?.packageKey, 404, "NOT_FOUND");
      await assertLessonVisible(null, lessonId);
      if (completedPaper) {
        const paper = studyPaperSolutions(lessonId, id, lesson.version);
        ensure(paper, 404, "NOT_FOUND");
        return json({ paper }, 200, { "Cache-Control": "private, no-store" });
      }
      const html = studyCheckSolution(lessonId, id, lesson.version);
      ensure(html, 404, "NOT_FOUND");
      return json({ html });
    }
    if (route === "learning/statistics-enrichment" && method === "POST") {
      const lessonId="igcse-0580-statistics-quartiles-and-spread";
      const published=await publicLearningTopic(lessonId);
      ensure(published?.packageKey==="0580-statistics" && published.version==="1.1.0",404,"NOT_FOUND");
      await assertLessonVisible(null,lessonId);
      const {id,draft,reveal}=z.object({id:z.string().regex(/^M4U-0580-PKG38-08-X00[1-4]$/),
        draft:z.string().min(1).max(statisticsDraftLimit),reveal:z.boolean()}).strict().parse(input);
      const records=(await import("../../../../content/original/0580/statistics-stage12g-enrichment.json")).default;
      const item=records[id as keyof typeof records];
      const attempt=readStatisticsDraft(draft);
      ensure(item && attempt?.values.some(value=>value.trim()),400,"INVALID_INPUT");
      const result=gradeStatisticsChart(statisticsChart.parse(item.chart),item.expected,draft);
      return json({message:result.message, ...(reveal && {solution:renderContent(item.solution)})},200,{"Cache-Control":"private, no-store"});
    }
    if (route === "learning/study-check" && method === "GET") {
      const lessonId = studyCheckpointLesson.parse(url.searchParams.get("lessonId"));
      const actor = requestView()?.lens ? null : await actorForToken(tokenFrom(request));
      return json(actor ? await readStudyCheckpoints(actor, lessonId) : []);
    }
    if (route === "learning/study-check" && method === "POST") {
      const { lessonId, id, answer, answers, event } = studyCheckpointRequest.parse(input);
      const lesson = await publicLearningTopic(lessonId);
      ensure(lesson?.packageKey || hasOriginalRevisionStudy(lessonId), 404, "NOT_FOUND");
      await assertLessonVisible(null, lessonId);
      if (id==="path-pilot-apply") {
        ensure(lesson?.packageKey && answer && !event, 400, "INVALID_INPUT");
        const result=checkInvestigation(lessonId,lesson.packageKey,lesson.version,answer);
        ensure(result,404,"NOT_FOUND");
        return json(result);
      }
      if (id.startsWith("measure-pilot-")) {
        ensure(lesson?.packageKey === "0580-mensuration" && answer && !event, 400, "INVALID_INPUT");
        const result = checkMeasurement(lessonId,id.slice("measure-pilot-".length),answer);
        ensure(result, 404, "NOT_FOUND");
        return json(result);
      }
      if (lessonId === coneLessonId && id.startsWith("cone-pilot-")) {
        ensure(lesson?.packageKey === "0580-mensuration" && answer && !event, 400, "INVALID_INPUT");
        const check = checkConeStep(id, answer);
        ensure(check, 404, "NOT_FOUND");
        return json(check);
      }
      const pilot = publicPilot(lessonId);
      if (pilot && id.startsWith(pilot.prefix+"-pilot-")) {
        ensure(lesson?.packageKey === pilot.packageKey && answer && !event, 400, "INVALID_INPUT");
        const result = checkPilotStep(lessonId, id.slice((pilot.prefix+"-pilot-").length), answer);
        ensure(result, 404, "NOT_FOUND");
        return json(result);
      }
      const result = gradeStudyCheck(lessonId, id, answer ?? answers!, lesson?.version);
      ensure(result, 404, "NOT_FOUND");
      if (event && result.status !== "format" && !requestView()?.lens) {
        const actor = await actorForToken(tokenFrom(request));
        const checkpoint = await recordStudyCheckpoint(actor, lessonId, id, event, result.status === "correct");
        return json({ ...result, checkpoint });
      }
      return json(result);
    }
    if (parts[0] === "learning" && parts[1] === "packages" && parts.length === 4 && parts[3] === "question" && method === "GET") {
      const published = await publicLearningTopic(parts[2]);
      ensure(published?.packageKey && published.version === url.searchParams.get("version"), 404, "NOT_FOUND");
      await assertLessonVisible(null, published.lessonId);
      const paper = (published.packageKey === "0580-mensuration" || published.packageKey === "0580-trigonometry"
        || published.packageKey === "0580-transformations-vectors" || published.packageKey === "0580-probability" || published.packageKey === "0580-statistics") && igcsePaperFilter(published)
        ? igcsePaperNumbers.find(n => String(n) === url.searchParams.get("paper")) : undefined;
      if (url.searchParams.get("batch") === "1") {
        ensure(usesExamQuestionViewer(published), 404, "NOT_FOUND");
        const uids = [...new Set(z.array(z.string().min(1).max(80)).min(1).max(questionBatchSize).parse(url.searchParams.getAll("uid")))];
        const visible = await visibleSquareMappings(null, published, uids);
        return json(uids.flatMap(uid => {
          const question = visible.has(uid) && squarePublicQuestion(published, uid, paper);
          return question ? [question] : [];
        }));
      }
      const uid = z.string().min(1).max(80).parse(url.searchParams.get("uid"));
      const visible = await visibleSquareMappings(null, published, uid);
      const question = visible.has(uid) && squarePublicQuestion(published, uid, paper);
      ensure(question, 404, "NOT_FOUND");
      return json(question, 200, { "Cache-Control": "private, no-store" });
    }
    if (parts[0] === "learning" && parts[1] === "packages" && parts.length === 4 && parts[3] === "question-bookmark" && ["GET", "POST"].includes(method)) {
      const actor = await requireActor(request);
      ensure(!requestView()?.lens, 403, "FORBIDDEN");
      const published = await publicLearningTopic(parts[2]);
      ensure(published?.packageKey && published.version === url.searchParams.get("version"), 404, "NOT_FOUND");
      await assertLessonVisible(null, published.lessonId);
      if (method === "GET" && !url.searchParams.has("uid")) {
        ensure(usesExamQuestionViewer(published), 404, "NOT_FOUND");
        const visible = await visibleSquareMappings(null, published);
        const ids = [...visible.values()];
        const [bookmarks, assessments] = await Promise.all([
          db().taskBookmark.findMany({
            where: { userId: actor.id, task: { versions: { some: { id: { in: ids } } } } },
            select: { task: { select: { versions: { where: { id: { in: ids } }, select: { id: true } } } } },
          }),
          db().practiceStudy.findMany({
            where: { lessonId: published.lessonId, selfDirected: true, selfCheckedAt: { not: null }, selfPoints: { not: null },
              attempt: { userId: actor.id, workVersion: { items: { some: { taskVersionId: { in: ids } } } } } },
            orderBy: [{ selfCheckedAt: "desc" }, { attemptId: "desc" }],
            select: { selfPoints: true, attempt: { select: { workVersion: { select: { items: { where: { taskVersionId: { in: ids } }, select: { taskVersionId: true } } } } } } },
          }),
        ]);
        const byVersion = new Map<string, QuestionAccountStatus>();
        for (const { task } of bookmarks) for (const { id } of task.versions) byVersion.set(id, { saved: true });
        for (const assessment of assessments) {
          for (const { taskVersionId } of assessment.attempt.workVersion.items) {
            const status = byVersion.get(taskVersionId) ?? {};
            if (status.selfPoints === undefined && assessment.selfPoints !== null) {
              byVersion.set(taskVersionId, { ...status, selfPoints: assessment.selfPoints });
            }
          }
        }
        return json(Object.fromEntries([...visible].flatMap(([uid, id]) => byVersion.has(id) ? [[uid, byVersion.get(id)]] : [])));
      }
      const uid = z.string().min(1).max(80).parse(url.searchParams.get("uid"));
      const versionId = (await visibleSquareMappings(null, published, uid)).get(uid);
      ensure(versionId, 404, "NOT_FOUND");
      const task = await db().taskVersion.findUnique({ where: { id: versionId }, select: { taskId: true } });
      ensure(task, 404, "NOT_FOUND");
      if (method === "POST") return json(await bookmarkTask(actor, task.taskId, input));
      const saved = await db().taskBookmark.findUnique({
        where: { userId_taskId: { userId: actor.id, taskId: task.taskId } }, select: { taskId: true },
      });
      return json({ bookmarked: !!saved }, 200, { "Cache-Control": "private, no-store" });
    }
    if ((route === "learning/square/check" || action === "check") && method === "POST") {
      const user = await actorForToken(tokenFrom(request));
      // Bounded algebra and payload. Guest checks do not create accounts or assessment attempts.
      ensure(JSON.stringify(input).length <= 6000, 413, "BODY_TOO_LARGE");
      return json(await checkSquare(rolePreview() ? null : user, input, topic));
    }
    if ((route === "learning/square/help" || action === "help") && method === "POST") return json(await helpSquare(input, topic, await actorForToken(tokenFrom(request))));
    if ((route === "learning/square/self-assess" || action === "self-assess") && method === "POST") return json(await squareSelfMarks(await actorForToken(tokenFrom(request)), input, topic));
    if (parts[0] === "catalog" && parts[1] === "tasks" && parts.length === 4 && method === "POST") {
      const actor = await actorForToken(tokenFrom(request));
      if (parts[3] === "support") return json(await catalogSupport(actor, parts[2], input, lang));
      if (parts[3] === "self-assess") return json(await saveSelfMarks(actor, parts[2], input, lang));
    }
    if (method === "GET" && route === "catalog") return json(await catalog(await actorForToken(tokenFrom(request)), lang, Object.fromEntries(url.searchParams), url.searchParams.get("publicLocale") === "ru", url.searchParams.get("browse") === "public"));
    if (method === "GET" && route === "catalog/courses") return json(await courseCatalog(await actorForToken(tokenFrom(request)), lang, url.searchParams.get("slug") || undefined, url.searchParams.get("publicLocale") === "ru", false, url.searchParams.get("browse") === "public"));
    if (method === "GET" && parts[0] === "catalog" && parts[1] === "topics" && parts.length === 3) return json(await topicContent(await actorForToken(tokenFrom(request)), parts[2], lang, url.searchParams.get("publicLocale") === "ru"));
    if (method === "GET" && route === "library") return json(await library(await actorForToken(tokenFrom(request)), lang, (url.searchParams.get("q") ?? "").slice(0, 100)));
    if (method === "GET" && route === "courses") return json(await courses(await actorForToken(tokenFrom(request)), lang, url.searchParams.get("slug") || undefined));
    if (method === "GET" && parts[0] === "files" && parts.length === 2) {
      const result = await download(await actorForToken(tokenFrom(request)), parts[1], url.searchParams.get("variant") ?? "original", url.searchParams.get("support") ?? undefined);
      const range = request.headers.get("range");
      let start = 0, end = result.data.length - 1;
      if (range) {
        const match = /^bytes=(\d+)-(\d*)$/.exec(range);
        ensure(match, 416, "INVALID_RANGE");
        start = Number(match[1]); end = match[2] ? Math.min(Number(match[2]), end) : end;
        ensure(Number.isSafeInteger(start) && start >= 0 && start <= end, 416, "INVALID_RANGE");
      }
      return new Response(new Uint8Array(result.data.subarray(start, end + 1)), { status: range ? 206 : 200, headers: { ...headers, "Content-Type": result.file.mimeType,
        "Accept-Ranges": "bytes", "Content-Length": String(end - start + 1), ...(range ? { "Content-Range": `bytes ${start}-${end}/${result.data.length}` } : {}),
        "Content-Disposition": (result.file.mimeType === "application/pdf" ? "attachment" : "inline") + "; filename*=UTF-8''" + encodeURIComponent(result.file.originalName),
        "Content-Security-Policy": "sandbox; default-src 'none'", "Cross-Origin-Resource-Policy": "same-origin" } });
    }
    const actor = await requireActor(request);
    if(route==='teacher/authoring/preview'&&method==='POST'){
      ensure(actor.roles.some(r=>r.role==='TEACHER'||r.role==='ADMIN'),403,'FORBIDDEN');
      const data=z.object({content:z.string().max(100000)}).strict().parse(input);
      await rateLimit('authoring-preview:'+actor.id,120,60);
      return json({html:renderContent(data.content)});
    }
    if(route==='teacher/authoring'){
      if(method==='GET')return json(await listTeacherAuthoredTasks(actor));
      if(method==='POST')return json(await createTeacherAuthoredTask(actor,input),201);
    }
    if(parts[0]==='teacher'&&parts[1]==='authoring'&&parts.length>=3){
      if(parts.length===3&&method==='GET')return json(await getTeacherAuthoredTask(actor,parts[2]));
      if(parts.length===3&&method==='PUT')return json(await saveTeacherAuthoredTask(actor,parts[2],input));
      if(parts.length===4&&method==='POST'&&parts[3]==='submit')return json(await submitTeacherAuthoredTask(actor,parts[2],input));
      if(parts.length===4&&method==='POST'&&parts[3]==='withdraw')return json(await withdrawTeacherAuthoredTask(actor,parts[2],input));
    }
    if(parts[0]==='teacher'&&parts[1]==='task-editor'&&parts.length===3&&method==='GET'){
      ensure(actor.roles.some(r=>r.role==='TEACHER'||r.role==='ADMIN'),403,'FORBIDDEN');
      const record=await db().taskAuthoring.findFirst({where:{OR:[{id:parts[2]},{taskId:parts[2]},{publicTaskId:parts[2]}]},select:{id:true,ownerId:true,publicTaskId:true}});
      if(record){
        ensure(record.ownerId===actor.id||actor.roles.some(r=>r.role==='ADMIN'),404,'NOT_FOUND');
        if(record.ownerId===actor.id&&record.publicTaskId!==parts[2])return json({kind:'personal',id:record.id});
        return json({kind:'moderated',href:'/admin/teacher-submissions'});
      }
      await editorTask(actor,parts[2]);return json({kind:'legacy'});
    }
    if(route==='admin/teacher-submissions'&&method==='GET'){const q=Object.fromEntries(url.searchParams);delete q.lang;return json(await listAuthoringSubmissions(actor,q));}
    if(parts[0]==='admin'&&parts[1]==='teacher-submissions'&&parts.length===3){
      if(method==='GET')return json(await getAuthoringSubmission(actor,parts[2]));
      if(method==='PATCH')return json(await decideAuthoringSubmission(actor,parts[2],input));
    }

    if(route==='task-reports/context'&&method==='GET'){const q=Object.fromEntries(url.searchParams);delete q.lang;return json(await taskReportContext(actor,q));}
    if(route==='task-reports'&&method==='POST'){ensure(JSON.stringify(input).length<=8000,413,'BODY_TOO_LARGE');return json(await createTaskReport(actor,input),201);}
    if (route === "tutor/further/ask" && method === "POST") {
      const { askFurther } = await import("@/lib/tutor-further");
      return json(await askFurther(requestView(), tokenFrom(request), input), 200, { "Cache-Control": "private, no-store" });
    }
    if (route === "tutor/pilot" && method === "POST") {
      const { pilot } = await import("@/lib/tutor-pilot");
      const result = await pilot.ask(requestView(), tokenFrom(request), input);
      return json(result, 200, { "Cache-Control": "private, no-store" });
    }
    if (route === "admin/tutor-release" && method === "POST") {
      admin(actor);
      const check = z.object({ check: z.enum(["both","9231"]) }).strict().parse(input);
      const { checkTutorRelease } = await import("@/lib/tutor-pilot");
      return json(await checkTutorRelease(requestView(), check.check === "9231"), 200, { "Cache-Control": "private, no-store" });
    }
    if(route==='admin/tutor-simulation'&&method==='POST'){
      admin(actor);
      const view=requestView();
      ensure(actor.status==="ACTIVE" && !view?.lens && (!view||view.real?.id===actor.id));
      const {runTutorFixture}=await import("@/lib/tutor-simulation");
      return json(await runTutorFixture(actor.id,input),200,{"Cache-Control":"private, no-store"});
    }
    if(route==='admin/overview'&&method==='GET')return json(await adminOverview(actor,Object.fromEntries(url.searchParams)));
    if(route==='admin/task-reports'&&method==='GET'){const q=Object.fromEntries(url.searchParams);delete q.lang;return json(await listTaskReports(actor,q));}
    if(parts[0]==='admin'&&parts[1]==='task-reports'&&parts.length===3){
      if(method==='GET')return json(await getTaskReport(actor,parts[2]));
      if(method==='PATCH')return json(await changeTaskReport(actor,parts[2],input));
    }
    if(route==='admin/course-tree/presentations'&&method==='GET')return json(await archivePresentationLessons(actor));
    if(route==='admin/course-tree/catalog'&&method==='GET'){admin(actor);return json(await courseCatalog(actor,lang,undefined,false,true));}
    if(route==='admin/course-tree/context'&&method==='GET'){const q=z.object({lesson:z.string().max(191).optional(),uid:z.string().max(191).optional(),legacyLesson:z.string().max(191).optional()}).parse(Object.fromEntries(url.searchParams));return json(await adminArchiveContext(actor,q.lesson,q.uid,q.legacyLesson));}
    if(route==='admin/course-tree'&&method==='GET')return json(await planCourseTree(actor));
    if(route==='admin/course-tree/apply'&&method==='POST')return json(await applyCourseTree(actor,input));
    if(route==='admin/course-tree/disable'&&method==='POST'){const {courseId}=z.object({courseId:z.string().max(191)}).strict().parse(input);return json(await disableCourseTree(actor,courseId));}
    if(parts[0]==="admin"&&parts[1]==="content-packages"){
      if(parts.length===2&&method==="GET")return json(await contentPackageStatus(actor));
      const key=parts[2];
      if(parts.length===4&&method==="POST"){
        if(parts[3]==="dry-run"||parts[3]==="apply"){
          const version = url.searchParams.get("version") ?? undefined;
          ensure(version === undefined || selectableImportVersion(key,version),400,"INVALID_PACKAGE_VERSION");
          if(parts[3]==="dry-run")return json(await planContentPackage(actor,key,version));
          return json(await applyContentPackage(actor,key,input,version));
        }
        if(parts[3]==="state")return json(await changeContentPackage(actor,key,input));
      }
      if(parts.length===5&&parts[3]==="lessons"&&method==="GET"){
        admin(actor);ensure(!requestView()?.lens,403,"FORBIDDEN");
        const t=await activeBankTopic(packageTopic(parts[4]));ensure(t?.packageKey===key,404,"NOT_FOUND");
        const p=contentPackage(key,t.version);
        const visible=await visibleSquareMappings(actor,t),lesson=squarePublicLesson(t, visible);
        ensure(lesson.questions.length,404,"NOT_FOUND");
        const status=(await contentPackageStatus(actor)).find(p=>p.key===key)!;
        lesson.draft=status.state!=="PUBLISHED";
        if(lesson.draft&&lesson.navigation){
          const prefix="/admin/content-packages/"+key+"/preview/";
          for(const l of p.lessons)lesson.notes=lesson.notes.replaceAll("/courses/"+p.course.slug+"/topics/"+l.id,prefix+l.id);
          lesson.navigation={...lesson.navigation,coursePath:"/admin/content-packages/"+key,topics:lesson.navigation.topics.map(n=>({...n,path:prefix+n.key}))};
        }
        return json(lesson);
      }
    }
    if (route === "admin/content" && method === "GET") return json(await archiveOverview(actor));
    if (route === "admin/content/batches/check" && method === "POST") return json(await classifyImportBatch(actor,input));
    if (route === "admin/content/batches/apply" && method === "POST") return json(await classifyImportBatch(actor,input,true));
    if (parts[0] === "admin" && parts[1] === "content" && parts.length === 3 && method === "PATCH") return json(await changeContentAccess(actor,parts[2],input));
    if (route === "dashboard/student" && method === "GET") return json(await studentDashboard(actor, lang, Object.fromEntries(url.searchParams)));
    if (route === "dashboard/teacher" && method === "GET") return json(await teacherDashboard(actor, Object.fromEntries(url.searchParams)));
    if (route === "dashboard/teacher/counts" && method === "GET") return json(await teacherDashboardCounts(actor));
    if (route === "dashboard/admin" && method === "GET") return json(await adminDashboard(actor));
    if (route === "learning/home" && method === "GET") return json(await learningHome(actor, lang));
    if ((route === "learning/square/progress" || action === "progress") && method === "GET") return json(await squareProgress(actor, topic));
    if ((route === "learning/square/import" || action === "import") && method === "POST") { await rateLimit("square-import:" + actor.id, 30, 3600); return json(await importSquareProgress(actor, input, topic)); }
    if ((route === "learning/square/open" || action === "open") && method === "POST") { if (!rolePreview()) { await squareMappings(topic?.key,topic?.version); await openSquareLesson(actor, topic); } return json({ ok: true }); }
    if (parts[0] === "learning" && parts[1] === "bookmarks" && parts.length === 3 && method === "POST") return json(await bookmarkTask(actor, parts[2], input));
    if (parts[0] === "learning" && parts[1] === "courses" && parts.length === 3 && method === "POST") return json(await followCourse(actor, parts[2], input));
    if (route === "learning/progress" && method === "GET") return json(await myProgress(actor, lang, Object.fromEntries(url.searchParams)));
    if (parts[0] === "classes" && parts[2] === "progress" && parts.length === 3 && method === "GET") return json(await classProgress(actor, parts[1]));
    if (parts[0] === "teaching" && parts[1] === "topics" && parts[3] === "presentations" && parts.length === 4) {
      if (method === "GET") return json(await lessonPresentations(actor, parts[2], lang));
      if (method === "POST") return json(await changePresentation(actor, parts[2], input));
    }
    if (parts[0] === "teaching" && parts[1] === "topics" && parts[3] === "classroom" && parts.length === 4 && method === "GET") {
      const kind = url.searchParams.get("kind");
      if (!kind) return json(await classroomLesson(actor, parts[2]));
      return json(await classroomLessonSolution(actor, parts[2], { kind, ref: url.searchParams.get("ref"), version: url.searchParams.get("version") }));
    }
    if (route === "teaching/classroom/selection" && method === "GET")
      return json(await classroomSelection(actor, { taskId: url.searchParams.get("taskId") ?? undefined, versionId: url.searchParams.get("versionId") ?? undefined }, lang));
    if (route === "learning/pure1-review" && method === "GET") return json(await pure1Review(actor));
    if (route === "study/start" && method === "POST") { await rateLimit("practice:" + actor.id, 60, 3600); return json(await beginStudy(actor, input, lang), 201); }
    if (parts[0] === "study" && parts[1] === "topics" && parts.length === 3 && method === "GET") return json(await topicStudy(actor, parts[2], lang, Number(url.searchParams.get("page") ?? 1)));
    if (parts[0] === "attempts" && parts[2] === "help" && method === "POST") { await revealStudyHelp(actor, parts[1], input, lang); return json(await getAttempt(actor, parts[1], lang)); }
    if (parts[0] === "attempts" && parts[2] === "self-check" && method === "POST") { await selfCheckStudy(actor, parts[1], input); return json(await getAttempt(actor, parts[1], lang)); }
    if (route === "admin/structure" && method === "GET") return json(await structure(actor));
    if (route === "admin/structure" && method === "POST") return json(await saveStructure(actor, input));
    if (parts[0] === "admin" && parts[1] === "content-history" && parts.length === 4 && method === "GET") {
      admin(actor);
      ensure(!requestView()?.lens, 403, "EXIT_VIEW_FIRST");
      const kind = z.enum(["lesson", "question"]).parse(parts[2]);
      const id = z.string().min(1).max(191).parse(parts[3]);
      const select = { number: true, createdAt: true, texts: { select: { locale: true, title: true } } } as const;
      const orderBy = { number: "desc" } as const;
      const records = kind === "lesson"
        ? await db().lessonVersion.findMany({ where: { lessonId: id }, select, orderBy })
        : await db().taskVersion.findMany({ where: { taskId: id }, select, orderBy });
      ensure(records.length, 404, "NOT_FOUND");
      const texts = records[0].texts;
      return json({ title: texts.find(text => text.locale === lang)?.title ?? texts[0]?.title ?? "",
        versions: records.map(({ number, createdAt }) => ({ number, createdAt })) });
    }
    if (route === "basket" && method === "GET") return json(await basket(actor, lang));
    if (parts[0] === "teacher" && parts[1] === "tasks" && parts[3] === "preview" && parts.length === 4 && method === "GET") {
      const preview = await teacherTaskPreview(actor, parts[2], { versionId: url.searchParams.get("versionId") ?? undefined }, lang);
      const resource = url.searchParams.get("resource");
      if (resource === "question") return json(preview.question);
      if (resource === "solution") return json(preview.solution.html.trim() || preview.solution.assets.length ? preview.solution : preview.answers);
      return json(preview);
    }
    if (route === "teacher/package-task-preview" && method === "GET") {
      const preview = await teacherPackageTaskPreview(actor, { lessonId: url.searchParams.get("lessonId") ?? undefined, uid: url.searchParams.get("uid") ?? undefined, version: url.searchParams.get("version") ?? undefined }, lang);
      if (url.searchParams.get("questionOnly") !== "1") return json(preview);
      const { taskId, versionId, question } = preview;
      const totals = new Map<string, number>();
      for (const row of preview.guidance.rows ?? []) {
        const label = row.part.trim().replace(/^\((.+)\)$/, "$1");
        if (label) totals.set(label, (totals.get(label) ?? 0) + row.marks);
      }
      return json({ taskId, versionId, question, partMarks: [...totals].map(([label, marks]) => ({ label, marks })) });
    }
    if (route === "basket" && method === "POST") return json(await saveBasket(actor, input, lang));
    if (route === "admin/import/pilot/correction/check" && method === "POST") return json(await checkPilotCorrection(actor, input));
    if (route === "admin/import/pilot/correction/apply" && method === "POST") return json(await applyPilotCorrection(actor, input));
    if (method === "DELETE" && parts[0] === "files" && parts.length === 2) return json(await removeAnswerFile(actor, parts[1], url.searchParams.get("attemptId") ?? ""));
    if (route === "profile" && method === "PATCH") {
      const data = z.object({ locale: z.enum(["ru", "en"]) }).parse(input);
      return json(await db().profile.upsert({ where: { userId: actor.id }, create: { userId: actor.id, ...data }, update: data }));
    }
    if (route === "classes" && method === "GET") return json(await listClasses(actor, url.searchParams.get("manage") === "1"));
    if (route === "classes" && method === "POST") return json(await createClass(actor, input), 201);
    if (route === "classes/join" && method === "POST") { await rateLimit("class-join:" + actor.id, 20, 60); return json(await joinClass(actor, input)); }
    if (parts[0] === "classes" && parts[2] === "students" && parts[4] === "progress" && parts.length === 5 && method === "GET") {
      return json(await studentProgress(actor, parts[1], parts[3], lang, Object.fromEntries(url.searchParams)));
    }
    if (parts[0] === "classes" && parts.length === 2) {
      if (method === "GET") return json(await classDetail(actor, parts[1]));
      if (method === "PATCH") return json(await editClass(actor, parts[1], input));
    }
    if (parts[0] === "tasks" && parts.length === 3 && parts[2] === "export" && method === "GET") {
      const exported = await exportTask(actor, parts[1]);
      return new Response(JSON.stringify(exported, null, 2), {headers:{"content-type":"application/json; charset=utf-8","content-disposition":"attachment; filename=maths4u-task.json","cache-control":"private, no-store"}});
    }
    if (route === "admin/storage" && method === "GET") { admin(actor); return json(await auditStorage()); }
    if (route === "admin/storage/retry-deleted" && method === "POST") { admin(actor); await rateLimit("storage-cleanup:"+actor.id,5,3600); return json(await retryDeletedCleanup()); }
    if (route === "tasks" && method === "POST") return json(await saveTask(actor, input), 201);
    if (parts[0] === "tasks" && parts.length === 2) {
      if (method === "GET") return json(await editorTask(actor, parts[1]));
      if (method === "PATCH") return json(await saveTask(actor, input, parts[1]));
    }
    if (parts[0] === "tasks" && parts[2] === "archive" && method === "POST") {
      await editorTask(actor, parts[1]);
      return json(await db().task.update({ where: { id: parts[1] }, data: { archivedAt: new Date() } }));
    }
    if (parts[0] === "tasks" && parts[2] === "practice" && method === "POST") {
      await rateLimit("practice:" + actor.id, 60, 3600);
      return json(await practice(actor, parts[1]), 201);
    }
    if (route === "works" && method === "GET") return json(await listWorks(actor, url.searchParams.get("manage") === "1"));
    if (route === "works" && method === "POST") return json(await publishWork(actor, input), 201);
    if (parts[0] === "works" && parts.length === 2 && method === "GET") return json(await workSummary(actor, parts[1]));
    if (parts[0] === "works" && parts[2] === "start" && method === "POST") {
      const data = z.object({ newAttempt: z.boolean().default(false) }).parse(input);
      return json(await startAttempt(actor, parts[1], data.newAttempt));
    }
    if (parts[0] === "works" && parts[2] === "publish-results" && method === "POST") return json(await publishResults(actor, parts[1]));
    if (parts[0] === "works" && parts[2] === "archive" && method === "POST") {
      await ownWork(actor, parts[1]);
      return json(await db().work.update({ where: { id: parts[1] }, data: { archivedAt: new Date() } }));
    }
    if (parts[0] === "works" && ["results", "export"].includes(parts[2]) && method === "GET") {
      const rows = await workResults(actor, parts[1]);
      if (parts[2] === "results") return json(rows);
      const csv = [["Student", "Login", "Attempt", "Status", "Score", "Maximum", "Submitted"], ...rows.map(r => [r.student.displayName, r.student.username, r.number, r.status, r.score, r.maxPoints, r.submittedAt?.toISOString()])];
      return new Response("\uFEFF" + csv.map(row => row.map(csvCell).join(",")).join("\r\n"), { headers: { ...headers, "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="maths4u-results.csv"' } });
    }
    if (parts[0] === "attempts" && parts.length === 2 && method === "GET") return json(await getAttempt(actor, parts[1], lang));
    if (parts[0] === "attempts" && parts[2] === "save" && method === "POST") {
      await mutateAttempt(actor, parts[1], input); return json(await getAttempt(actor, parts[1], lang));
    }
    if (parts[0] === "attempts" && parts[2] === "submit" && method === "POST") {
      await mutateAttempt(actor, parts[1], input, true); return json(await getAttempt(actor, parts[1], lang));
    }
    if (parts[0] === "attempts" && parts[2] === "review" && method === "POST") return json(await gradeAttempt(actor, parts[1], input));
    if (route === "files" && method === "POST") {
      await rateLimit("file-upload:" + actor.id, 30, 60);
      await rateLimit("upload:" + actor.id, 30, 60);
      const data = await boundedBody(request, MAX_FILE_BYTES + 64000);
      const form = await new Request(request.url, { method: "POST", headers: { "Content-Type": request.headers.get("content-type") || "" }, body: new Uint8Array(data) }).formData();
      const file = form.get("file");
      ensure(file instanceof File, 400, "FILE_REQUIRED");
      return json(await upload(actor, file, typeof form.get("attemptId") === "string" ? String(form.get("attemptId")) : undefined,
        typeof form.get("partId") === "string" ? String(form.get("partId")) : undefined,
        typeof form.get("replaceId") === "string" ? String(form.get("replaceId")) : undefined), 201);
    }
    if (route === "olympiads" && method === "GET") return json(await listOlympiads(actor));
    if (route === "olympiads" && method === "POST") return json(await createOlympiad(actor, input), 201);
    if (parts[0] === "olympiads" && parts[2] === "register" && method === "POST") return json(await registerOlympiad(actor, parts[1], input));
    if (parts[0] === "olympiads" && parts[2] === "results" && method === "GET") return json(await olympiadResults(actor, parts[1]));
    if (route === "courses" && method === "POST") return json(await saveCourse(actor, input), 201);
    if (parts[0] === "lessons" && parts[2] === "progress" && method === "POST") return json(await progress(actor, parts[1], input));
    if (route === "subscriptions" && method === "GET") return json(await db().subscription.findMany({ where: { userId: actor.id }, include: { plan: { include: { features: { include: { feature: true } } } } }, orderBy: { endsAt: "desc" } }));
    if (parts[0] === "admin") {
      admin(actor);
      administrative = true;
      if (route === "admin/import/pilot/check" && method === "POST") return json(await checkPilotPublication(actor, input));
      if (route === "admin/import/pilot/asset" && method === "POST") return json(await stagePilotAsset(actor, input));
      if (route === "admin/import/pilot/publish" && method === "POST") return json(await publishPilot(actor, input));
      if (route === "admin/users" && method === "GET") return json(await db().user.findMany({ where: { OR: [
        { username: { contains: (url.searchParams.get("q") ?? "").slice(0, 100) } }, { displayName: { contains: (url.searchParams.get("q") ?? "").slice(0, 100) } },
      ] }, select: userSelect, orderBy: { createdAt: "desc" }, take: 100 }));
      if (parts[1] === "users" && parts.length === 3 && method === "PATCH") return json(await changeUser(actor, parts[2], input));
      if (parts[1] === "users" && parts[3] === "recovery" && method === "POST") return json(await issueRecovery(actor, parts[2]));
      if (route === "admin/plans" && method === "GET") return json(await db().plan.findMany({ include: { features: { include: { feature: true } } } }));
      if (route === "admin/plans" && method === "POST") return json(await savePlan(actor, input));
      if (route === "admin/subscriptions" && method === "POST") return json(await grantSubscription(actor, input), 201);
      if (route === "admin/subscriptions" && method === "GET") return json(await db().subscription.findMany({ take: 100, orderBy: { endsAt: "desc" },
        include: { plan: true, user: { select: { username: true, displayName: true } } } }));
      if (parts[1] === "subscriptions" && parts[3] === "revoke" && method === "POST") return json(await revokeSubscription(actor, parts[2]));
      if (route === "admin/import" && method === "POST") return json(await importMaterials(actor, input));
      if (route === "admin/bank/start" && method === "POST") return json(await beginBank(actor,input));
      if (route === "admin/bank/status" && method === "GET") return json(await bankStatus(actor,url.searchParams.get("runId")??""));
      if (route === "admin/bank/stage" && method === "POST") return json(await stageBankBatch(actor,input));
      if (route === "admin/bank/files/check" && method === "POST") return json(await bankAssetStatus(actor,input));
      if (route === "admin/bank/files" && method === "POST") return json(await stageBankFile(actor,input));
      if (route === "admin/bank/check" && method === "POST") return json(await checkBankTasks(actor,input));
      if (route === "admin/bank/apply" && method === "POST") return json(await applyBankTasks(actor,input));
      if (route === "admin/bank/structure/check" && method === "POST") return json(await checkBankStructure(actor,input));
      if (route === "admin/bank/structure" && method === "POST") return json(await applyBankStructure(actor,input));
      if (route === "admin/import" && method === "GET") return json(await importStatus(actor));
      if (route === "admin/status" && method === "GET") return json({ users: await db().user.count(), tasks: await db().task.count(), attempts: await db().attempt.count(),
        pendingReview: await db().attempt.count({ where: { status: "SUBMITTED" } }), paymentsEnabled: false, aiEnabled: false,
        migrations: await db().$queryRawUnsafe("SELECT migration_name, finished_at FROM _prisma_migrations ORDER BY started_at") });
    }
    throw new AppError(404, "NOT_FOUND");
  } catch (e) {
    if (e instanceof AppError) return json({ error: e.code }, e.status);
    if (e instanceof ZodError) return json({ error: "INVALID_INPUT", fields: e.issues.map(i => ({ path: i.path.join("."), message: i.message })) }, 400);
    const code = (e as { code?: string }).code;
    if (code === "P2002") return json({ error: "ALREADY_EXISTS" }, 409);
    if (code === "P2025") return json({ error: "NOT_FOUND" }, 404);
    if (code === "P2003") return json({ error: "INVALID_REFERENCE" }, 400);
    // No raw driver messages, URLs, passwords, answer payloads or environment values in logs.
    const diagnostic = requestDiagnostic(e);
    console.error("Maths4U request failed", diagnostic);
    return json({ error: "SERVICE_UNAVAILABLE", ...(administrative ? { diagnostic } : {}) }, 503);
  }
}
async function handler(request: Request, context: { params: Promise<{ path: string[] }> }) {
  try { return await inRequestView(await resolveRequestView(tokenFrom(request)), () => dispatch(request, context)); }
  catch (e) {
    if (e instanceof AppError) return json({ error: e.code }, e.status);
    console.error("Maths4U view session failed", requestDiagnostic(e));
    return json({ error: "SERVICE_UNAVAILABLE" }, 503);
  }
}
export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;

export const PUT = handler;
