"use client";

import { useEffect, useRef, useState } from "react";
import type { FurtherAction, FurtherSource, FurtherTicket } from "@/lib/tutor-further-model";
import { api } from "./ui";
import { Text } from "./public-number/text";
import s from "./tutor-pilot.module.css";

type Reply = { assisted: boolean; text: string; remaining?: number };
const labels = { hint: "Give me a hint", concept: "Explain the concept", check: "How can I check?", example: "Show a worked example" };

export function useFurtherTicket(source: FurtherSource | null) {
  const key = source && JSON.stringify(source);
  const [result, set] = useState<{key:string; value: FurtherTicket | null}>();
  useEffect(() => {
    if (!key) return;
    const controller = new AbortController();
    api<FurtherTicket | null>("tutor/further/open", "POST", JSON.parse(key), "same-origin", controller.signal)
      .then(value => { if (!controller.signal.aborted) set({key, value}); })
      .catch(() => { if (!controller.signal.aborted) set({key, value:null}); });
    return () => controller.abort();
  }, [key]);
  return result?.key === key ? result?.value : undefined;
}

export function FurtherTutor({source, access, n}: {source: FurtherSource; access: FurtherTicket; n: number}) {
  const [answer, set] = useState<Reply>();
  const [busy, start] = useState(false);
  const pending = useRef<AbortController | null>(null);
  useEffect(() => () => pending.current?.abort(), []);
  const isDeck = source.kind === "lesson" || source.kind === "practice";
  async function ask(action: FurtherAction) {
    if (pending.current || answer?.remaining === 0) return;
    const controller = new AbortController();
    pending.current = controller;
    const timer = setTimeout(() => controller.abort(), 24000);
    start(true);
    set(undefined);
    try {
      set(await api<Reply>("tutor/further/ask", "POST",
        { source, n, ticket: access.ticket, action, request: crypto.randomUUID() }, "same-origin", controller.signal));
    } catch {
      set({assisted:false,text:"Tutor help is unavailable. Use the ordinary hint or try again later."});
    } finally {
      clearTimeout(timer);
      pending.current = null;
      start(false);
    }
  }
  return <details className={s.panel} data-nosnippet="">
    <summary>Ask tutor <small>{access.mode === "openai" ? "AI · OpenAI" : "Local simulation"}</small></summary>
    <p>Choose the help you need. The tutor selects a question to guide your next step.
      Your writing and answers stay out of the AI request.</p>
    <div className={s.row}>{(Object.keys(labels) as FurtherAction[]).map(action =>
      (isDeck || action === "hint" || action === "check") &&
      <button key={action} type="button" disabled={busy || answer?.remaining === 0}
        onClick={() => ask(action)}>{labels[action]}</button>)}</div>
    <div role="status" aria-live="polite">{busy && "Choosing a guiding question…"}
      {answer && <div className={s.reply}>
        <strong>{answer.assisted ? "Tutor · Assisted step" : "Tutor unavailable"}</strong>
        {answer.text.split("\n\n").map((piece,i) => <p key={i}><Text value={piece}/></p>)}
        {answer.remaining !== undefined && <small>{answer.remaining} more {answer.remaining === 1 ? "request" : "requests"} available for this question today.</small>}
      </div>}
    </div>
  </details>;
}

export function FurtherHelp({ source, n = 1 }: { source: FurtherSource; n?: number }) {
  // The bank can mount a whole page of collapsed questions at once. Only
  // request a ticket as an open question approaches the viewport.
  const anchor = useRef<HTMLDivElement>(null);
  const [seen, show] = useState(false);
  const lazy = source.kind === "bank";
  useEffect(() => {
    const node = anchor.current;
    if (!lazy || seen || !node) return;
    if (typeof IntersectionObserver === "undefined") {
      const timer = setTimeout(() => show(true), 0);
      return () => clearTimeout(timer);
    }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        show(true);
        observer.disconnect();
      }
    }, { rootMargin: "240px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, [lazy, seen]);
  const access = useFurtherTicket(!lazy || seen ? source : null);
  if (lazy && !seen) return <div ref={anchor} aria-hidden="true" style={{ height: 1 }}/>;
  return access ? <FurtherTutor key={access.ticket + n} source={source} access={access} n={n}/> : null;
}
