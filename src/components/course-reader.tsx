"use client";

import { practiceAddress } from "@/lib/lesson-address";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useContext, useId, useRef, useState, type ReactNode } from "react";
import type { CourseReaderData, ReaderChapter } from "@/lib/course-reader-model";
import { stageSevenChapterNumbers, stageSevenLessonNumbers, stageSevenSlug } from "@/lib/stage-seven-navigation";
import { ActionButton, ActorContext, api, useResource } from "./ui";
import { Button } from "./controls";
import styles from "./course-reader.module.css";
import { ReaderDisplayContext, useReaderDisplay } from "./reader-display";
import { CourseTools } from "./contextual-tools";
import { ChaptersButton, CloseSidebar } from "./lesson-toolbar";

function ChapterContents({ chapter, number, active, lessonId, onNavigate, stageSeven, practising, filter }: {
  chapter: ReaderChapter; number: string | number; active: boolean; lessonId?: string; onNavigate?: () => void; stageSeven: boolean; practising: boolean; filter: string;
}) {
  const [expanded, setExpanded] = useState(active);
  const rows = chapter.lessons.map((lesson, i) => ({
    ...lesson, number: (stageSeven && stageSevenLessonNumbers.get(lesson.id)) || number + "." + (i + 1),
  })).filter(lesson => !filter || (/^\d+(?:\.\d+)?$/.test(filter)
    ? filter === String(number) || filter === lesson.number
    : (lesson.title + " " + chapter.title).toLowerCase().includes(filter)));
  if (filter && !rows.length) return null;
  return <li>
    <details open={expanded || !!filter} onToggle={event => setExpanded(event.currentTarget.open)}>
      <summary data-active={active || undefined}>{number}. {chapter.title}</summary>
      {(expanded || !!filter) && <ul>
        <li><Link href={chapter.href} prefetch={false} aria-current={active && !lessonId ? "page" : undefined} onNavigate={onNavigate}>Chapter overview</Link></li>
        {rows.map(lesson => <li key={lesson.id}>
          <Link href={practising ? practiceAddress(lesson.href) : lesson.href} prefetch={false} aria-current={lesson.id === lessonId ? "page" : undefined} onNavigate={onNavigate}>
            {lesson.number} {lesson.title}
          </Link>
          <a className={styles.practice} href={practiceAddress(lesson.href)} onClick={onNavigate}>Practice {lesson.number}</a>
        </li>)}
      </ul>}
    </details>
  </li>;
}

export function CourseContents({ reader, onNavigate }: { reader: CourseReaderData; onNavigate?: () => void }) {
  const stageSeven = reader.slug === stageSevenSlug;
  const [query, setQuery] = useState("");
  const [practising, setPractising] = useState(false);
  useEffect(() => {
    const sync = () => setPractising(location.hash === "#practice");
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, [reader.lessonId]);
  return <nav aria-label="Course contents" className={styles.contents}>
    <input type="search" className={styles.find} value={query} onChange={e => setQuery(e.target.value)}
      aria-label="Search contents" placeholder="Lesson number or title" />
    <ol>{reader.chapters.map((chapter, index) =>
      <ChapterContents key={chapter.id} chapter={chapter} number={(stageSeven && stageSevenChapterNumbers.get(chapter.id)) || index + 1}
        filter={query.trim().toLowerCase()} practising={practising} active={reader.chapterId === chapter.id} stageSeven={stageSeven}
        lessonId={reader.lessonId} onNavigate={onNavigate} />)}</ol>
  </nav>;
}

export function StandaloneLessonReader({ children }: { children: ReactNode }) {
  const readingContent = useRef<HTMLDivElement>(null);
  const display = useReaderDisplay(true, readingContent, "standalone");
  return <div ref={readingContent} className={styles.reader} data-lesson-toolbar data-standalone
    data-reader-focus={display.focused || undefined} data-contents-hidden={display.hideContents || undefined}>
    <ReaderDisplayContext.Provider value={display}>{children}</ReaderDisplayContext.Provider>
  </div>;
}

export function CourseReader({ reader, children, lessonToolbar }: { reader: CourseReaderData; children: ReactNode; lessonToolbar?: boolean }) {
  const trigger = useRef<HTMLButtonElement>(null), drawer = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false), drawerId = useId();
  const readingContent = useRef<HTMLDivElement>(null);
  const pathname = usePathname(), params = useSearchParams();
  const stageSeven = reader.slug === stageSevenSlug;
  const directory = !reader.lessonId && pathname.replace(/^\/ru\//, "/") === reader.href && !params.has("chapter");
  const integrated = lessonToolbar && !!reader.lessonId;
  const display = useReaderDisplay(!!reader.lessonId || (stageSeven && !directory), readingContent, integrated || stageSeven ? "course" : undefined);
  const chapter = reader.chapters.find(item => item.id === reader.chapterId)!;
  const chapterLabel = stageSeven && stageSevenChapterNumbers.has(chapter.id)
    ? `Chapter ${stageSevenChapterNumbers.get(chapter.id)} · ${chapter.title}`
    : chapter.title;
  const lessons = reader.chapters.flatMap(item => item.lessons);
  const index = lessons.findIndex(lesson => lesson.id === reader.lessonId);
  const previous = index > 0 ? lessons[index - 1] : undefined;
  const next = index >= 0 ? lessons[index + 1] : undefined;
  const displayButtons = reader.lessonId && !integrated && <>
    <Button className={styles.desktopContentsButton} variant="outline" onClick={display.toggleContents}>
      {display.hideContents ? "Show contents" : "Hide menu"}
    </Button>
    <Button variant="outline" onClick={display.toggleFocus}>{display.focused ? "Exit focus" : "Focus mode"}</Button>
    <Button variant="outline" onClick={display.screen === "normal" ? display.enterFullscreen : display.exitFullscreen}>
      {display.screen === "normal" ? "Fullscreen" : "Exit fullscreen"}
    </Button>
    {display.screen === "fallback" && <span className={styles.displayNotice} role="status">Browser fullscreen is unavailable. Focus mode is active.</span>}
  </>;
  return <div className={styles.reader} data-course-reader data-reader-focus={display.focused || undefined} data-lesson-toolbar={integrated || undefined}
    data-contents-hidden={display.hideContents || undefined} data-stage-seven={stageSeven || undefined} data-directory={directory || undefined}>
    <aside className={styles.sidebar} id={display.contentsId}>
      <h2>Contents{(integrated || stageSeven && !directory) && <CloseSidebar display={display} />}</h2>
      <CourseContents reader={reader} />
    </aside>
    <div className={styles.reading}>
      <div className={styles.toolbar}>
        <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
          <Link href="/courses" prefetch={false}>Courses</Link>
          {!directory && <Link href={reader.href} prefetch={false}>{stageSeven ? "Stage 7" : reader.title}</Link>}
          {!directory && (reader.lessonId ? <Link href={chapter.href} prefetch={false}>{chapterLabel}</Link>
            : <span aria-current="page">{chapterLabel}</span>)}
        </nav>
        {stageSeven && !directory && !reader.lessonId && <ChaptersButton display={display} />}
        <Button className={styles.drawerButton} variant="outline" ref={trigger} aria-haspopup="dialog" aria-expanded={open} aria-controls={drawerId}
          onClick={() => { drawer.current?.showModal(); setOpen(true); }}>{reader.lessonId ? "Show contents" : "Contents"}</Button>
      </div>
      <dialog id={drawerId} ref={drawer} aria-label="Course contents" className={styles.drawer}
        onClose={() => { setOpen(false); trigger.current?.focus(); }}
        onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
        <div className={styles.drawerPanel}>
          <div className={styles.drawerHeader}><h2>Contents</h2><Button variant="outline" onClick={() => drawer.current?.close()}>Close</Button></div>
          {open && <CourseContents reader={reader} onNavigate={() => drawer.current?.close()} />}
        </div>
      </dialog>
      {displayButtons && <div className={styles.displayControls} role="group" aria-label="Reading display">{displayButtons}</div>}
      <div ref={readingContent}><ReaderDisplayContext.Provider value={reader.lessonId ? display : null}>{children}</ReaderDisplayContext.Provider></div>
      {(previous || next) && <nav className={styles.neighbours} aria-label="Lesson navigation">
        {previous && <Link href={previous.href} prefetch={false} rel="prev"><small>← Previous lesson</small>{previous.title}</Link>}
        {next && <Link href={next.href} prefetch={false} rel="next"><small>Next lesson →</small>{next.title}</Link>}
      </nav>}
    </div>
  </div>;
}

export function CourseReaderOverview({ reader }: { reader: CourseReaderData }) {
  const path = usePathname();
  const actor = useContext(ActorContext);
  const resource = useResource<{ id: string; followed: boolean }[]>(
    actor ? "catalog/courses?browse=public&slug=" + encodeURIComponent(reader.slug) : null,
  );
  const course = resource.data?.[0], chapter = reader.chapters.find(item => item.id === reader.chapterId)!;
  return <section className={styles.overview}>
    <h1>{reader.title}</h1>
    {course && <ActionButton secondary label={course.followed ? "Remove from my courses" : "Add to my courses"}
      action={() => api("learning/courses/" + course.id, "POST", { selected: !course.followed })} onDone={resource.refresh} />}
    {course && <CourseTools courseId={course.id} chapterId={path === chapter.href ? chapter.id : undefined} />}
    <h2>{chapter.title}</h2>
    <ol>{chapter.lessons.map(lesson => <li key={lesson.id}><Link href={lesson.href} prefetch={false}>{lesson.title}</Link></li>)}</ol>
  </section>;
}
