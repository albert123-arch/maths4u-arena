import { chooseArchiveTopicView } from "./exam-archive-topic-views";
import { z } from "zod";
import type { Prisma } from "../generated/prisma/client";
import { db } from "./prisma";
import { ensure } from "./errors";
import {
  type ExamArchiveAccess, type ExamArchiveSyllabus, examArchiveId, examArchivePreferences, logExamArchiveAccess,
} from "./exam-archive-access";
import { archiveAuthoredTopicTitles, archiveChapterTitleAliases, archiveLegacyLessonIds, archiveTopicChapterSlugs } from "./exam-archive-lesson-links";
import { examArchiveOriginals } from "./exam-archive-originals";
import { archivePaperSummary, archiveQuestionCounts, examArchiveCounts } from "./exam-archive-counts";

export { hasExamArchiveAccess, requireExamArchiveAccess } from "./exam-archive-access";

const topicSelect = {
  id: true, syllabus: true, courseKey: true, courseTitle: true, chapterKey: true, chapterTitle: true,
  chapterOrder: true, title: true, position: true, courseSlug: true, lessonId: true,
} satisfies Prisma.ExamArchiveTopicSelect;
type ListedTopic = Prisma.ExamArchiveTopicGetPayload<{ select: typeof topicSelect }>;

const paperSelect = {
  id: true, syllabus: true, year: true, session: true, paperCode: true, officialUrl: true, markSchemeUrl: true,
} satisfies Prisma.ExamArchivePaperSelect;
type ExamPaper = Prisma.ExamArchivePaperGetPayload<{ select: typeof paperSelect }>;

const questionSelect = {
  id: true, syllabus: true, marks: true, questionType: true, difficulty: true, taskVersionId: true,
  approvalReference: true, studentApproved: true, statementAllowed: true, solutionAllowed: true,
  markSchemeAllowed: true, assetsAllowed: true,
} satisfies Prisma.ExamArchiveQuestionSelect;
export type ExamArchiveQuestionMetadata = Prisma.ExamArchiveQuestionGetPayload<{ select: typeof questionSelect }>;
const listedQuestionSelect = {
  ...questionSelect, internalContent: { select: { questionId: true } },
} satisfies Prisma.ExamArchiveQuestionSelect;
type ListedQuestion = Prisma.ExamArchiveQuestionGetPayload<{ select: typeof listedQuestionSelect }>;


export function archiveContentRights(access: Pick<ExamArchiveAccess, "admin" | "syllabuses">, question: ExamArchiveQuestionMetadata) {
  if (!(access.syllabuses as readonly string[]).includes(question.syllabus) || !question.taskVersionId ||
    !question.approvalReference?.trim() || !question.statementAllowed || !access.admin && !question.studentApproved) {
    return { statement: false, solution: false, markScheme: false, assets: false };
  }
  return {
    statement: true, solution: question.solutionAllowed, markScheme: question.markSchemeAllowed, assets: question.assetsAllowed,
  };
}

const paperOrder = new Intl.Collator("en", { numeric: true });

export function officialExamUrl(input: string | null) {
  if (!input) return null;
  try {
    const url = new URL(input);
    const official = url.hostname === "cambridgeinternational.org" || url.hostname.endsWith(".cambridgeinternational.org");
    return url.protocol === "https:" && official && !url.username && !url.password && !url.port ? url.href : null;
  } catch { return null; }
}

const normalizeChapter = (title: string) => title.toLowerCase()
  .replace(/\s*·\s*maths4u original$/, "")
  .replace(/^the\s+/, "")
  .replace(/[^a-z0-9]/g, "");
function courseSyllabus(slug: string) {
  return /^maths4u-(9709|9231|0606|0580)(?:-|$)/.exec(slug)?.[1] as ExamArchiveSyllabus | undefined;
}

function linkArchiveLesson(topic: ListedTopic): ListedTopic {
  const lessonId = topic.lessonId ?? archiveLegacyLessonIds[topic.id];
  return lessonId ? { ...topic, lessonId } : topic;
}

async function archiveTopics(access: ExamArchiveAccess, includeLinked = false) {
  const [imported, courses] = await Promise.all([
    db().examArchiveTopic.findMany({ where: { syllabus: { in: access.syllabuses } }, select: topicSelect, orderBy: [
      { courseKey: "asc" }, { chapterOrder: "asc" }, { position: "asc" },
    ] }),
    db().course.findMany({
      where: {
        published: true, archivedAt: null, featureKey: null,
        OR: access.syllabuses.map(syllabus => ({ slug: { startsWith: "maths4u-" + syllabus } })),
      },
      select: {
        slug: true, texts: { where: { locale: "en" }, select: { title: true } },
        topics: { select: {
          slug: true, position: true, texts: { where: { locale: "en" }, select: { title: true } },
          lessons: { where: {
            archivedAt: null, tasks: { some: { task: { origin: "ORIGINAL", examArchivedAt: null, archivedAt: null, visibility: "PUBLIC", featureKey: null } } },
          }, select: {
            id: true, position: true, versions: { orderBy: { number: "desc" }, take: 1, select: { texts: { where: { locale: "en" }, select: { title: true } } } },
          } },
        } },
      },
    }),
  ]);
  const legacy = imported.map(linkArchiveLesson);
  const courseRows = new Map(legacy.flatMap(topic => topic.courseSlug ? [[topic.courseSlug, topic] as const] : []));
  const chapterRows = new Map(legacy.flatMap(topic => topic.courseSlug ? [[topic.courseSlug + ":" + normalizeChapter(topic.chapterTitle), topic] as const] : []));
  const linkedTopics = new Map<string, string | null>();
  for (const topic of legacy) {
    if (topic.lessonId) linkedTopics.set(topic.lessonId, linkedTopics.has(topic.lessonId) ? null : topic.id);
  }
  const topicAliases: Record<string, string> = {};
  const chapterAliases: Record<string, Record<string, string>> = {};
  const chapterLocations = new Map<string, Pick<ListedTopic, "chapterKey" | "chapterTitle" | "chapterOrder">>();
  const authored = courses.flatMap(course => {
    const syllabus = courseSyllabus(course.slug);
    if (!syllabus || !access.syllabuses.includes(syllabus)) return [];
    const olderCourse = courseRows.get(course.slug);
    const courseKey = olderCourse?.courseKey ?? course.slug;
    const courseTitle = olderCourse?.courseTitle ?? course.texts[0]?.title ?? course.slug;
    return course.topics.flatMap(chapter => {
      const placementKey = course.slug + ":" + chapter.slug;
      const chapterTitle = chapter.texts[0]?.title ?? chapter.slug;
      const olderTitle = archiveChapterTitleAliases[placementKey] ?? chapterTitle;
      const olderChapter = chapterRows.get(course.slug + ":" + normalizeChapter(olderTitle));
      const location = {
        chapterKey: olderChapter?.chapterKey ?? chapter.slug,
        chapterTitle: olderChapter?.chapterTitle ?? chapterTitle,
        chapterOrder: olderChapter?.chapterOrder ?? chapter.position,
      };
      chapterLocations.set(placementKey, location);
      if (olderChapter && chapter.slug !== olderChapter.chapterKey) {
        (chapterAliases[courseKey] ??= {})[chapter.slug] = olderChapter.chapterKey;
      }
      return chapter.lessons.flatMap(lesson => {
        const id = "arena_" + lesson.id;
        const linkedTopicId = linkedTopics.get(lesson.id);
        if (linkedTopicId && !includeLinked) {
          topicAliases[id] = linkedTopicId;
          return [];
        }
        return [{
          id, syllabus, courseKey, courseTitle, ...location,
          title: archiveAuthoredTopicTitles[lesson.id] ?? lesson.versions[0]?.texts[0]?.title ?? chapterTitle,
          position: lesson.position, courseSlug: course.slug, lessonId: lesson.id,
        } satisfies ListedTopic];
      });
    });
  });
  const relocated = legacy.map(topic => {
    const chapterSlug = archiveTopicChapterSlugs[topic.id];
    const location = chapterSlug && chapterLocations.get(topic.courseSlug + ":" + chapterSlug);
    return location ? { ...topic, ...location } : topic;
  });
  const topics = [...relocated, ...authored].sort((left, right) => paperOrder.compare(left.courseKey, right.courseKey) ||
    left.chapterOrder - right.chapterOrder || left.position - right.position || paperOrder.compare(left.title, right.title));
  return { topics, topicAliases, chapterAliases };
}

export async function examArchiveOverview(access: ExamArchiveAccess) {
  const [preferences, courses, { topics, topicAliases, chapterAliases }, counts] = await Promise.all([
    examArchivePreferences(access),
    db().courseFollow.findMany({ where: { userId: access.actor.id }, select: { course: { select: { slug: true } } } }),
    archiveTopics(access),
    examArchiveCounts(),
  ]);
  const scope = new Set<string>(access.syllabuses);
  const papers = counts.papers.filter(paper => scope.has(paper.syllabus));
  await logExamArchiveAccess(access, "INDEX_READ", "index");
  return {
    admin: access.admin,
    syllabuses: access.syllabuses,
    followedCourseSlugs: courses.map(row => row.course.slug),
    preferences: {
      ...preferences,
      topicKey: topics.some(topic => topic.id === preferences.topicKey) ? preferences.topicKey
        : preferences.topicKey && Object.hasOwn(topicAliases, preferences.topicKey) ? topicAliases[preferences.topicKey] : null,
      paperId: papers.some(paper => paper.id === preferences.paperId) ? preferences.paperId : null,
    },
    topics: topics.map(topic => ({ ...topic, questionCounts: archiveQuestionCounts(counts, topic) })),
    topicAliases,
    chapterAliases,
    papers,
  };
}

function referenceFor(paper: Pick<ExamPaper, "syllabus" | "session" | "year" | "paperCode">, number: string) {
  return paper.syllabus + " · " + paper.session + " " + paper.year + " · Paper " + paper.paperCode + " · Question " + number;
}

function questionSummary(access: ExamArchiveAccess, question: ListedQuestion, paper?: ExamPaper, number?: string) {
  return {
    id: question.id, marks: question.marks, questionType: question.questionType, difficulty: question.difficulty,
    number: number ?? "", hasContent: !!question.internalContent || archiveContentRights(access, question).statement,
    sourceReference: paper && number ? referenceFor(paper, number) : null,
  };
}

export async function examArchivePaper(access: ExamArchiveAccess, rawId: string) {
  const id = examArchiveId(rawId);
  const paper = await db().examArchivePaper.findFirst({
    where: { id, syllabus: { in: access.syllabuses } },
    select: { ...paperSelect, documents: { select: { kind: true } }, questions: { select: { number: true, question: { select: listedQuestionSelect } } } },
  });
  ensure(paper, 404, "NOT_FOUND");
  const visible = paper.questions
    .filter(row => row.question.syllabus === paper.syllabus)
    .sort((left, right) => paperOrder.compare(left.number, right.number));
  const paperPdf = paper.documents.some(row => row.kind === "question");
  const markSchemePdf = paper.documents.some(row => row.kind === "mark-scheme");
  ensure(visible.length || paperPdf, 404, "NOT_FOUND");
  await logExamArchiveAccess(access, "PAPER_READ", id);
  return {
    paper: {
      ...archivePaperSummary(paper, visible), officialUrl: officialExamUrl(paper.officialUrl), markSchemeUrl: officialExamUrl(paper.markSchemeUrl),
      paperPdf, markSchemePdf,
    },
    questions: visible.map(({ number, question }) => questionSummary(access, question, paper, number)),
  };
}

const filterInteger = (lowest: number, highest: number) => z.coerce.number().int().min(lowest).max(highest).optional();
const archiveTopicFilters = z.object({
  paper: z.string().regex(/^[a-zA-Z0-9_.:-]{1,191}$/).optional(),
  session: z.string().max(40).optional(),
  year: filterInteger(1900, 2100),
  difficulty: filterInteger(1, 5),
  minMarks: filterInteger(0, 250),
  maxMarks: filterInteger(0, 250),
  type: z.string().max(30).optional(),
  page: filterInteger(1, 10000),
  originalPage: filterInteger(1, 10000),
  activity: z.enum(["exam", "practice"]).optional(),
}).strict();

async function authoredExamQuestions(topic: ListedTopic): Promise<Prisma.ExamArchiveQuestionWhereInput[]> {
  const { syllabus, courseSlug, lessonId } = topic;
  if (!courseSlug || !lessonId) return [];
  const linkedTopics = await db().examArchiveTopic.findMany({ where: { syllabus, courseSlug, OR: [{ lessonId }, { lessonId: null }] }, select: topicSelect });
  const linkedIds = linkedTopics.filter(row => linkArchiveLesson(row).lessonId === lessonId).map(row => row.id);
  const matching: Prisma.ExamArchiveQuestionWhereInput[] = [];
  if (linkedIds.length) matching.push({ topics: { some: { topicId: { in: linkedIds } } } });
  if (syllabus === "0606" || syllabus === "9231") {
    matching.push({ taskVersion: { task: { archivePlacements: { some: {
      targetLessonId: lessonId, course: { slug: courseSlug }, method: { in: ["PROVENANCE", "APPROVED_MAP"] },
    } } } } });
  }
  return matching;
}

// Listing and rendering the cards of a topic use the same scoped lookup. The
// access object is created afresh by requireExamArchiveAccess for every request.
const topicScopes = new WeakMap<ExamArchiveAccess, Map<string, ReturnType<typeof readTopicScope>>>();

export async function examArchiveTopicScope(access: ExamArchiveAccess, rawId: string) {
  const id = examArchiveId(rawId);
  let scopes = topicScopes.get(access);
  if (!scopes) { scopes = new Map(); topicScopes.set(access, scopes); }
  const pending = scopes.get(id);
  if (pending) return pending;
  const scope = readTopicScope(access, id);
  scopes.set(id, scope);
  try { return await scope; } catch (error) { scopes.delete(id); throw error; }
}

async function readTopicScope(access: ExamArchiveAccess, id: string) {
  const imported = await db().examArchiveTopic.findFirst({ where: { id, syllabus: { in: access.syllabuses } }, select: topicSelect });
  const topic = imported && !archiveTopicChapterSlugs[id] ? linkArchiveLesson(imported)
    : imported || id.startsWith("arena_") ? (await archiveTopics(access, true)).topics.find(row => row.id === id)
    : undefined;
  ensure(topic, 404, "NOT_FOUND");
  const where: Prisma.ExamArchiveQuestionWhereInput = imported
    ? { topics: { some: { topicId: id } } }
    : { OR: await authoredExamQuestions(topic) };
  return { topic, where, viewWhere: { topic: {
    syllabus: topic.syllabus, courseKey: topic.courseKey, chapterKey: topic.chapterKey,
  } } satisfies Prisma.ExamArchiveTopicViewRevisionWhereInput };
}

async function topicMarksFilter(scope: Awaited<ReturnType<typeof examArchiveTopicScope>>, min?: number, max?: number): Promise<Prisma.ExamArchiveQuestionWhereInput> {
  if (min === undefined && max === undefined) return {};
  const rows = await db().examArchiveTopicViewRevision.findMany({ where: scope.viewWhere,
    select: { questionId: true, topicId: true, revision: true, sectionKey: true, marks: true } });
  const ids = [...new Set(rows.map(row => row.questionId))];
  const matching = ids.filter(id => {
    const view = chooseArchiveTopicView(rows.filter(row => row.questionId === id), scope.topic.id)!;
    return (min === undefined || view.marks >= min) && (max === undefined || view.marks <= max);
  });
  const marks = { gte: min, lte: max };
  return ids.length ? { OR: [{ id: { in: matching } }, { id: { notIn: ids }, marks }] } : { marks };
}

export async function examArchiveTopic(access: ExamArchiveAccess, rawId: string, input: unknown = {}) {
  const id = examArchiveId(rawId);
  const filters = archiveTopicFilters.parse(input);
  ensure(filters.minMarks === undefined || filters.maxMarks === undefined || filters.minMarks <= filters.maxMarks, 400, "INVALID_MARKS_RANGE");
  const [scope, totals] = await Promise.all([examArchiveTopicScope(access, id), examArchiveCounts()]);
  const { topic } = scope;
  const exams = filters.activity !== "practice";
  const pageSize = 30;
  const page = filters.page ?? 1;
  const paperFilter: Prisma.ExamArchivePaperWhereInput = {
    syllabus: topic.syllabus,
    ...(filters.paper ? { OR: [{ id: filters.paper }, { paperCode: filters.paper }] } : {}),
    year: filters.year,
    session: filters.session,
  };
  const where: Prisma.ExamArchiveQuestionWhereInput = {
    syllabus: topic.syllabus, AND: [scope.where, exams ? await topicMarksFilter(scope, filters.minMarks, filters.maxMarks) : {}], papers: { some: { paper: paperFilter } },
    difficulty: filters.difficulty, questionType: filters.type,
  };
  const counts = archiveQuestionCounts(totals, topic);
  const hasFilters = Object.entries(filters).some(([key, value]) => key !== "page" && key !== "originalPage" && key !== "activity" && value !== undefined);
  const [total, questions, originalQuestions] = await Promise.all([
    exams && hasFilters ? db().examArchiveQuestion.count({ where }) : counts.exam,
    !exams ? [] : db().examArchiveQuestion.findMany({
      where, select: {
        ...listedQuestionSelect,
        topicViewRevisions: { where: scope.viewWhere, orderBy: { revision: "desc" }, select: {
          topicId: true, revision: true, sectionKey: true, marks: true,
        } },
        papers: { where: { paper: paperFilter }, select: { number: true, paper: { select: paperSelect } }, orderBy: { paper: { year: "desc" } }, take: 1 },
      }, orderBy: { id: "asc" }, skip: (page - 1) * pageSize, take: pageSize,
    }),
    examArchiveOriginals(topic, filters.originalPage, counts.practice, filters.activity !== "exam"),
  ]);
  await logExamArchiveAccess(access, "TOPIC_READ", id);
  return {
    topic, total, page, pageSize, originalQuestions,
    questions: questions.map(question => ({ ...questionSummary(access, question, question.papers[0]?.paper, question.papers[0]?.number),
      marks: chooseArchiveTopicView(question.topicViewRevisions, topic.id)?.marks ?? question.marks })),
  };
}

const questionDetailsSelect = {
  ...listedQuestionSelect,
  supportRevisions: { orderBy: { revision: "desc" }, take: 1, select: {
    sourceHash: true, contentHash: true, statementHtml: true, answerHtml: true, hintHtml: true, solutionHtml: true, markSchemeHtml: true, review: true,
  } },
  topics: { select: { topic: { select: { id: true, title: true, syllabus: true } } } },
  papers: { select: { number: true, paper: { select: paperSelect } }, orderBy: { paper: { year: "desc" } } },
  sources: { select: { sourceKey: true, printedPart: true }, orderBy: { sourceKey: "asc" } },
} satisfies Prisma.ExamArchiveQuestionSelect;
type QuestionDetails = Prisma.ExamArchiveQuestionGetPayload<{ select: typeof questionDetailsSelect }>;

function scopeQuestionDetails<T extends QuestionDetails>(access: ExamArchiveAccess, question: T) {
  const papers = question.papers.filter(row => row.paper.syllabus === question.syllabus);
  ensure(papers.length, 404, "NOT_FOUND");
  return {
    question, rights: archiveContentRights(access, question),
    summary: questionSummary(access, question, papers[0]?.paper, papers[0]?.number),
    topics: question.topics.filter(row => row.topic.syllabus === question.syllabus).map(({ topic }) => ({ id: topic.id, title: topic.title })),
    papers: papers.map(({ paper, number }) => ({
      id: paper.id, syllabus: paper.syllabus, year: paper.year, session: paper.session, paperCode: paper.paperCode, number,
      officialUrl: officialExamUrl(paper.officialUrl), markSchemeUrl: officialExamUrl(paper.markSchemeUrl),
    })),
  };
}

const topicViewSelect = {
  id: true, questionId: true, topicId: true, revision: true, sourceHash: true, supportHash: true, sectionKey: true, marks: true,
  statementHtml: true, answerHtml: true, hintHtml: true, solutionHtml: true, markSchemeHtml: true,
} satisfies Prisma.ExamArchiveTopicViewRevisionSelect;

export async function lookupExamArchiveQuestion(access: ExamArchiveAccess, rawId: string, rawTopicId?: string | null) {
  const scope = rawTopicId ? await examArchiveTopicScope(access, rawTopicId) : null;
  const question = await db().examArchiveQuestion.findFirst({
    where: { id: examArchiveId(rawId), syllabus: { in: access.syllabuses }, ...(scope?.where ?? {}) },
    select: { ...questionDetailsSelect, topicViewRevisions: { where: scope?.viewWhere ?? {},
      orderBy: { revision: "desc" }, select: topicViewSelect } },
  });
  ensure(question, 404, "NOT_FOUND");
  return scopeQuestionDetails(access, question);
}

export async function lookupExamArchiveQuestionCards(access: ExamArchiveAccess, ids: string[], rawTopicId?: string | null) {
  const scope = rawTopicId ? await examArchiveTopicScope(access, rawTopicId) : null;
  const questions = await db().examArchiveQuestion.findMany({
    where: { id: { in: ids }, syllabus: { in: access.syllabuses }, ...(scope?.where ?? {}) },
    select: {
      ...questionDetailsSelect,
      topicViewRevisions: { where: scope?.viewWhere ?? {},
        orderBy: { revision: "desc" }, select: topicViewSelect },
      internalContent: { select: {
        questionId: true, statementHtml: true, images: true, markSchemes: true,
        solutionHtml: true, solutionImages: true,
        statementExcerpt: true, markSchemeExcerpt: true,
      } },
    },
  });
  ensure(questions.length === ids.length, 404, "NOT_FOUND");
  return questions.map(question => scopeQuestionDetails(access, question));
}
