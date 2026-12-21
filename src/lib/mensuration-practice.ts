import { visibleLessonWhere } from "./content-access";
import { contentPackage, packageTopic } from "./content-package-content";
import { db } from "./prisma";
import { publicLearningTopic } from "./public-learning-topic";
import { questionSummary, questionsForTopic, squarePublicQuestion, usesWrittenPractice } from "./square-content";
import { visibleSquareMappings } from "./square-learning";
import { investigations } from "./number-investigations";
import { practiceChapter } from "./practice-chapters";
import { igcsePaperFilter, igcsePaperNumbers, restrictedPaperPractice, type QuadraticTopic } from "./square-model";

type Query = Record<string, string | string[] | undefined>;
type Paper = typeof igcsePaperNumbers[number];

export function practiceSelection(query: Query) {
  const entry=practiceChapter(query.chapter ?? "mensuration");
  if (!entry) return null;
  const topic = query.topic ?? entry.topic;
  const sharedInterest = entry.slug==="number-money" && (topic==="simple-interest" || topic==="compound-interest");
  const defaultPaper = sharedInterest ? 0 : entry.paper;
  const paper = igcsePaperNumbers.find(n => String(n) === (query.paper ?? String(defaultPaper)));
  const mode = query.mode ?? "short";
  if ((query.course !== undefined && query.course !== "0580") ||
      (defaultPaper ? !paper : query.paper !== undefined) ||
      typeof topic !== "string" || !/^[a-z-]{1,40}$/.test(topic) ||
      (mode !== "short" && mode !== "written") ||
      (query.item !== undefined && (typeof query.item !== "string" || !query.item || query.item.length > 80)) ||
      query.source !== undefined || query.taskId !== undefined || query.legacyLesson !== undefined) return null;
  return { topic, paper, mode, item: query.item };
}

// Only summaries and one sanitised prompt leave the server. No teaching blocks,
// answers, assignment IDs or historical versions are needed for this route.
export function practiceSet(topic: QuadraticTopic, visible: ReadonlyMap<string, string>, paper: Paper | undefined, written: boolean, item?: string) {
  const entry=practiceChapter(topic.packageKey?.replace(/^0580-/,""));
  if (!entry || topic.packageKey!=="0580-"+entry.slug) return null;
  if (!!igcsePaperFilter(topic) !== (paper!==undefined)) return null;
  const restriction = restrictedPaperPractice(topic);
  if (restriction && (!paper || !restriction.papers.includes(paper))) return null;
  const questions = questionsForTopic(topic.key, topic.version)
    .filter(q => visible.has(q.id) && (!q.paperNumbers || paper && q.paperNumbers.includes(paper)) && usesWrittenPractice(q) === written)
    .map(questionSummary);
  // Begin the cones pilot with the audited short sequence. Keep all earlier
  // questions available exactly once, without reordering the lesson itself.
  const start = questions.findIndex(q => q.uid === "M4U-0580-PKG34-10-Q001");
  if (start > 0) questions.push(...questions.splice(0, start));
  const selected = item === undefined ? questions[0] : questions.find(q => q.uid === item);
  if (!selected) return null;
  const initial = squarePublicQuestion(topic, selected.uid, paper);
  return initial ? { topic, questions, initial } : null;
}

export async function standalonePractice(query: Query) {
  const selection = practiceSelection(query);
  if (!selection) return null;
  // Anchor to the installed, fingerprint-checked release before resolving any
  // user input. A query cannot select a different package or a draft revision.
  const entry=practiceChapter(query.chapter ?? "mensuration")!;
  const chapter="0580-"+entry.slug;
  const anchor = await publicLearningTopic(entry.anchor);
  if (anchor?.packageKey !== chapter || !!igcsePaperFilter(anchor)!==!!entry.paper) return null;
  const pack = contentPackage(chapter, anchor.version);
  const lessons = await db().lesson.findMany({
    where: { id: { in: pack.lessons.map(l => l.id) }, archivedAt: null, ...visibleLessonWhere(null) },
    select: { id: true },
  });
  const publicIds = new Set(lessons.map(l => l.id));
  const topics = pack.lessons.filter(l => publicIds.has(l.id)).map(l => {
    const topic = packageTopic(l.id, anchor.version)!;
    return { key: l.key, title: l.title, papers: igcsePaperFilter(topic) ? restrictedPaperPractice(topic)?.papers ?? igcsePaperNumbers : [] };
  });
  const selected = topics.find(t => t.key === selection.topic);
  if (!selected) return null;
  const lesson=pack.lessons.find(l=>l.key===selected.key)!;
  const topic = packageTopic(lesson.id, anchor.version)!;
  const set = (selection.paper ? selected.papers.includes(selection.paper) : !selected.papers.length)
    ? practiceSet(topic, await visibleSquareMappings(null, topic), selection.paper, selection.mode === "written", selection.item)
    : null;
  return { topics, selection:{...selection, chapter:entry.slug, tier:investigations[lesson.id]?.tier ?? "Core & Extended"}, set };
}

export type PracticeData = Awaited<ReturnType<typeof standalonePractice>>;
