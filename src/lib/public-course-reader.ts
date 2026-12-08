import { db } from "./prisma";
import { hierarchyTaskWhere } from "./content-access";
import type { PublicChapter } from "./public-chapters";
import { localized } from "./content";
import { courseLabel } from "./discovery-model";
import { displayTitle } from "./public-presentation";
import type { CourseReaderData } from "./course-reader-model";

export const mechanicsReaderSlug = "maths4u-9231-mechanics";

export async function publicCourseReader(
  slug: string, published: PublicChapter[], selection: { chapterId?: string; lessonId?: string },
): Promise<CourseReaderData | undefined> {
  const course = await db().course.findFirst({
    where: { slug, published: true, archivedAt: null, featureKey: null },
    select: {
      texts: { select: { locale: true, title: true } },
      topics: {
        orderBy: [{ position: "asc" }, { id: "asc" }],
        select: {
          id: true, texts: { select: { locale: true, title: true } },
          lessons: {
            where: { archivedAt: null, tasks: { some: { task: { ...hierarchyTaskWhere(null), featureKey: null, versions: { some: {} } } } } },
            orderBy: [{ position: "asc" }, { id: "asc" }],
            select: { id: true, versions: {
              take: 1, orderBy: { number: "desc" },
              select: { texts: { select: { locale: true, title: true } } },
            } },
          },
        },
      },
    },
  });
  if (!course) return;
  const href = "/courses/" + slug;
  const chapters = course.topics.flatMap(topic => {
    const chapter = published.find(item => item.chapterId === topic.id);
    const lessons = topic.lessons.flatMap(lesson => {
      const texts = lesson.versions[0]?.texts;
      if (!texts?.length) return [];
      const title = chapter?.lessons.find(item => item.id === lesson.id)?.title ?? displayTitle(localized(texts, "en").title);
      return [{ id: lesson.id, title, href: href + "/topics/" + lesson.id }];
    });
    if (!lessons.length) return [];
    return [{
      id: topic.id, lessons,
      title: chapter?.chapterTitle ?? displayTitle(localized(topic.texts, "en").title),
      href: chapter?.chapterPath ?? href + "?chapter=" + encodeURIComponent(topic.id),
    }];
  });
  const active = selection.lessonId
    ? chapters.find(chapter => chapter.lessons.some(lesson => lesson.id === selection.lessonId))
    : chapters.find(chapter => chapter.id === selection.chapterId) ?? chapters[0];
  if (!active) return;
  return { slug, href, title: courseLabel(slug, localized(course.texts, "en").title), chapters, chapterId: active.id, lessonId: selection.lessonId };
}
