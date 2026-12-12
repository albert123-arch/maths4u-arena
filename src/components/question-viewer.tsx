"use client";

import { useCallback, useLayoutEffect, useRef, useState, type ComponentType, type ReactNode } from "react";
import { questionBatchSize, type QuestionIndicator } from "@/lib/question-viewer-model";
import { Button } from "./controls";
import styles from "./question-viewer.module.css";

const symbols = { unattempted: "○", attempted: "•", correct: "✓", incorrect: "×", partial: "◐" };

type TextbookView<T> = { visible: readonly T[]; selected: string; active: ReactNode; onWork: (question: T) => void };

export function QuestionViewer<T extends { uid: string }, TextbookProps>({ questions, selected, onSelect, controls, indicators, resume, compact, textbook: Textbook, textbookProps, children }: {
  questions: readonly T[];
  selected: T;
  onSelect: (uid: string) => void;
  controls?: ReactNode;
  indicators: ReadonlyMap<string, QuestionIndicator & { saved?: boolean }>;
  resume?: string;
  compact?: boolean;
  textbook: ComponentType<TextbookProps & TextbookView<T>>;
  textbookProps: TextbookProps;
  children: (question: T, heading: string) => ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);
  const [all, setAll] = useState(false);
  const [limit, setLimit] = useState(questionBatchSize);
  const moveTo = useRef<string | null>(null);
  const index = questions.findIndex(question => question.uid === selected.uid);
  const previous = questions[index - 1], next = questions[index + 1];
  const resumeIndex = questions.findIndex(question => question.uid === resume);
  const heading = "Question " + (index + 1) + (compact ? " of " + questions.length : "");
  const active = children(selected, heading);

  const focusQuestion = useCallback(() => {
    const row = root.current?.querySelector<HTMLElement>("[data-current-exercise], [data-active-question]");
    row?.focus({ preventScroll: true });
    const target = all ? row : root.current;
    target?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [all]);

  function navigate(question: T | undefined, scroll = false) {
    if (!question) return;
    if (compact) {
      if (menu.current) menu.current.open = false;
      if (question.uid === selected.uid) focusQuestion();
      else moveTo.current = question.uid;
      onSelect(question.uid);
      return;
    }
    if (all && question.uid !== selected.uid) moveTo.current = question.uid;
    if (all && question.uid === selected.uid) {
      const row = root.current?.querySelector<HTMLElement>("[data-current-exercise]");
      row?.focus({ preventScroll: true });
      row?.scrollIntoView({ block: "start", behavior: "instant" });
    }
    onSelect(question.uid);
    if (scroll && !all) root.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }

  useLayoutEffect(() => {
    if (moveTo.current !== selected.uid) return;
    moveTo.current = null;
    if (compact) {
      focusQuestion();
      return;
    }
    const row = root.current?.querySelector<HTMLElement>("[data-current-exercise]");
    row?.focus({ preventScroll: true });
    row?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [selected.uid, compact, focusQuestion]);

  const navigation = <>
    <div role="group" aria-label="Question view" className={styles.controls}>
      <Button variant="outline" aria-pressed={!all} onClick={() => setAll(false)}>One at a time</Button>
      <Button variant="outline" aria-pressed={all} onClick={() => setAll(true)}>All questions</Button>
    </div>
    {resumeIndex >= 0 && resume !== selected.uid && <div>
      <Button variant="outline" onClick={() => navigate(questions[resumeIndex])}>Resume question {resumeIndex + 1}</Button>
    </div>}
    <nav aria-label="Question navigation" className={styles.numbers}>
      {questions.map((question, i) => {
        const status = indicators.get(question.uid);
        const label = "Question " + (i + 1) + (status ? " · " + status.label : "") + (status?.saved ? " · Saved" : "");
        return <Button key={question.uid} variant="outline" aria-label={label} title={label}
          aria-current={i === index ? "step" : undefined} onClick={() => navigate(question)}>
          {i + 1}
          {status && <span aria-hidden="true" className={styles.indicator}>{symbols[status.state]}{status.saved && " ★"}</span>}
        </Button>;
      })}
    </nav>
    {indicators.size > 0 && <p className={styles.legend}>○ Not attempted · • Attempted · ✓ Correct · × Incorrect · ◐ Partial · ★ Saved</p>}
  </>;
  return <div ref={root} className={styles.viewer} data-question-viewer data-question-id={selected.uid} data-compact={compact || undefined}>
    {compact ? <details ref={menu} className={styles.questionMenu} onKeyDown={event => {
      if (event.key !== "Escape" || !event.currentTarget.open) return;
      event.preventDefault();
      event.currentTarget.open = false;
      event.currentTarget.querySelector("summary")?.focus();
    }}>
      <summary>Questions <span>{index + 1} / {questions.length}</span></summary>
      <div>{navigation}</div>
    </details> : navigation}
    {!compact && indicators.has(selected.uid) && <p className={styles.legend} aria-live="polite">
      Question {index + 1} · {indicators.get(selected.uid)?.label}{indicators.get(selected.uid)?.saved && " · Saved"}
    </p>}
    {!compact && controls && <div className={styles.controls}>{controls}</div>}
    {all ? <>
      <Textbook {...textbookProps} visible={questions.slice(0, limit)} selected={selected.uid} active={active} onWork={question => navigate(question)} />
      {limit < questions.length && <div className={styles.controls}>
        <Button variant="outline" onClick={() => setLimit(value => value + questionBatchSize)}>Load more questions</Button>
        <span role="status">{Math.min(limit, questions.length)} of {questions.length} in sequence</span>
      </div>}
    </> : <>
      {compact ? <div data-active-question tabIndex={-1} role="group" aria-label={heading}>{active}</div> : active}
      <nav aria-label="Adjacent questions" className={styles.controls}>
        <Button variant="outline" disabled={!previous} onClick={() => navigate(previous, true)}>Previous question</Button>
        <Button variant="outline" disabled={!next} onClick={() => navigate(next, true)}>Next question</Button>
      </nav>
    </>}
    {compact && controls && <div className={styles.controls}>{controls}</div>}
  </div>;
}
