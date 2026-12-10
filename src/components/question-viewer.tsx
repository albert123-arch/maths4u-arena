"use client";

import { useRef, type ReactNode } from "react";
import { Button } from "./controls";
import styles from "./question-viewer.module.css";

export function QuestionViewer<T extends { uid: string }>({ questions, selected, onSelect, controls, children }: {
  questions: readonly T[];
  selected: T;
  onSelect: (uid: string) => void;
  controls?: ReactNode;
  children: (question: T, heading: string) => ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const index = questions.findIndex(question => question.uid === selected.uid);
  const previous = questions[index - 1], next = questions[index + 1];
  function navigate(question: T | undefined) {
    if (!question) return;
    onSelect(question.uid);
    root.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }
  return <div ref={root} className={styles.viewer} data-question-viewer data-question-id={selected.uid}>
    <nav aria-label="Question navigation" className={styles.numbers}>
      {questions.map((question, i) => <Button key={question.uid} variant="outline"
        aria-label={"Question " + (i + 1)} aria-current={i === index ? "step" : undefined}
        onClick={() => onSelect(question.uid)}>{i + 1}</Button>)}
    </nav>
    {controls && <div className={styles.controls}>{controls}</div>}
    {children(selected, "Question " + (index + 1))}
    <nav aria-label="Adjacent questions" className={styles.controls}>
      <Button variant="outline" disabled={!previous} onClick={() => navigate(previous)}>Previous question</Button>
      <Button variant="outline" disabled={!next} onClick={() => navigate(next)}>Next question</Button>
    </nav>
  </div>;
}
