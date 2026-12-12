"use client";

import { useRef, useState, type MouseEvent } from "react";
import type { StudyLesson } from "@/lib/study-lesson-model";
import { Button } from "./controls";
import { MathContent } from "./ui";
import styles from "./lesson-study.module.css";

export function useLessonGlossary(words: StudyLesson["glossary"], id: string, inlineOnly = false) {
  const trigger = useRef<HTMLElement>(null), popup = useRef<HTMLDivElement>(null), closeButton = useRef<HTMLButtonElement>(null);
  const [term, setTerm] = useState<number | null>();
  const [fallback, setFallback] = useState(false);

  function show(index: number | null, from: HTMLElement) {
    const panel = popup.current;
    if (!panel) return;
    trigger.current = from;
    setTerm(index);
    if (typeof panel.showPopover === "function") {
      if (!panel.matches(":popover-open")) panel.showPopover();
      closeButton.current?.focus({ preventScroll: true });
    } else {
      setFallback(true);
      requestAnimationFrame(() => closeButton.current?.focus({ preventScroll: true }));
    }
  }

  function restoreFocus() {
    const active = document.activeElement;
    if (active === document.body || popup.current?.contains(active)) trigger.current?.focus({ preventScroll: true });
  }

  function close() {
    if (fallback) { setFallback(false); restoreFocus(); }
    else popup.current?.hidePopover();
  }

  function handleInlineClick(event: MouseEvent<HTMLElement>) {
    const button = event.target instanceof Element ? event.target.closest<HTMLButtonElement>("[data-glossary-term]") : null;
    if (!button) return;
    const index = Number(button.dataset.glossaryTerm);
    if (words[index]) show(index, button);
  }

  const selected = typeof term === "number" ? words[term] : null;
  const glossary = words.length > 0 && <>
    {!inlineOnly && <Button variant="outline" aria-haspopup="dialog" aria-controls={id} onClick={event => show(null, event.currentTarget)}>Lesson glossary</Button>}
    <div ref={popup} id={id} popover="auto" role="dialog" aria-labelledby={id + "-heading"} data-lesson-glossary-popup
      className={styles.glossaryPopup} data-fallback={fallback || undefined}
      onToggle={event => { if (event.newState === "closed") restoreFocus(); }}
      onKeyDown={event => { if (event.key === "Escape" && fallback) { event.stopPropagation(); close(); } }}>
      <div className={styles.glossaryHeader}>
        <strong id={id + "-heading"}>{selected?.term ?? "Lesson glossary"}</strong>
        <Button ref={closeButton} type="button" variant="outline" onClick={close}>Close glossary</Button>
      </div>
      {term !== undefined && (selected ? <MathContent html={selected.definition} /> : <dl className={styles.glossaryList}>
        {words.map(word => <div key={word.term}><dt>{word.term}</dt><dd><MathContent html={word.definition} /></dd></div>)}
      </dl>)}
    </div>
  </>;
  return { glossary, handleInlineClick };
}
