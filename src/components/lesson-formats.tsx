"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { api } from "./ui";
import { useView } from "./view-state";
import { Button, ButtonLink, Input, Select } from "./controls";
import styles from "./lesson-formats.module.css";

type FieldState = { value: string; busy?: boolean; result?: { correct: boolean; feedback: string }; error?: boolean };
type Step = readonly [key: string, title: string, start: number, end: number];
const subscribeToHydration = () => () => {};

// These prompts live in teaching examples only. No practice events or grade records.
export function useLessonCheck<Key extends string>(lessonId: string, prefix: string) {
  const [fields, setFields] = useState<Partial<Record<Key, FieldState>>>({});
  const requests = useRef(new Set<Key>());
  const readOnly = useView()?.mode === "USER";

  return function check(key: Key, label: string, placeholder: string) {
    const current = fields[key] ?? { value:"" };
    const put = (field: FieldState) => setFields(prev=>({...prev,[key]:field}));
    return <form className={styles.check} data-lesson-check={key} data-cone-check={prefix==="cone" ? key : undefined} onSubmit={async e=>{
      e.preventDefault();
      if (!current.value.trim() || readOnly || requests.current.has(key)) return;
      requests.current.add(key);
      put({value:current.value,busy:true});
      try {
        const result = await api<NonNullable<FieldState["result"]>>("learning/study-check","POST",{
          lessonId, id:prefix+"-pilot-"+key, answer:current.value,
        });
        put({value:current.value,result});
      } catch { put({value:current.value,error:true}); }
      finally { requests.current.delete(key); }
    }}>
      <label>{label}
        <Input required disabled={readOnly || current.busy} value={current.value} maxLength={100}
          autoComplete="off" spellCheck={false} placeholder={placeholder}
          onChange={e=>put({value:e.target.value})}/>
      </label>
      <Button type="submit" variant="primary" disabled={readOnly || current.busy || !current.value.trim()}>
        {current.busy ? "Checking…" : current.error ? "Retry" : "Check"}
      </Button>
      {current.error && <p role="alert">Could not check this answer. Your input is still here. Try again.</p>}
      {current.result && <p role="status" data-correct={current.result.correct}>{current.result.feedback}</p>}
    </form>;
  };
}

type FormatProps = {
  path: string;
  prefix: string;
  subject: string;
  title: string;
  outcome: string;
  reference: string;
  summaryHref?: string;
  steps: readonly Step[];
  renderStep: (index: number) => ReactNode;
  video?: { step: number; label: string; start: () => void };
};

export function LessonFormats({ path, prefix, subject, title, outcome, reference, steps, renderStep, video, summaryHref }: FormatProps) {
  const ready = useSyncExternalStore(subscribeToHydration, () => true, () => false);
  const [show, present] = useState(false);
  const [step, setStep] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const slide = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const ownsScreen = useRef(false);
  const [full, setFull] = useState(false);
  const [fallback, setFallback] = useState(false);

  const anchor = useCallback((i: number, presenting: boolean) => {
    return (presenting ? "present-" : "") + prefix + "-" + steps[i][0];
  }, [prefix,steps]);

  const go = useCallback((i: number, presenting = show) => {
    if (!steps[i]) return;
    const hash = "#" + anchor(i, presenting);
    if (presenting && !show) history.pushState(null, "", hash);
    else history.replaceState(null, "", hash);
    moved.current = true;
    setStep(i);
    present(presenting);
    if (i === step && show === presenting) {
      moved.current = false;
      if (show) slide.current?.scrollTo?.(0,0);
      else document.getElementById(anchor(i,false))?.scrollIntoView();
    }
  }, [anchor,show,step,steps]);

  useEffect(() => {
    function restore() {
      const hash = location.hash.slice(1);
      const showing = hash.startsWith("present-");
      const index = steps.findIndex((_,i) => anchor(i,showing) === hash);
      moved.current = index >= 0;
      present(showing && index >= 0);
      if (index >= 0) setStep(index);
    }
    function resize() {
      setFull(!!document.fullscreenElement);
      if (!document.fullscreenElement) ownsScreen.current = false;
    }
    restore();
    window.addEventListener("hashchange",restore);
    window.addEventListener("popstate",restore);
    document.addEventListener("fullscreenchange",resize);
    return () => {
      window.removeEventListener("hashchange",restore);
      window.removeEventListener("popstate",restore);
      document.removeEventListener("fullscreenchange",resize);
      if (ownsScreen.current && document.fullscreenElement) void document.exitFullscreen().catch(()=>{});
    };
  }, [anchor,steps]);

  useEffect(() => {
    const modal = dialog.current;
    if (show) {
      if (modal && !modal.hasAttribute("open")) {
        try { modal.showModal(); }
        catch {
          // Some classroom webviews lack native modal dialogs.
          modal.setAttribute("data-inline","");
          modal.setAttribute("open","");
        }
      }
      slide.current?.scrollTo?.(0,0);
      slide.current?.focus({preventScroll:true});
      if (modal?.hasAttribute("data-inline")) {
        // A disabled Check button can leave focus on the document.
        function exitInline(event: KeyboardEvent) {
          if (event.key !== "Escape") return;
          event.preventDefault();
          event.stopPropagation();
          go(step,false);
        }
        document.addEventListener("keydown",exitInline,true);
        return () => document.removeEventListener("keydown",exitInline,true);
      }
    } else {
      if (modal?.hasAttribute("data-inline")) {
        modal.removeAttribute("open");
        modal.removeAttribute("data-inline");
      } else modal?.close?.();
      if (ownsScreen.current && document.fullscreenElement) void document.exitFullscreen().catch(()=>{});
      ownsScreen.current = false;
      if (moved.current) {
        moved.current = false;
        const section = document.getElementById(anchor(step,false));
        section?.scrollIntoView({ block:"start", behavior:"instant" });
        section?.focus({preventScroll:true});
      }
    }
  }, [show,step,anchor,go]);

  async function fullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else { await document.documentElement.requestFullscreen(); ownsScreen.current = true; }
    } catch { setFallback(true); }
  }


  function card(i: number) {
    const [key,heading,start,end] = steps[i];
    return <section className={styles.card} id={anchor(i,show)} key={key} tabIndex={-1} aria-labelledby={prefix+"-title-"+key}
      onFocusCapture={()=>{ if (!show && i !== step) setStep(i); }}>
      <header className={styles.row}>
        <span className={styles.tag}>Step {i+1} · {start}–{end} min</span>
        {!show && <Button variant="text" onClick={()=>go(i,true)} aria-label={"Present step "+(i+1)}>Present from here →</Button>}
      </header>
      <h3 id={prefix+"-title-"+key}>{heading}</h3>
      {renderStep(i)}
    </section>;
  }

  const contents = <label className={styles.contents}>Contents
    <Select value={step} onChange={e=>go(+e.target.value)}>{steps.map(([key,name],i)=>
      <option value={i} key={key}>{i+1} · {name}</option>)}</Select>
  </label>;

  // Keep SSR content readable but wait for this lazy component's own event handlers.
  return <fieldset disabled={!ready} aria-label={title} className={styles.lesson} data-lesson-format={prefix}
    data-cone-lesson={prefix==="cone" ? "" : undefined} id={prefix+"-lesson"}>
    <header className={styles.top}>
      <div className={styles.row}>
        <span className={styles.tag}>{subject} · 60 min</span>
        <div className={styles.actions} role="group" aria-label="Lesson format">
          <Button aria-pressed={!show} onClick={()=>go(step,false)}>Read</Button>
          <Button aria-pressed={show} onClick={()=>go(step,true)}>Presentation</Button>
        </div>
      </div>
      <h2>{title}</h2>
      <p>{outcome}</p>
      {video && <Button variant="text" onClick={()=>{video.start(); go(video.step,false);}}>{video.label}</Button>}
      <div className={styles.row}>{contents}<a href={summaryHref ?? path+"?view="+prefix+"-summary"} target="_blank" rel="noreferrer">A4 summary ↗</a></div>
      <small>Work stays on this page as you switch formats. These checks do not count towards a grade.</small>
    </header>
    {!show && steps.map((_,i)=>card(i))}
    <dialog ref={dialog} className={styles.dialog} aria-label={prefix==="cone" ? "Cone presentation" : title+" presentation"}
      onCancel={e=>{e.preventDefault();go(step,false);}}
      onKeyDown={e=>{
        if (e.altKey || e.metaKey || e.ctrlKey || (e.target as Element).closest("input,textarea,select,video,[contenteditable]")) return;
        if (e.key==="ArrowRight" || e.key==="ArrowLeft") {
          e.preventDefault();e.stopPropagation();go(step+(e.key==="ArrowRight"?1:-1));
        }
      }}>
      {show && <>
        <header className={styles.bar}>
          <ButtonLink href="/" prefetch={false} variant="text">Home</ButtonLink>
          <Button onClick={()=>go(step,false)} title="Close presentation and return to reading"><span aria-hidden="true">× </span>Read</Button>
          {contents}
          <Button variant="text" onClick={fullscreen}>{full ? "Exit full screen" : "Full screen"}</Button>
        </header>
        <div className={styles.slide} ref={slide} tabIndex={-1}>
          {fallback && <p role="status">Full screen is unavailable. Continue in this window.</p>}
          {card(step)}
        </div>
        <footer className={styles.bar}>
          <Button disabled={!step} onClick={()=>go(step-1)}>Previous</Button>
          <span aria-live="polite">{step+1} / {steps.length}</span>
          {step+1<steps.length ? <Button variant="primary" onClick={()=>go(step+1)}>Next</Button>
            : <Button variant="primary" onClick={()=>go(step,false)}>Back to Read</Button>}
        </footer>
      </>}
    </dialog>
    <div className={styles.row}><h2>Reference · {reference}</h2><a href="#practice">Go to practice →</a></div>
  </fieldset>;
}
