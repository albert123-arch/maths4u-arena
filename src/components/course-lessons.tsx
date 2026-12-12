"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import type { courseCatalog } from "@/lib/catalog";
import { stageSevenChapterNumbers, stageSevenLessonNumbers, stageSevenMatch, stageSevenSlug, symmetryLessonId, symmetrySections } from "@/lib/stage-seven-navigation";
import { practiceAddress } from "@/lib/lesson-address";
import { Button, Input } from "./controls";
import { useLocale } from "./ui";
import styles from "./stage-seven-navigation.module.css";

function matches(query: string, words: string) {
  return query.split(/\s+/).every(word => words.toLowerCase().includes(word));
}

type Course = Awaited<ReturnType<typeof courseCatalog>>[number];
const subscribeToHydration = () => () => {};

export function CourseLessons({ course, chapterId, prefix }: { course: Course; chapterId?: string; prefix: string }) {
  const { t: translate } = useLocale();
  const stageSeven = course.slug === stageSevenSlug;
  const t = stageSeven ? (_ru: string, en: string) => en : translate;
  const ready = useSyncExternalStore(subscribeToHydration, () => true, () => false);
  const [query, setQuery] = useState("");
  const saved = query.trim().toLowerCase().replace(stageSeven ? /^lesson\s+/ : /^урок\s+|^lesson\s+/, "").replace(/(\d)\s*,\s*(\d)/, "$1.$2");
  const storageKey = "arena.contents." + prefix + "/" + course.slug + "/" + (chapterId ?? "");
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(storageKey);
      if (!raw) return;
      const { query, expanded, y } = JSON.parse(raw) as { query: string; expanded: string[]; y: number };
      // eslint-disable-next-line react-hooks/set-state-in-effect -- Restore the directory after returning from a lesson.
      setQuery(query);
      const frame = requestAnimationFrame(() => {
        for (const row of document.querySelectorAll<HTMLDetailsElement>("[data-course-chapter]")) {
          row.open = !!query.trim() || expanded.includes(row.dataset.courseChapter!);
        }
        window.scrollTo({ top: y, behavior: "instant" });
      });
      return () => cancelAnimationFrame(frame);
    } catch { /* The directory works without session storage. */ }
  }, [storageKey]);
  function remember() {
    try {
      const expanded = Array.from(document.querySelectorAll<HTMLDetailsElement>("[data-course-chapter][open]"), row => row.dataset.courseChapter);
      sessionStorage.setItem(storageKey, JSON.stringify({ query, expanded, y: window.scrollY }));
    } catch { /* State restoration is optional. */ }
  }
  const numbered = course.chapters.map((chapter, index) => {
    const number = stageSevenChapterNumbers.get(chapter.id) ?? String(index + 1);
    return { chapter, number, lessons: chapter.topics.map((lesson, lessonIndex) => ({
      ...lesson, number: stageSevenLessonNumbers.get(lesson.id) ?? `${number}.${lessonIndex + 1}`,
    })) };
  });
  const chapterQuery = (stageSeven ? /^(?:chapter\s+)?(\d+)$/ : /^(?:(?:chapter|глава)\s+)?(\d+)$/).exec(saved)?.[1];
  const byNumber = /^\d+\.\d+$/.test(saved);
  const chapters = numbered.filter(row => !chapterId || saved || row.chapter.id === chapterId).flatMap(({ chapter, number, lessons }) => {
    const label = `${t("Глава", "Chapter")} ${number} · ${chapter.title}`;
    if (chapterQuery && chapterQuery !== number) return [];
    const wholeChapter = !saved || !!chapterQuery || (stageSeven ? saved === chapter.title.toLowerCase() : matches(saved, label));
    const matching = lessons.flatMap(lesson => {
      const match = stageSeven && saved && !byNumber && !chapterQuery
        ? stageSevenMatch(saved, lesson.title, lesson.searchTopics ?? []) : undefined;
      if (!wholeChapter && !match && !(byNumber ? lesson.number === saved : matches(saved, lesson.number + " " + lesson.title))) return [];
      return [{ ...lesson, chapterPath: chapter.path, rank: match?.rank ?? 4, topic: match?.topic }];
    });
    return matching.length ? [{ chapter, label, lessons: matching }] : [];
  });

  const courseUrl = prefix + "/courses/" + course.slug;
  // Rank topic hits across chapters, so a partial match in an earlier chapter
  // cannot push an exact match in a later chapter down the list.
  const results = stageSeven && saved && !chapterQuery && !byNumber
    ? chapters.flatMap(group => group.lessons).sort((a, b) => a.rank - b.rank) : undefined;
  function lessonRow(lesson: (typeof chapters)[number]["lessons"][number]) {
    const href = courseUrl + "/topics/" + lesson.id;
    const topic = lesson.topic;
    return <li key={lesson.id}>
      <a className={styles.lessonTitle} href={href + "#notes"} onClick={remember}><span>{lesson.number}</span>{lesson.title}</a>
      {topic && <div className={styles.topic}>
        <a href={href + "#" + topic.section} onClick={remember}>{topic.label}</a>
        {topic.uid && <a className="ui-button ui-button--primary" href={practiceAddress(href, topic.uid)}
          onClick={remember} aria-label={"Try a question on " + topic.label}>Try a question →</a>}
      </div>}
      <div className={styles.actions}>
        <a className={"ui-button " + (topic?.uid ? "ui-button--outline" : "ui-button--primary")} href={practiceAddress(href)} onClick={remember}>{t("Практика", "Practice")}</a>
        <a className="ui-button ui-button--text" href={href + "#notes"} onClick={remember}>{t("Конспект", "Notes")}</a>
        {lesson.questionCounts.WRITTEN > 0 && <a className="ui-button ui-button--text"
          href={href + (lesson.chapterPath && !prefix ? "#challenge" : "?mode=WRITTEN#practice")} onClick={remember}>
          {t("Письменные задачи", "Written questions")}</a>}
      </div>
      {saved && lesson.id === symmetryLessonId && <div className={styles.actions}>
        {symmetrySections.slice(1).filter(section => section.id !== topic?.section).map(section => <a className="ui-button ui-button--text" key={section.id} href={href + "#" + section.id} onClick={remember}>{section.en}</a>)}
      </div>}
    </li>;
  }

  const first = chapters.flatMap(row => row.lessons).find(l => l.count > 0);
  return <div className={styles.directory} data-course-lessons data-stage-seven-lessons={stageSeven || undefined}>
    {first && !saved && !prefix && <a className="ui-button ui-button--primary"
      href={practiceAddress(courseUrl + "/topics/" + first.id)} onClick={remember}>
      Start practice · {first.number} {first.title}
    </a>}
    <label className={styles.search}>
      {stageSeven ? "Find a lesson or topic" : t("Найти урок по названию или номеру", "Find a lesson by name or number")}
      <Input type="search" value={query} disabled={!ready} onChange={event => setQuery(event.target.value)}
        onKeyDown={event => { if (stageSeven && event.key === "Escape") setQuery(""); }}
        placeholder={stageSeven ? "Try 3.1, HCF or median" : t("Название или 3.1", "Lesson name or 3.1")} />
    </label>
    {saved && <p role="status" className={styles.searchStatus}>{chapters.length
      ? t("Найдено уроков", "Lessons found") + " · " + chapters.reduce((total, item) => total + item.lessons.length, 0)
      : t("Уроки не найдены.", "No matching lessons.")}{" "}
      <Button variant="text" onClick={() => setQuery("")}>{t("Сбросить поиск", "Clear search")}</Button>
    </p>}
    {results?.length ? <ul className={styles.results}>{results.map(lessonRow)}</ul> : chapters.map(({ chapter, label, lessons }) => {
      const list = <ul className={styles.lessons}>{lessons.map(lessonRow)}</ul>;
      return chapterId && !saved ? <section className="card" key={chapter.id}>{list}</section>
        : <details key={chapter.id + (saved ? ":results" : "")} open={saved ? true : undefined} className={styles.chapter} data-course-chapter={chapter.id} data-stage-seven-chapter={stageSevenChapterNumbers.has(chapter.id) ? chapter.id : undefined}>
          <summary>{label}</summary>
          {list}
          <a className="ui-button ui-button--text" href={chapter.path && !prefix ? chapter.path : courseUrl + "?chapter=" + encodeURIComponent(chapter.id)} onClick={remember}>{t("Страница главы", "Chapter overview")} →</a>
        </details>;
    })}
  </div>;
}
