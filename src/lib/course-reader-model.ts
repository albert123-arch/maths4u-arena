export type ReaderLesson = { id: string; title: string; href: string };
export type ReaderChapter = { id: string; title: string; href: string; lessons: ReaderLesson[] };
export type CourseReaderData = {
  slug: string;
  title: string;
  href: string;
  chapters: ReaderChapter[];
  chapterId: string;
  lessonId?: string;
};
