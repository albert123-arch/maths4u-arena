"use client";

import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { localDestination } from "@/lib/auth-navigation";
import type { ClassroomDeck, ClassroomQuestion, ClassroomSlide, ClassroomSolution } from "@/lib/classroom-presentation-model";
import type { TeacherPreviewQuestion, TeacherPreviewResource } from "@/lib/teacher-task-preview-model";
import { useBoardDisplay } from "./board-display";
import { Button, ButtonLink } from "./controls";
import { FullQuestion } from "./full-question";
import { StudyExplorer } from "./study-explorer";
import { ErrorNotice, Loading, MaterialAsset, MathContent, useResource } from "./ui";
import styles from "./classroom-board.module.css";

const lessonEndpoint = (id: string) => `teaching/topics/${encodeURIComponent(id)}/classroom`;
const taskEndpoint = (question: ClassroomQuestion, resource: "question" | "solution") =>
  `teacher/tasks/${encodeURIComponent(question.taskId)}/preview?` + new URLSearchParams({ versionId: question.versionId, resource });

function ClassroomExit({ back, onExit }: { back: string; onExit?: () => void }) {
  // Restore the destination's query and fragment in a fresh document as fullscreen closes.
  return <a className="ui-button ui-button--outline button secondary" href={back} onClick={onExit}>Exit classroom</a>;
}

export function ClassroomBoard({ lessonId }: { lessonId?: string }) {
  const params = useSearchParams(), taskId = params.get("taskId"), versionId = params.get("versionId");
  const url = lessonId ? lessonEndpoint(lessonId) : "teaching/classroom/selection?" +
    new URLSearchParams({ ...(taskId && { taskId }), ...(versionId && { versionId }) });
  const { data, error, isLoading, refresh } = useResource<ClassroomDeck>(url);
  const requestedBack = localDestination(params.get("back"));
  const back = requestedBack && /^\/(?:ru\/)?(?:courses\/|library(?:[?#]|$)|teacher\/works\/new(?:[?#]|$))/.test(requestedBack)
    ? requestedBack : data?.back ?? "/courses";
  if (!data || isLoading || error) return <div className="smart-board">
    <header className="board-toolbar"><ClassroomExit back={back} /></header>
    <div className={styles.status}>{error ? <><ErrorNotice error={error} /><Button className="secondary" onClick={refresh}>Retry</Button></> : <Loading />}</div>
  </div>;
  return <ClassroomPlayer key={url + ":" + data.lesson?.version} deck={data} back={back} />;
}

function ClassroomPlayer({ deck, back }: { deck: ClassroomDeck; back: string }) {
  const { root, fullscreen, fullscreenError, toggleFullscreen, exitFullscreen } = useBoardDisplay();
  const stage = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0), [revealed, setRevealed] = useState<string>();
  const slide = deck.slides[index], next = deck.slides[index + 1];

  function go(position: number, reveal = false) {
    if (position === index || !deck.slides[position]) return;
    setIndex(position);
    setRevealed(reveal ? deck.slides[position].id : undefined);
  }

  const keys = useEffectEvent((event: KeyboardEvent) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      event.target instanceof Element && event.target.closest("input, select, textarea, [contenteditable], [role=slider]")) return;
    const direction = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
    if (!direction) return;
    event.preventDefault();
    go(index + direction);
  });
  useEffect(() => {
    document.addEventListener("keydown", keys);
    return () => document.removeEventListener("keydown", keys);
  }, []);
  useLayoutEffect(() => {
    stage.current?.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [index]);

  return <div className={`smart-board ${styles.board}`} ref={root} aria-label="Classroom Mode" data-classroom>
    <header className={`board-toolbar ${styles.toolbar}`}>
      <div className={styles.boardHeading}>
        <h1>{deck.title}</h1>
        {deck.minutes && <p>Suggested lesson time {deck.minutes} minutes</p>}
      </div>
      <nav aria-label="Classroom controls" className={styles.controls}>
        <Button className="secondary" aria-keyshortcuts="ArrowLeft" onClick={() => go(index - 1)} disabled={index === 0}>Previous</Button>
        <Button className="secondary" aria-keyshortcuts="ArrowRight" onClick={() => go(index + 1)} disabled={!next}>Next</Button>
        <Button className="secondary" onClick={() => void toggleFullscreen()}>{fullscreen ? "Exit fullscreen" : "Fullscreen"}</Button>
        <ClassroomExit back={back} onExit={() => void exitFullscreen()} />
      </nav>
    </header>
    {fullscreenError && <p className="board-notice" role="status">Browser fullscreen is unavailable. Classroom Mode is filling the window.</p>}
    <section className={`board-stage ${styles.stage}`} aria-labelledby="classroom-slide-title" ref={stage} tabIndex={0}>
      <div className={styles.slide} key={slide.id} data-classroom-slide={slide.kind}>
        <header className={styles.slideHeading}>
          <p className={styles.slideCount} aria-live="polite">Slide {index + 1} of {deck.slides.length}{slide.minutes ? ` · ${slide.minutes} min` : ""}</p>
          <h2 id="classroom-slide-title">{slide.title}</h2>
          {slide.note && <p>{slide.note}</p>}
        </header>
        <SlideContent slide={slide} lesson={deck.lesson} revealed={revealed === slide.id} reveal={() => setRevealed(slide.id)} />
        {slide.kind !== "solution" && next?.kind === "solution" &&
          <Button variant="primary" onClick={() => go(index + 1, true)}>Reveal solution</Button>}
      </div>
    </section>
  </div>;
}

function SlideContent({ slide, lesson, revealed, reveal }: {
  slide: ClassroomSlide; lesson?: ClassroomDeck["lesson"]; revealed: boolean; reveal: () => void;
}) {
  if (slide.kind === "explorer") return <StudyExplorer block={slide.block} />;
  if (slide.kind === "solution") return revealed
    ? <SolutionContent source={slide.source} lesson={lesson} />
    : <Button variant="primary" onClick={reveal}>Reveal solution</Button>;
  if (slide.kind === "question") return <>
    <QuestionContent question={slide.question} />
    {slide.href && <ButtonLink href={slide.href} target="_blank" rel="noopener">Open homework question</ButtonLink>}
  </>;
  return <>
    {!!slide.html && <MathContent html={slide.html} />}
    {slide.figure && <figure>
      {/* The approved SVG is served directly so its vectors remain sharp on a projector. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={slide.figure.src} alt={slide.figure.alt} width={slide.figure.width} height={slide.figure.height} />
      <figcaption><MathContent html={slide.figure.caption} /></figcaption>
    </figure>}
    {slide.options?.map((field, index) => <section key={index} aria-label={field.label}>
      <ol type="A">{field.choices.map((choice, i) => <li key={i}><MathContent html={choice} /></li>)}</ol>
    </section>)}
    {slide.href && <ButtonLink href={slide.href} target="_blank" rel="noopener">Open lesson practice</ButtonLink>}
  </>;
}

function QuestionContent({ question }: { question: ClassroomQuestion }) {
  const { data, error, refresh } = useResource<TeacherPreviewQuestion>(taskEndpoint(question, "question"));
  if (error) return <><ErrorNotice error={error} /><Button onClick={refresh}>Retry</Button></>;
  return data ? <FullQuestion question={data} /> : <Loading />;
}

function SolutionContent({ source, lesson }: { source: ClassroomSolution; lesson?: ClassroomDeck["lesson"] }) {
  const url = source.kind === "question" ? taskEndpoint(source.question, "solution") : lesson ?
    lessonEndpoint(lesson.id) + "?" + new URLSearchParams({ version: lesson.version, kind: source.kind, ref: source.ref }) : null;
  const { data, error, refresh } = useResource<TeacherPreviewResource>(url);
  if (error) return <><ErrorNotice error={error} /><Button onClick={refresh}>Retry</Button></>;
  if (!data) return <Loading />;
  if (!data.html && !data.assets.length) return <p>This question has no published worked solution.</p>;
  return <><MathContent html={data.html} />{data.assets.filter(asset => !asset.embedded).map(asset => <MaterialAsset key={asset.id} asset={asset} />)}</>;
}
