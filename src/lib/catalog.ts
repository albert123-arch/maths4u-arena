import { requireVisibleTasks } from "./cambridge-access";
import { z } from "zod";
import { Prisma } from "../generated/prisma/client";
import { db } from "./prisma";
import { type Actor, isAdmin, isTeacher, teacher, transaction, lockUser } from "./security";
import { ensure } from "./errors";
import { hasFeature } from "./subscriptions";
import { localized, publicVersion, renderContent, versionInclude } from "./content";
import { latestPracticeProgress } from "./practice-progress";
import { displayMarkup, displayTitle } from "./public-presentation";
import { publicLanguages } from "./public-language";
import { archiveWhere, archiveAdmin, assertLessonVisible, visibleCourseWhere, visibleLessonWhere, approvedWhere } from "./content-access";
import { archiveLessonNavigation, archiveRelated, courseTreeOverlay } from './course-tree';
import { publicChapters as publishedChapters } from './public-chapters';
import { unallocatedChapter, unallocatedId } from './course-tree-plan';
import { canUseTeacherLibrary } from "./teacher-account";
import { legacyQuadraticsStudy } from "./authored-study";
import { stageSevenSlug } from "./stage-seven-navigation";
import { stageSevenTopics } from "./stage-seven-search-index";

const filterSchema = z.object({ q: z.string().max(100).default(""), course: z.string().max(191).default(""), chapter: z.string().max(191).default(""), topic: z.string().max(191).default(""),
  source:z.enum(['','ORIGINAL','CAMBRIDGE','ALL']).default(''),taskId:z.string().max(191).default(''),legacyLesson:z.string().max(191).default(''),
  bookmarks: z.enum(["", "1"]).default(""), origin: z.enum(["", "ORIGINAL", "CAMBRIDGE_EXAM", "OTHER_THIRD_PARTY", "UNKNOWN", "DEMO"]).default(""), archive: z.enum(["", "1", "0"]).default(""),
  category: z.enum(["", "UNKNOWN", "EXAM", "TRAINING", "OLYMPIAD"]).default(""), year: z.string().regex(/^$|^\d{4}$/).default(""), session: z.string().max(50).default(""), paper: z.string().max(50).default(""),
  mode: z.enum(["", "MC", "SHORT", "WRITTEN"]).default(""), progress: z.enum(["", "UNSOLVED", "SOLVED", "ATTEMPTED", "IN_PROGRESS", "NEEDS_REPEAT"]).default(""),
  language: z.enum(["", "ru", "en"]).default(""), difficulty: z.string().regex(/^$|^[1-5]$/).default(""), page: z.coerce.number().int().min(1).max(100000).default(1), pageSize: z.coerce.number().int().min(1).max(50).default(25) });
export async function taskPermission(actor: Actor | null): Promise<Prisma.TaskWhereInput> {
  const visible: Prisma.TaskWhereInput = { archivedAt: null, ...archiveWhere(actor), versions: { some: {} }, OR: [{ visibility: "PUBLIC" }, ...(actor && isTeacher(actor) ? [{ ownerId: actor.id }, ...(isAdmin(actor) ? [{}] : [])] : [])] };
  if (canUseTeacherLibrary(actor)) return visible;
  const features = await db().task.groupBy({ by: ["featureKey"], where: { ...visible, featureKey: { not: null } } });
  const granted: string[] = [];
  for (const { featureKey } of features) if (featureKey && actor && await hasFeature(actor, featureKey)) granted.push(featureKey);
  return { AND: [visible, { OR: [{ featureKey: null }, { featureKey: { in: granted } }, ...(actor && isTeacher(actor) ? [{ ownerId: actor.id }] : [])] }] };
}
async function sqlPermission(actor: Actor | null, publicOnly = false) {
  const clauses = [Prisma.sql`t.archivedAt IS NULL`];
  if (publicOnly || !archiveAdmin(actor)) {
    clauses.push(Prisma.sql`t.examArchivedAt IS NULL AND t.origin <> 'UNKNOWN' AND (t.origin = 'ORIGINAL' OR t.originManual = true)`);
    clauses.push(Prisma.sql`NOT EXISTS(SELECT 1 FROM TaskVersion cv LEFT JOIN Source cs ON cs.id=cv.sourceId WHERE cv.taskId=t.id AND (cv.examBoard IN ('Cambridge','Cambridge International') OR cs.name IN ('Cambridge','Cambridge International')))`);
  }
  if (publicOnly || !actor || !isAdmin(actor)) clauses.push(!publicOnly && actor && isTeacher(actor) ? Prisma.sql`(t.visibility = 'PUBLIC' OR t.ownerId = ${actor.id})` : Prisma.sql`t.visibility = 'PUBLIC'`);
  if (!canUseTeacherLibrary(actor)) {
    const features = await db().task.groupBy({ by: ["featureKey"], where: { visibility: "PUBLIC", archivedAt: null, featureKey: { not: null } } });
    const granted: string[] = [];
    for (const { featureKey } of features) if (featureKey && actor && await hasFeature(actor, featureKey)) granted.push(featureKey);
    const own = !publicOnly && actor && isTeacher(actor) ? Prisma.sql` OR t.ownerId = ${actor.id}` : Prisma.empty;
    clauses.push(granted.length ? Prisma.sql`(t.featureKey IS NULL OR t.featureKey IN (${Prisma.join(granted)})${own})` : Prisma.sql`(t.featureKey IS NULL${own})`);
  }
  return clauses;
}
const categorySql = Prisma.sql`CASE WHEN v.materialCategory <> 'UNKNOWN' THEN v.materialCategory
  WHEN v.syllabus IS NOT NULL AND v.year IS NOT NULL AND v.paper IS NOT NULL AND EXISTS(SELECT 1 FROM ImportRecord ir WHERE ir.taskId=t.id AND ir.sourceProject='maths4u') THEN 'EXAM'
  WHEN EXISTS(SELECT 1 FROM ImportRecord ir WHERE ir.taskId=t.id AND ir.sourceProject='olymp') THEN 'OLYMPIAD' ELSE 'UNKNOWN' END`;
const difficultySql = Prisma.sql`CASE WHEN v.difficultyKnown OR EXISTS(SELECT 1 FROM ImportRecord ir WHERE ir.taskId=t.id AND ir.sourceProject='olymp') THEN v.difficulty ELSE NULL END`;
const fromSql = Prisma.sql`FROM Task t JOIN TaskVersion v ON v.taskId=t.id AND v.number=(SELECT MAX(v2.number) FROM TaskVersion v2 WHERE v2.taskId=t.id)`;
const russianTaskSql = Prisma.sql`(EXISTS(SELECT 1 FROM TaskText ruText WHERE ruText.versionId=v.id AND ruText.locale='ru' AND ruText.statement REGEXP '[А-Яа-яЁё]{2}') OR EXISTS(SELECT 1 FROM TaskPart rp JOIN PartText rt ON rt.partId=rp.id WHERE rp.versionId=v.id AND rt.locale='ru' AND rt.prompt REGEXP '[А-Яа-яЁё]{2}'))`;
// Classify the complete question, not just one part of a mixed exam question.
const modeSql = Prisma.sql`CASE
  WHEN EXISTS(SELECT 1 FROM TaskPart p WHERE p.versionId=v.id AND p.kind='CHOICE')
    AND NOT EXISTS(SELECT 1 FROM TaskPart p WHERE p.versionId=v.id AND p.kind<>'CHOICE') THEN 'MC'
  WHEN EXISTS(SELECT 1 FROM TaskPart p WHERE p.versionId=v.id AND p.kind IN ('SHORT','NUMERIC'))
    AND NOT EXISTS(SELECT 1 FROM TaskPart p WHERE p.versionId=v.id AND p.kind NOT IN ('SHORT','NUMERIC')) THEN 'SHORT'
  ELSE 'WRITTEN' END`;
export type PracticeMode = "MC" | "SHORT" | "WRITTEN";

export async function catalog(actor: Actor | null, lang: string, input: unknown, strictLocale = false, publicOnly = false) {
  const f = filterSchema.parse(input), base = await sqlPermission(actor, publicOnly);
  const archive = !publicOnly && archiveAdmin(actor), scope = publicOnly ? null : actor;
  ensure(!f.bookmarks || actor, 401, "LOGIN_REQUIRED");
  ensure(!f.origin && !f.archive || archive, 403, "FORBIDDEN");
  ensure(!f.source&&!f.taskId&&!f.legacyLesson||archive,403,'FORBIDDEN');
  if(archive){
    const source=f.source||(f.origin||f.archive?'ALL':'ORIGINAL');
    if(source==='ORIGINAL')base.push(Prisma.sql`t.origin='ORIGINAL' AND t.examArchivedAt IS NULL`);
    if(source==='CAMBRIDGE')base.push(Prisma.sql`(t.origin='CAMBRIDGE_EXAM' OR EXISTS(SELECT 1 FROM TaskVersion av LEFT JOIN Source axs ON axs.id=av.sourceId WHERE av.taskId=t.id AND (av.examBoard IN ('Cambridge','Cambridge International') OR axs.name IN ('Cambridge','Cambridge International'))))`);
    if(f.taskId)base.push(Prisma.sql`t.id=${f.taskId}`);
    if(f.legacyLesson)base.push(Prisma.sql`EXISTS(SELECT 1 FROM ArchiveTaskPlacement ap JOIN ArchiveChapterLink ac ON ac.sourceTopicId=ap.sourceTopicId AND ac.active=true WHERE ap.taskId=t.id AND ap.sourceLessonId=${f.legacyLesson})`);
  }
  if(f.origin) base.push(Prisma.sql`t.origin=${f.origin}`);
  if(f.archive) base.push(f.archive === "1" ? Prisma.sql`t.examArchivedAt IS NOT NULL` : Prisma.sql`t.examArchivedAt IS NULL`);
  if (f.bookmarks && actor) base.push(Prisma.sql`EXISTS(SELECT 1 FROM TaskBookmark b WHERE b.taskId=t.id AND b.userId=${actor.id})`);
  if (f.q) base.push(Prisma.sql`EXISTS(SELECT 1 FROM TaskText tt WHERE tt.versionId=v.id AND tt.title LIKE ${"%" + f.q + "%"})`);
  const unallocated=unallocatedChapter(f.topic);
  if(unallocated)ensure(archive&&await db().archiveTaskPlacement.count({where:{targetTopicId:unallocated,targetLessonId:null,chapter:{active:true}}}),404,'NOT_FOUND');
  else if (f.topic) await assertLessonVisible(scope, f.topic);
  if (f.course) ensure(await db().course.count({where:{id:f.course,...visibleCourseWhere(scope)}}),404,"NOT_FOUND");
  if (f.chapter) ensure(await db().topic.count({where:{id:f.chapter,lessons:{some:{archivedAt:null,...visibleLessonWhere(scope)}}}}),404,"NOT_FOUND");
  if (f.course || f.chapter || f.topic) {
    const hierarchy = [Prisma.sql`lt.taskId=t.id`, Prisma.sql`l.archivedAt IS NULL`, Prisma.sql`c.archivedAt IS NULL`];
    if (publicOnly || !actor || !isAdmin(actor)) hierarchy.push(Prisma.sql`c.published=true`);
    if (f.course) hierarchy.push(Prisma.sql`c.id=${f.course}`); if (f.chapter) hierarchy.push(Prisma.sql`ch.id=${f.chapter}`); if (f.topic) hierarchy.push(Prisma.sql`l.id=${f.topic}`);
    const normal=unallocated?Prisma.sql`FALSE`:Prisma.sql`EXISTS(SELECT 1 FROM LessonTask lt JOIN Lesson l ON l.id=lt.lessonId JOIN Topic ch ON ch.id=l.topicId JOIN Course c ON c.id=ch.courseId WHERE ${Prisma.join(hierarchy, " AND ")} ${archive?Prisma.sql`AND NOT EXISTS(SELECT 1 FROM ArchiveTaskPlacement ap JOIN ArchiveChapterLink ac ON ac.sourceTopicId=ap.sourceTopicId AND ac.active=true WHERE ap.taskId=t.id AND ap.courseId=c.id)`:Prisma.empty})`;
    const placed=archive?Prisma.sql`EXISTS(SELECT 1 FROM ArchiveTaskPlacement ap JOIN ArchiveChapterLink ac ON ac.sourceTopicId=ap.sourceTopicId AND ac.active=true JOIN Course pc ON pc.id=ap.courseId WHERE ap.taskId=t.id AND pc.archivedAt IS NULL ${f.course?Prisma.sql`AND ap.courseId=${f.course}`:Prisma.empty} ${f.chapter?Prisma.sql`AND ap.targetTopicId=${f.chapter}`:Prisma.empty} ${unallocated?Prisma.sql`AND ap.targetTopicId=${unallocated} AND ap.targetLessonId IS NULL`:f.topic?Prisma.sql`AND ap.targetLessonId=${f.topic}`:Prisma.empty})`:Prisma.sql`FALSE`;
    base.push(Prisma.sql`(${normal} OR ${placed})`);
    // Access to a restricted course also gates the topic-filtered list.
    const selected = await db().course.findMany({ where: { ...(f.course ? { id: f.course } : {}), topics: { some: { ...(f.chapter ? { id: f.chapter } : {}), ...(f.topic ? { lessons: { some: { id: f.topic } } } : {}) } } }, select: { featureKey: true } });
    for (const c of selected) ensure(!c.featureKey || canUseTeacherLibrary(actor) || !!(actor && await hasFeature(actor, c.featureKey)), 403, "SUBSCRIPTION_REQUIRED");
  }
  const where = [...base];
  if (strictLocale && lang === "ru") where.push(russianTaskSql);
  if (f.mode) { const clause = Prisma.sql`${modeSql}=${f.mode}`; base.push(clause); where.push(clause); }
  ensure(!f.progress || actor, 401, "LOGIN_REQUIRED");
  const progress = actor ? await latestPracticeProgress(actor.id, f.topic || undefined, actor) : [];
  if (f.progress) {
    const ids = progress.filter(p => f.progress === "SOLVED" || f.progress === "UNSOLVED" ? p.solved
      : f.progress === "IN_PROGRESS" ? p.state === "IN_PROGRESS" : f.progress === "NEEDS_REPEAT" ? p.state === "NEEDS_REPEAT" : true).map(p => p.taskId);
    where.push(ids.length ? Prisma.sql`t.id ${f.progress === "UNSOLVED" ? Prisma.sql`NOT IN` : Prisma.sql`IN`} (${Prisma.join(ids)})`
      : f.progress === "UNSOLVED" ? Prisma.sql`TRUE` : Prisma.sql`FALSE`);
  }
  if (f.category) where.push(Prisma.sql`${categorySql}=${f.category}`);
  if (f.year) where.push(Prisma.sql`v.year=${Number(f.year)}`); if (f.session) where.push(Prisma.sql`v.examSession=${f.session}`); if (f.paper) where.push(Prisma.sql`v.paper=${f.paper}`);
  if (f.difficulty) where.push(Prisma.sql`${difficultySql}=${Number(f.difficulty)}`);
  if (f.language) where.push(Prisma.sql`EXISTS(SELECT 1 FROM TaskText tt WHERE tt.versionId=v.id AND tt.locale=${f.language})`);
  const facetRows = await db().$queryRaw<{ category: string; year: number | null; session: string | null; paper: string | null; difficulty: number | null; language: string }[]>(Prisma.sql`SELECT DISTINCT ${categorySql} AS category, v.year, v.examSession AS session, v.paper, ${difficultySql} AS difficulty, tt.locale AS language ${fromSql} JOIN TaskText tt ON tt.versionId=v.id WHERE ${Prisma.join(base, " AND ")}`);
  const [count] = await db().$queryRaw<{ total: bigint }[]>(Prisma.sql`SELECT COUNT(*) AS total ${fromSql} WHERE ${Prisma.join(where, " AND ")}`);
  const total = Number(count.total), pages = Math.max(1, Math.ceil(total / f.pageSize)), page = Math.min(f.page, pages);
  const order = f.topic ? Prisma.sql`COALESCE((SELECT lt.position FROM LessonTask lt WHERE lt.lessonId=${f.topic} AND lt.taskId=t.id),2147483647)` : Prisma.sql`t.createdAt DESC`;
  const ids = await db().$queryRaw<{ id: string; category: string; mode: PracticeMode; difficulty: number | null }[]>(Prisma.sql`SELECT t.id, ${modeSql} AS mode, ${categorySql} AS category, ${difficultySql} AS difficulty ${fromSql} WHERE ${Prisma.join(where, " AND ")} ORDER BY ${order}, t.id LIMIT ${f.pageSize} OFFSET ${(page - 1) * f.pageSize}`);
  const tasks = await db().task.findMany({ where: { id: { in: ids.map(r => r.id) } }, include: { versions: { take: 1, orderBy: { number: "desc" }, include: versionInclude } } });
  const bookmarks = actor ? await db().taskBookmark.findMany({ where: { userId: actor.id, taskId: { in: ids.map(r => r.id) } }, select: { taskId: true } }) : [];
  const related=archive ? await archiveRelated(actor,ids.map(r=>r.id)) : {};
  const facet = <K extends keyof (typeof facetRows)[number]>(key: K) => [...new Set(facetRows.map(r => r[key]).filter(v => v !== null && v !== ""))].sort((a, b) => String(a).localeCompare(String(b), undefined, { numeric: true }));
  return { total, page, pages, pageSize: f.pageSize, facets: { categories: facet("category"), years: facet("year"), sessions: facet("session"), papers: facet("paper"), difficulties: facet("difficulty"), languages: facet("language") },
    items: ids.map((meta, i) => { const task = tasks.find(t => t.id === meta.id)!, v = task.versions[0]; return { id: task.id, number: (page - 1) * f.pageSize + i + 1, category: meta.category, mode: meta.mode, difficulty: meta.difficulty, progress: progress.find(p => p.taskId === task.id) ?? null,
      ...(archive ? { origin: task.origin, originManual: task.originManual, originReason: task.originReason, examArchivedAt: task.examArchivedAt,related:related[task.id]??[] } : {}),
      bookmarked: bookmarks.some(b => b.taskId === task.id), editable: !!actor && (isAdmin(actor) || task.ownerId === actor.id), points: v.parts.reduce((n, p) => n + p.maxPoints, 0), languages: v.texts.map(t => t.locale), version: publicVersion(v, lang) }; }) };
}
export type CatalogDto = Awaited<ReturnType<typeof catalog>>;

export async function courseCatalog(actor: Actor | null, lang: string, slug?: string, strictLocale = false, archiveView=false, publicBrowse=false) {
  ensure(!archiveView||archiveAdmin(actor),403,"FORBIDDEN");
  const catalogActor = publicBrowse ? null : actor;
  const overlay=await courseTreeOverlay(catalogActor),publicChapters=await publishedChapters();
  const follows = actor ? await db().courseFollow.findMany({ where: { userId: actor.id }, select: { courseId: true } }) : [];
  const progress = actor ? await latestPracticeProgress(actor.id) : [];
  const search = slug === stageSevenSlug && !catalogActor && !archiveView;
  const searchColumn = search ? Prisma.sql`v.sourceUid,` : Prisma.empty;
  const modeRows = await db().$queryRaw<{ lessonId: string; sourceUid?: string; taskId: string; mode: PracticeMode; original: number; category: string;origin:string }[]>(Prisma.sql`SELECT lt.lessonId, ${searchColumn} t.origin, t.id AS taskId, ${modeSql} AS mode, ${categorySql} AS category, EXISTS(SELECT 1 FROM Source os WHERE os.id=v.sourceId AND os.name LIKE 'Maths4U Original%') AS original ${fromSql}
    JOIN LessonTask lt ON lt.taskId=t.id JOIN Lesson l ON l.id=lt.lessonId JOIN Topic ch ON ch.id=l.topicId JOIN Course c ON c.id=ch.courseId
    WHERE ${Prisma.join(await sqlPermission(catalogActor), " AND ")} AND l.archivedAt IS NULL AND c.archivedAt IS NULL
    ${archiveAdmin(catalogActor)&&!archiveView?Prisma.sql`AND t.origin='ORIGINAL' AND t.examArchivedAt IS NULL`:Prisma.empty}
    AND ${strictLocale && lang === "ru" ? russianTaskSql : Prisma.sql`TRUE`}
    ${slug ? Prisma.sql`AND c.slug=${slug}` : Prisma.empty} ${catalogActor && isAdmin(catalogActor) ? Prisma.empty : Prisma.sql`AND c.published=true`}`);
  // Reuse the public catalogue permission filter. Only reviewed links leave the server.
  const visibleQuestions = new Map<string, Set<string>>();
  if (search) for (const row of modeRows) {
    if (!row.sourceUid || row.origin !== "ORIGINAL") continue;
    const ids = visibleQuestions.get(row.lessonId) ?? new Set<string>();
    ids.add(row.sourceUid);
    visibleQuestions.set(row.lessonId, ids);
  }
  // Index the permission-filtered result once. Distinct task IDs can span lessons.
  const byLesson = new Map<string, typeof modeRows>();
  for (const row of modeRows) {
    const items = byLesson.get(row.lessonId);
    if (items) items.push(row);
    else byLesson.set(row.lessonId, [row]);
  }
  const questionCounts = (lessonIds: string[], allowed: boolean) => {
    const sets = { MC: new Set<string>(), SHORT: new Set<string>(), WRITTEN: new Set<string>() };
    if (allowed) for (const id of lessonIds) for (const row of byLesson.get(id) ?? []) sets[row.mode].add(row.taskId);
    return { MC: sets.MC.size, SHORT: sets.SHORT.size, WRITTEN: sets.WRITTEN.size };
  };
  const taskCount = (lessonIds: string[], allowed: boolean) => allowed ? new Set(lessonIds.flatMap(id => byLesson.get(id)?.map(r => r.taskId) ?? [])).size : 0;
  const rows = await db().course.findMany({ orderBy: [{ position: "asc" }, { id: "asc" }], where: { archivedAt: null, ...(slug ? { slug } : {}), ...(catalogActor && isAdmin(catalogActor) ? {} : { published: true }) }, include: { texts: true, topics: { orderBy: [{ position: "asc" }, { id: "asc" }], include: { texts: true, lessons: { where: { archivedAt: null }, orderBy: [{ position: "asc" }, { id: "asc" }], include: { versions: { take: 1, orderBy: { number: "desc" }, include: { texts: { select: { locale: true, title: true } } } } } } } } } });
  const russian = strictLocale && lang === "ru" ? await publicLanguages() : null;
  const result = await Promise.all(rows.filter(c => (archiveAdmin(actor)&&archiveView || c.topics.some(ch => ch.lessons.some(l => byLesson.has(l.id)))) && (!russian || russian.courses.includes(c.slug))).map(async c => {
    const allowed = !c.featureKey || canUseTeacherLibrary(actor) || !!(actor && await hasFeature(actor, c.featureKey));
    const archiveCount=(lessonIds:string[])=>new Set(modeRows.filter(r=>r.origin==='CAMBRIDGE_EXAM'&&lessonIds.includes(r.lessonId)).map(r=>r.taskId)).size;
    const courseLinks=overlay?.chapters.filter(ch=>ch.source.courseId===c.id)??[],placed=overlay?.placements.filter(p=>p.courseId===c.id)??[],sourceIds=new Set(courseLinks.map(ch=>ch.sourceTopicId));
    const chapters = await Promise.all(c.topics.filter(ch => (archiveAdmin(actor)&&archiveView || ch.lessons.some(l => byLesson.has(l.id))) && (!russian || ch.lessons.some(l => russian.lessons.some(r => r.id === l.id)))).map(async ch => ({ id: ch.id, title: displayTitle(localized(ch.texts, lang).title), position: ch.position,...(publicChapters.some(p=>p.chapterId===ch.id)?{path:publicChapters.find(p=>p.chapterId===ch.id)!.chapterPath}:{}),
      ...(courseLinks.length?{cambridgeCount:placed.filter(p=>p.targetTopicId===ch.id).length,unallocated:placed.some(p=>p.targetTopicId===ch.id&&!p.targetLessonId)?{id:unallocatedId(ch.id),count:placed.filter(p=>p.targetTopicId===ch.id&&!p.targetLessonId).length}:null,archiveOnly:sourceIds.has(ch.id)&&!courseLinks.find(l=>l.sourceTopicId===ch.id)?.canonicalTopicId}:archiveView?{cambridgeCount:archiveCount(ch.lessons.map(l=>l.id)),unallocated:null,archiveOnly:true}:{}),
      original: ch.lessons.some(l => byLesson.get(l.id)?.some(r => !!r.original)),
      writtenLabel: ch.lessons.some(l => byLesson.get(l.id)?.some(r => !!r.original)) ? "exam-style" : ch.lessons.some(l => byLesson.get(l.id)?.some(r => r.category === "EXAM")) ? "exam" : "written",
      count: taskCount(ch.lessons.map(l => l.id), allowed),
      questionCounts: questionCounts(ch.lessons.map(l => l.id), allowed),
      topics: ch.lessons.filter(l => (archiveAdmin(actor)&&archiveView || byLesson.has(l.id)) && l.versions.length && (!russian || russian.lessons.some(r => r.id === l.id))).map(l => ({ id: l.id, title: displayTitle(localized(l.versions[0].texts, lang).title), count: taskCount([l.id], allowed), questionCounts: questionCounts([l.id], allowed),
        ...(search && allowed && { searchTopics: stageSevenTopics(l.id, visibleQuestions.get(l.id) ?? new Set()) }),
        ...(courseLinks.length?{cambridgeCount:placed.filter(p=>p.targetLessonId===l.id).length}:archiveView?{cambridgeCount:archiveCount([l.id])}:{}) })) })));
    const canonicalChapters=courseLinks.length?chapters.filter(ch=>!sourceIds.has(ch.id)):chapters;
    const archiveChapters=chapters.filter(ch=>ch.archiveOnly&&ch.cambridgeCount);
    const courseTasks = actor && allowed ? new Set(c.topics.flatMap(ch => ch.lessons.flatMap(l => byLesson.get(l.id)?.map(r => r.taskId) ?? []))) : null;
    const canonicalIds=canonicalChapters.flatMap(ch=>ch.topics.map(l=>l.id));
    return { id: c.id, slug: c.slug, groupLabel:c.groupLabel, title: displayTitle(localized(c.texts, lang).title), description: russian ? c.texts.find(t => t.locale === "ru")?.description ?? "" : localized(c.texts, lang).description, locked: !allowed,
      original: c.topics.some(ch => ch.lessons.some(l => byLesson.get(l.id)?.some(r => !!r.original))),
      followed: follows.some(f => f.courseId === c.id),
      progress: actor && allowed ? { solved: progress.filter(p => p.solved && courseTasks?.has(p.taskId)).length,
        selfSolved: progress.filter(p => p.selfSolved && courseTasks?.has(p.taskId)).length } : null,
      questionCounts: questionCounts(canonicalIds, allowed),
      count: taskCount(canonicalIds, allowed),chapters:canonicalChapters,...(courseLinks.length?{archiveChapters,cambridgeCount:placed.length}:archiveView?{archiveChapters:[],cambridgeCount:archiveCount(c.topics.flatMap(ch=>ch.lessons.map(l=>l.id)))}:{}) };
  }));
  if(slug) ensure(result.length,404,"NOT_FOUND");
  return result;
}
export async function topicContent(actor: Actor | null, id: string, lang: string, strictLocale = false) {
  const navigation=await archiveLessonNavigation(actor,id);
  if(navigation)id=new URL(navigation,'http://localhost').searchParams.get('topic')!;
  const virtual=unallocatedChapter(id);
  if(virtual){
    ensure(archiveAdmin(actor),404,'NOT_FOUND');
    const rows=await db().archiveTaskPlacement.findMany({where:{targetTopicId:virtual,targetLessonId:null,chapter:{active:true}},include:{targetTopic:{include:{texts:true,course:{include:{texts:true}}}}}});ensure(rows.length,404,'NOT_FOUND');
    const ch=rows[0].targetTopic,c=ch.course;
    return {id,title:lang==='ru'?'Не распределено':'Unallocated',locale:lang,body:'<p>Archive questions awaiting an approved lesson mapping.</p>',examples:'',questionCounts:{MC:0,SHORT:0,WRITTEN:rows.length},original:false,writtenLabel:'exam',course:{id:c.id,slug:c.slug,title:displayTitle(localized(c.texts,lang).title)},chapter:{id:ch.id,title:displayTitle(localized(ch.texts,lang).title)},previous:null,next:null,synthetic:true,cambridgeCount:rows.length,redirectTo:navigation??undefined};
  }
  await assertLessonVisible(actor, id);
  const l = await db().lesson.findUnique({ where: { id }, include: { topic: { include: { texts: true, course: { include: { texts: true } } } }, versions: { take: 1, orderBy: { number: "desc" }, include: { texts: true } } } });
  ensure(l && !l.archivedAt && !l.topic.course.archivedAt && (l.topic.course.published || !!(actor && isAdmin(actor))) && l.versions.length, 404, "NOT_FOUND");
  const c = l.topic.course;
  ensure(!c.featureKey || canUseTeacherLibrary(actor) || !!(actor && await hasFeature(actor, c.featureKey)), 403, "SUBSCRIPTION_REQUIRED");
  const ru = strictLocale && lang === "ru";
  if (ru) ensure((await publicLanguages()).lessons.some(l => l.id === id), 404, "NOT_FOUND");
  const text = ru ? l.versions[0].texts.find(t => t.locale === "ru") ?? { locale: "ru", title: localized(l.versions[0].texts, "en").title, body: "", examples: "" } : localized(l.versions[0].texts, lang), hierarchy = (await courseCatalog(actor, lang, c.slug, strictLocale,archiveAdmin(actor)))[0];
  const topics = [...hierarchy.chapters,...(hierarchy.archiveChapters??[])].flatMap(ch => ch.topics), i = topics.findIndex(t => t.id === id);ensure(i>=0,404,'NOT_FOUND');
  const study = text.locale === "en" ? legacyQuadraticsStudy(id) : undefined;
  const examples = study
    ? study.examples.map(example => "<h3>" + example.title + "</h3>" + example.question + example.solution).join("\n")
    : text.examples ?? "";
  return { id, title: displayTitle(text.title), locale: text.locale, body: displayMarkup(renderContent(study?.notes ?? text.body)), examples: displayMarkup(renderContent(examples)), questionCounts: topics[i].questionCounts,
    original: hierarchy.chapters.find(ch => ch.id === l.topicId)?.original ?? false, writtenLabel: hierarchy.chapters.find(ch => ch.id === l.topicId)?.writtenLabel ?? "written",
    course: { id: c.id, slug: c.slug, title: displayTitle(localized(c.texts, lang).title) }, chapter: { id: l.topicId, title: displayTitle(localized(l.topic.texts, lang).title) }, previous: topics[i - 1] ?? null, next: topics[i + 1] ?? null,synthetic:false,cambridgeCount:topics[i].cambridgeCount,redirectTo:navigation??undefined };
}

export async function basketSelection(actor: Actor) {
  teacher(actor);
  const saved = await db().taskBasket.findUnique({ where: { userId: actor.id } });
  return { revision: saved?.revision ?? 0, taskIds: z.array(z.string()).max(50).parse(saved?.taskIds ?? []) };
}

export async function basket(actor: Actor, lang: string) {
  const { revision, taskIds: ids } = await basketSelection(actor);
  const tasks = await db().task.findMany({ where: { AND: [await taskPermission(actor), { id: { in: ids } }] }, include: { versions: { take: 1, orderBy: { number: "desc" }, include: versionInclude } } });
  return { revision, taskIds: ids, items: ids.map(id => {
    const task = tasks.find(t => t.id === id), v = task?.versions[0];
    return v ? { id, available: !task!.examArchivedAt, public: task!.visibility === "PUBLIC", title: localized(v.texts, lang).title, points: v.parts.reduce((n, p) => n + p.maxPoints, 0), version: publicVersion(v, lang) }
      : { id, available: false, public: false, title: "", points: 0, version: null };
  }) };
}
export async function saveBasket(actor: Actor, input: unknown, lang: string) {
  teacher(actor);
  const data = z.object({ taskIds: z.array(z.string().min(1).max(191)).max(50).refine(ids => new Set(ids).size === ids.length), revision: z.number().int().nonnegative() }).parse(input);
  await requireVisibleTasks(actor,data.taskIds);
  ensure(await db().task.count({where:{id:{in:data.taskIds},examArchivedAt:null,...approvedWhere}}) === data.taskIds.length, 400, "TASK_UNAVAILABLE");
  await transaction(async tx => { await lockUser(tx, actor.id); const current = await tx.taskBasket.findUnique({ where: { userId: actor.id } });
    ensure(data.revision === (current?.revision ?? 0), 409, "STALE_BASKET");
    await tx.taskBasket.upsert({ where: { userId: actor.id }, create: { userId: actor.id, taskIds: data.taskIds, revision: 1 }, update: { taskIds: data.taskIds, revision: { increment: 1 }, updatedAt: new Date() } });
  });
  return basket(actor, lang);
}
export type BasketDto = Awaited<ReturnType<typeof basket>>;
