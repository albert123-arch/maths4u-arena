import { visibleLessonWhere } from "./content-access";
import { contentPackage, packageTopic } from "./content-package-content";
import { db } from "./prisma";
import { publicLearningTopic } from "./public-learning-topic";
import { questionSummary, questionsForTopic, squarePublicQuestion, usesWrittenPractice } from "./square-content";
import { visibleSquareMappings } from "./square-learning";
import { igcsePaperFilter, igcsePaperNumbers, restrictedPaperPractice, type QuadraticTopic } from "./square-model";

type Query = Record<string, string | string[] | undefined>;
type Paper = typeof igcsePaperNumbers[number];
const chapter = "0580-mensuration";
const prefix = "igcse-0580-mensuration-";

export function practiceSelection(query: Query) {
  const topic = query.topic ?? "cones";
  const paper = igcsePaperNumbers.find(n => String(n) === (query.paper ?? "1"));
  const mode = query.mode ?? "short";
  if ((query.course !== undefined && query.course !== "0580") ||
      (query.chapter !== undefined && query.chapter !== "mensuration") ||
      typeof topic !== "string" || !/^[a-z-]{1,40}$/.test(topic) ||
      !paper || (mode !== "short" && mode !== "written") ||
      (query.item !== undefined && (typeof query.item !== "string" || !query.item || query.item.length > 80)) ||
      query.source !== undefined || query.taskId !== undefined || query.legacyLesson !== undefined) return null;
  return { topic, paper, mode, item: query.item };
}

// Only summaries and one sanitised prompt leave the server. No teaching blocks,
// answers, assignment IDs or historical versions are needed for this route.
export function practiceSet(topic: QuadraticTopic, visible: ReadonlyMap<string, string>, paper: Paper, written: boolean, item?: string) {
  if (topic.packageKey !== chapter || !igcsePaperFilter(topic)) return null;
  const restriction = restrictedPaperPractice(topic);
  if (restriction && !restriction.papers.includes(paper)) return null;
  const questions = questionsForTopic(topic.key, topic.version)
    .filter(q => visible.has(q.id) && (!q.paperNumbers || q.paperNumbers.includes(paper)) && usesWrittenPractice(q) === written)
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

export async function mensurationPractice(query: Query) {
  const selection = practiceSelection(query);
  if (!selection) return null;
  // Anchor to the installed, fingerprint-checked release before resolving any
  // user input. A query cannot select a different package or a draft revision.
  const anchor = await publicLearningTopic(prefix + "cones");
  if (anchor?.packageKey !== chapter || !igcsePaperFilter(anchor)) return null;
  const pack = contentPackage(chapter, anchor.version);
  const lessons = await db().lesson.findMany({
    where: { id: { in: pack.lessons.map(l => l.id) }, archivedAt: null, ...visibleLessonWhere(null) },
    select: { id: true },
  });
  const publicIds = new Set(lessons.map(l => l.id));
  const topics = pack.lessons.filter(l => publicIds.has(l.id)).map(l => {
    const topic = packageTopic(l.id, anchor.version)!;
    return { key: l.key, title: l.title, papers: restrictedPaperPractice(topic)?.papers ?? igcsePaperNumbers };
  });
  const selected = topics.find(t => t.key === selection.topic);
  if (!selected) return null;
  const topic = packageTopic(prefix + selected.key, anchor.version)!;
  const set = selected.papers.includes(selection.paper)
    ? practiceSet(topic, await visibleSquareMappings(null, topic), selection.paper, selection.mode === "written", selection.item)
    : null;
  return { topics, selection, set };
}

export type MensurationPractice = Awaited<ReturnType<typeof mensurationPractice>>;
