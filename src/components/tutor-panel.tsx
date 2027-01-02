"use client";

import { useEffect, useRef, useState } from "react";
import type { PilotItem } from "@/lib/tutor-coach";
import { api } from "./ui";
import { Text } from "./public-number/text";
import s from "./tutor-pilot.module.css";

const actions = {
  explain: "Explain this concept", hint: "Give me a hint", example: "Show a similar example",
  step: "Check my working", mistake: "Explain my mistake",
};
type Action = keyof typeof actions;
type Reply = { assisted: boolean; text: string; remaining?: number };

export default function TutorPanel({ item }: { item: PilotItem }) {
  const [step, select] = useState("unsure");
  const [busy, setBusy] = useState(false);
  const [reply, setReply] = useState<Reply>();
  const pending = useRef<AbortController | null>(null);
  const panel = useRef<HTMLDetailsElement>(null);
  useEffect(() => () => pending.current?.abort(), []);

  async function ask(action: Action) {
    if (pending.current || reply?.remaining === 0) return;
    const controller = new AbortController();
    pending.current = controller;
    const timer = setTimeout(() => controller.abort(), 22000);
    setBusy(true);
    setReply(undefined);
    try {
      const { uid, surface, version, ticket } = item;
      const result = await api<Reply>("tutor/pilot", "POST", {
        uid, surface, version, ticket, request: crypto.randomUUID(), action,
        ...(action === "step" || action === "mistake" ? { step } : {}),
      }, "same-origin", controller.signal);
      setReply(result);
    } catch {
      setReply({ assisted: false, text: "Tutor help is unavailable. Use Hint or ask your teacher." });
    } finally {
      clearTimeout(timer);
      pending.current = null;
      setBusy(false);
    }
  }
  function button(action: Action) {
    return <button type="button" disabled={busy || reply?.remaining === 0} onClick={() => ask(action)}>{actions[action]}</button>;
  }

  return <details className={s.panel} ref={panel} data-nosnippet="">
    <summary>Ask tutor <small>{item.mode === "openai" ? "AI · OpenAI" : "Local simulation"}</small></summary>
    <p>{item.mode === "openai"
      ? "AI selects a reviewed hint from the question and your chosen step. It can make mistakes. Your typed answer and notes stay here."
      : "Choose one step. Your answer and notes stay here. AI is off."} Please tell your teacher if a hint looks wrong.</p>
    <div className={s.row}>{button("explain")}{button("hint")}{button("example")}</div>
    <label>Which step did you take?
      <select value={step} disabled={busy || reply?.remaining === 0} onChange={e => { select(e.target.value); setReply(undefined); }}>
        <option value="unsure">I am not sure yet</option>
        {item.steps.map(option => <option key={option.id} value={option.id}>{option.label}</option>)}
      </select>
    </label>
    <div className={s.row}>{button("step")}{button("mistake")}</div>
    <div role="status" aria-live="polite">
      {busy && "Checking…"}
      {reply && <div className={s.reply}>
        <strong>{reply.assisted ? "Tutor · Assisted step" : "Tutor unavailable"}</strong>
        <p><Text value={reply.text}/></p>
        {reply.remaining !== undefined && <small>{reply.remaining
          ? reply.remaining + " more " + (reply.remaining === 1 ? "request" : "requests") + " for this question across Lessons and Practice."
          : "No more tutor requests for this question. Hint and Check are still available."}</small>}
      </div>}
    </div>
    <button type="button" onClick={() => {
      if (!panel.current) return;
      panel.current.open = false;
      panel.current.previousElementSibling?.querySelector<HTMLInputElement>("input")?.focus();
    }}>Back to my answer</button>
  </details>;
}
