"use client";

import { useEffect, useState } from "react";
import type { CourseReaderData, ReaderChapter } from "@/lib/course-reader-model";
import { stageSevenChapterNumbers, stageSevenLessonNumbers, symmetryLessonId, symmetrySections } from "@/lib/stage-seven-navigation";
import { Button, Input } from "./controls";
import { useLocale } from "./ui";
import styles from "./stage-seven-navigation.module.css";

function matches(query: string, words: string) {
  return query.split(/\s+/).every(word => words.toLowerCase().includes(word));
}

export function StageSevenLessons({ reader, chapterOnly, prefix }: { reader: CourseReaderData; chapterOnly: boolean; prefix: string }) {
  const { t } = useLocale();
  const [query, setQuery] = useState("");
  const saved = query.trim().toLowerCase();
  const storageKey = "arena.stage7.contents." + prefix + (chapterOnly ? reader.chapterId : "course");
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(storageKey);
      if (!raw) return;
      const { query, expanded, y } = JSON.parse(raw) as { query: string; expanded: string[]; y: number };
      // eslint-disable-next-line react-hooks/set-state-in-effect -- Restore the directory after returning from a lesson.
      setQuery(query);
      const frame = requestAnimationFrame(() => {
        for (const row of document.querySelectorAll<HTMLDetailsElement>("[data-stage-seven-chapter]")) {
          row.open = expanded.includes(row.dataset.stageSevenChapter!);
        }
        window.scrollTo({ top: y, behavior: "instant" });
      });
      return () => cancelAnimationFrame(frame);
    } catch { /* The directory works without session storage. */ }
  }, [storageKey]);
  function remember() {
    try {
      const expanded = Array.from(document.querySelectorAll<HTMLDetailsElement>("[data-stage-seven-chapter][open]"), row => row.dataset.stageSevenChapter);
      sessionStorage.setItem(storageKey, JSON.stringify({ query, expanded, y: window.scrollY }));
    } catch { /* State restoration is optional. */ }
  }
  const chapterLabel = (chapter: ReaderChapter) => [
    [t("Глава", "Chapter"), stageSevenChapterNumbers.get(chapter.id)].filter(Boolean).join(" "),
    chapter.title,
  ].join(" · ");
  const chapterQuery = /^(?:(?:chapter|глава)\s+)?(\d+)$/.exec(saved)?.[1];
  const chapters = reader.chapters.filter(chapter => !chapterOnly || chapter.id === reader.chapterId).flatMap(chapter => {
    const number = stageSevenChapterNumbers.get(chapter.id);
    if (chapterQuery && chapterQuery !== number) return [];
    const wholeChapter = !saved || !!chapterQuery || matches(saved, chapterLabel(chapter));
    const lessons = wholeChapter ? chapter.lessons : chapter.lessons.filter(lesson => matches(saved,
      (stageSevenLessonNumbers.get(lesson.id) ?? "") + " " + lesson.title +
      (lesson.id === symmetryLessonId ? " symmetry симметрия оси симметрии rotational symmetry" : "")));
    return lessons.length ? [{ chapter, lessons }] : [];
  });

  return <div className={styles.directory} data-stage-seven-lessons>
    {!chapterOnly && <label className={styles.search}>
      {t("Найти урок по названию или номеру", "Find a lesson by name or number")}
      <Input type="search" value={query} onChange={event => setQuery(event.target.value)}
        placeholder={t("Например, Symmetry или 3.1", "e.g. Symmetry or 3.1")} />
    </label>}
    {saved && <p role="status" className={styles.searchStatus}>{chapters.length
      ? t("Найдено уроков", "Lessons found") + " · " + chapters.reduce((total, item) => total + item.lessons.length, 0)
      : t("Уроки не найдены.", "No matching lessons.")}{" "}
      <Button variant="text" onClick={() => setQuery("")}>{t("Показать все главы", "Show all chapters")}</Button>
    </p>}
    {chapters.map(({ chapter, lessons }) => {
      const list = <ul className={styles.lessons}>{lessons.map(lesson => {
        const href = prefix + lesson.href;
        const number = stageSevenLessonNumbers.get(lesson.id);
        return <li key={lesson.id}>
          <a className={styles.lessonTitle} href={href + "#notes"} onClick={remember}>{number && <span>{number}</span>}{lesson.title}</a>
          <div className={styles.actions}>
            <a className="ui-button ui-button--primary" href={href + "#practice"} onClick={remember}>{t("Практика", "Practice")}</a>
            <a className="ui-button ui-button--text" href={href + "#notes"} onClick={remember}>{t("Конспект", "Notes")}</a>
            <a className="ui-button ui-button--text" href={href + "#challenge"} onClick={remember}>{t("Задачи", "Exam")}</a>
          </div>
          {saved && lesson.id === symmetryLessonId && <div className={styles.actions}>
            {symmetrySections.slice(1).map(section => <a className="ui-button ui-button--text" key={section.id} href={href + "#" + section.id} onClick={remember}>{t(section.ru, section.en)}</a>)}
          </div>}
        </li>;
      })}</ul>;
      return chapterOnly ? <section className="card" key={chapter.id}>{list}</section>
        : <details key={chapter.id + (saved ? ":results" : "")} open={saved ? true : undefined} className={styles.chapter} data-stage-seven-chapter={chapter.id}>
          <summary>{chapterLabel(chapter)}</summary>
          {list}
          <a className="ui-button ui-button--text" href={prefix + chapter.href} onClick={remember}>{t("Страница главы", "Chapter overview")} →</a>
        </details>;
    })}
  </div>;
}
