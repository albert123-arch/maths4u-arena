import { courseLabel, searchDiscovery, type DiscoveryItem } from "./discovery-model";
import { findLessons, libraryChapters, type LessonLink } from "./interactive-lessons";
import { publicLessonFor } from "./public-lesson";

export type TopicResult = {
  title: string; href: string; course?: string; chapter?: string; section?: string;
  start?: string; practice?: string;
};

// Use the same public reader identity as the book. Several lessons can lead to
// one topic, and a shared Pure 2 lesson must keep its own navigation URL.
const reader = (lesson: LessonLink) => lesson.practice.split("#")[0];
const primary = new Map<string, LessonLink>();
for (const { chapter } of libraryChapters) for (const lesson of chapter.lessons) {
  if (!lesson.sourcePath && !primary.has(reader(lesson))) primary.set(reader(lesson), lesson);
}

function topicLinks(href: string, lesson?: LessonLink, quickPractice?: string) {
  const id = href.split("/").at(-1)!;
  const extra = !lesson && id.startsWith("igcse-0580-") ? publicLessonFor(id) : undefined;
  const start = id === "igcse-0580-mensuration-cones" ? href + "#present-cone-cover"
    : lesson?.start ?? (extra ? extra.path + "#" + extra.anchor + "/60" : undefined);
  const practice = quickPractice ?? (lesson || extra ? href + "#practice" : undefined);
  return { start, practice };
}

export function findTopics(items: DiscoveryItem[], input: string, restricted = false, lang: "en" | "ru" = "en"): TopicResult[] {
  const query = input.slice(0, 120).trim().replace(/^(?:practice|practise|lesson)\s+/i, "");
  if (!query || !items.length || !/[\p{L}\p{N}]/u.test(query)) return [];
  const text = query.replace(/\b(?:yr|year|grade|y|stage)\s*([789])\b/gi, "stage $1")
    .replace(/\badd\s*maths\b/gi,"0606").replace(/\bfurther\s*maths\b/gi,"9231");
  const paper = text.toLowerCase().match(/\b(fp[12]|p[123]|s[12]|m1|fs|fm)\b/)?.[1];
  const stage = text.match(/\bstage ([789])\b/i)?.[1];
  // Punctuation is meaningful in lesson numbers and decimals. The general
  // catalogue search folds it away and would match unrelated IDs.
  const numbered = /(?:^|[\s,·:])(?:\d+\.[a-z0-9]+|ch(?:apter)?\.?\s*\d+)(?:[\s,·:]|$)/i.test(text);
  const catalogue = numbered && lang === "en" ? [] : searchDiscovery(items, text).filter(item => {
    if (stage && item.courseSlug !== "maths4u-0862-stage-" + stage) return false;
    if (!paper) return true;
    const slug = paper === "fm" ? "mechanics" : paper === "fs" ? "statistics" : paper;
    return item.courseSlug.endsWith("-" + slug);
  });
  const topics = new Map(items.filter(i => i.kind === "topic").map(i => [i.href, i]));
  const courses: TopicResult[] = [], matches: TopicResult[] = [], related: TopicResult[] = [];
  const titles = text.toLowerCase().replace(/\b(?:stage [789]|0862|0580|0606|9709|9231|fp[12]|p[123]|s[12]|m1|fs|fm)\b/g, "")
    .split(/[\s,·:]+/).filter(Boolean);
  const represented = new Set<string>();
  const books = lang === "en" ? findLessons(query) : [];
  for (const { book, chapter, lessons } of books) for (const lesson of lessons) {
    const href = reader(lesson), topic = topics.get(href);
    // Only P2/S2 have standalone public readers outside the course catalogue.
    if (!topic && (restricted || !href.startsWith("/lessons/9709/"))) continue;
    const row = { title: lesson.name, course: book.code + " · " + book.title, chapter: chapter.title,
      section: lesson.section, href, ...topicLinks(href, lesson, topic?.quickPractice) };
    const direct = numbered || titles.every(word => lesson.name.toLowerCase().includes(word));
    (direct ? matches : related).push(row);
    represented.add(href);
  }
  const readings: TopicResult[] = [];
  for (const item of catalogue) {
    const title = lang === "ru" ? item.ru : item.title;
    if (item.kind === "course") {
      courses.push({ title: courseLabel(item.courseSlug, title), href: item.href });
    } else if (!represented.has(item.href)) {
      const links = lang === "en" ? topicLinks(item.href, primary.get(item.href), item.quickPractice) : {};
      readings.push({ title, href: item.href, course: courseLabel(item.courseSlug, lang === "ru" ? item.courseRu : item.course),
        chapter: lang === "ru" ? item.chapterRu : item.chapter, ...links });
    }
  }
  return [...courses, ...matches, ...readings, ...related];
}
