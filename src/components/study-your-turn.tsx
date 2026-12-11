"use client";

import { useId, useRef, useState } from "react";
import { answerFormat } from "@/lib/square-presentation";
import type { StudyCheck, StudyCheckpoint, StudyCheckResult } from "@/lib/study-lesson-model";
import { Button, Input } from "./controls";
import { MatrixInput } from "./matrix-input";
import { MixedNumberInput } from "./mixed-number-input";
import { checkpointAnchor, type StudySessionState } from "./study-checkpoint-progress";
import { api, MathContent } from "./ui";
import { useView } from "./view-state";
import styles from "./lesson-study.module.css";

type RecordCheckpoint = (checkpoint: StudyCheckpoint) => void;

export function YourTurn({ check, lessonId, onCheckpoint, session, supplementary = false }: { check: StudyCheck; lessonId: string; onCheckpoint?: RecordCheckpoint; session: StudySessionState; supplementary?: boolean }) {
  const id = useId(), lens = useView();
  const [solution, setSolution] = useState<string | null>(null);
  const [solutionOpen, setSolutionOpen] = useState(false);
  const [loadingSolution, setLoadingSolution] = useState(false);
  const [solutionFailed, setSolutionFailed] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [hint, setHint] = useState(false);
  const [helpUsed, setHelpUsed] = useState(false);
  const attempt = useRef<{ signature: string; key: string }>(null);
  const [result, setResult] = useState<StudyCheckResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const preview = lens?.mode === "USER";
  const { fields } = check;
  const simple = fields.length === 1 && !["choice", "matrix"].includes(fields[0].type) && !fields[0].mixedNumber;
  const complete = fields.every(field => answers[field.key]?.trim());
  const next = result?.status === "correct" && !helpUsed
    ? check.followUp?.independent : helpUsed || result?.status === "retry" ? check.followUp?.retry : undefined;
  const actions = <>
    <Button variant="primary" disabled={busy || preview || session === "loading" || !complete} type="submit">{busy ? "Checking…" : session === "loading" ? "Preparing check…" : "Check"}</Button>
    <Button type="button" aria-expanded={hint} aria-controls={id + "-hint"} onClick={() => { if (!hint) setHelpUsed(true); setHint(!hint); }}>Hint</Button>
    {check.solutionAvailable && (hint || result) && <Button type="button" disabled={loadingSolution || busy || preview}
      aria-expanded={solutionOpen} aria-controls={id + "-solution"} onClick={async () => {
        if (solutionOpen) { setSolutionOpen(false); return; }
        setHelpUsed(true);
        if (solution !== null) { setSolutionOpen(true); return; }
        setLoadingSolution(true); setSolutionFailed(false);
        try {
          const help = await api<{ html: string }>("learning/study-solution", "POST", { lessonId, id: check.id }, session === "device" ? "omit" : "same-origin");
          setSolution(help.html); setSolutionOpen(true);
        } catch { setSolutionFailed(true); }
        finally { setLoadingSolution(false); }
      }}>{loadingSolution ? "Loading solution…" : "Worked solution"}</Button>}
  </>;
  function change(key: string, value: string) {
    if (check.followUp && result?.status === "retry" && answers[key] !== value) setHelpUsed(true);
    setAnswers(current => ({ ...current, [key]: value }));
    setResult(null);
    setFailed(false);
  }
  function restart() {
    setAnswers({});
    setHint(false);
    setSolutionOpen(false);
    setSolutionFailed(false);
    setHelpUsed(false);
    setResult(null);
    attempt.current = null;
  }
  return <form id={checkpointAnchor(check.id)} className={styles.yourTurn} aria-label={(check.title ?? fields[0].label) + " quick check"} data-study-check={check.id}
    onSubmit={async event => {
      event.preventDefault();
      if (busy || preview || session === "loading" || !complete) return;
      setBusy(true);
      setFailed(false);
      try {
        const values = fields.length === 1 ? { answer: answers[fields[0].key] } : { answers };
        const signature = JSON.stringify([fields.map(field => answers[field.key]), helpUsed]);
        if (onCheckpoint && attempt.current?.signature !== signature) attempt.current = { signature, key: crypto.randomUUID() };
        const recording = onCheckpoint && attempt.current ? { event: { key: attempt.current.key, helpUsed } } : {};
        const checked = await api<StudyCheckResult>("learning/study-check", "POST", { lessonId, id: check.id, ...values, ...recording }, session === "device" ? "omit" : "same-origin");
        setResult(checked);
        if (checked.checkpoint) onCheckpoint?.(checked.checkpoint);
      } catch {
        setFailed(true);
      } finally {
        setBusy(false);
      }
    }}>
    {(!supplementary || check.title) && <h3>{check.title ?? "Your turn"}</h3>}
    <MathContent html={check.prompt} />
    <noscript><p>Work out your answer on paper. Enable JavaScript to check it here.</p></noscript>
    {fields.map(field => {
      const fieldId = id + "-" + field.key;
      const format = answerFormat(field);
      const label = field.labelHtml ? <span dangerouslySetInnerHTML={{ __html: field.labelHtml }} /> : field.label.replace(/([=<>≤≥]\s*)-(?=\d)/g, "$1−");
      if (field.options) return <fieldset key={field.key} className={styles.checkChoices}>
        <legend>{label}</legend>
        {Object.entries(field.options).map(([value, html]) => <label key={value}>
          <Input type="radio" name={fieldId} value={value} checked={answers[field.key] === value}
            disabled={busy || preview} onChange={() => change(field.key, value)} />
          <MathContent html={html} />
        </label>)}
      </fieldset>;
      if (field.type === "matrix" && field.rows && field.columns) return <div key={field.key}>
        <MatrixInput label={field.label} rows={field.rows} columns={field.columns} columnLabels={field.geometry ? (field.geometry === "line" ? ["Position", "Direction"] : ["Position", "First direction", "Second direction"]) : undefined} value={answers[field.key] ?? ""}
          readOnly={busy || preview} describedBy={fieldId + "-format " + id + "-result"}
          invalid={result ? result.status !== "correct" : undefined} onChange={value=>change(field.key,value)} />
        <p className={styles.format} id={fieldId + "-format"}>{format.en}</p>
      </div>;
      if (field.mixedNumber) return <div key={field.key}>
        <MixedNumberInput label={field.label} value={answers[field.key] ?? ""} readOnly={busy || preview}
          describedBy={fieldId + "-format " + id + "-result"} invalid={result ? result.status !== "correct" : undefined}
          onChange={value => change(field.key, value)} />
        <p className={styles.format} id={fieldId + "-format"}>{format.en}</p>
      </div>;
      return <div key={field.key}>
        <label htmlFor={fieldId}>{label}</label>
        <div className={simple ? styles.answerRow : styles.studyInput}>
          <Input id={fieldId} value={answers[field.key] ?? ""} readOnly={busy || preview} required maxLength={400}
            autoComplete="off" spellCheck={false} placeholder={field.inverseAngle ? "Exact value" : format.placeholder}
            aria-describedby={fieldId + "-format " + id + "-result"}
            aria-invalid={simple && result ? result.status !== "correct" : undefined}
            onChange={event => change(field.key, event.target.value)} />
          {simple && actions}
        </div>
        <p className={styles.format} id={fieldId + "-format"}>{field.inverseAngle
          ? (field.type === "set" ? "Give all exact angles. You can type asin, acos or atan." : "Give the exact angle. You can type asin, acos or atan.")
          : format.en}</p>
      </div>;
    })}
    {!simple && <div className={styles.actions}>{actions}</div>}
    <div className={styles.hint} id={id + "-hint"} hidden={!hint}>{hint && <MathContent html={check.hint} />}</div>
    {check.solutionAvailable && <div className={styles.hint} id={id + "-solution"} hidden={!solutionOpen}>
      <strong>Worked solution</strong>
      <p>Compare every step with your own working. Then try a fresh practice question without help.</p>
      {solution !== null && <MathContent html={solution} />}
    </div>}
    {solutionFailed && <p role="alert">The worked solution could not be loaded. Try again.</p>}
    <div id={id + "-result"} aria-live="polite">
      {result && <div className={styles.checkResult} data-status={result.status}>
        <strong>{result.status === "correct" ? "Correct" : result.status === "format" ? "Check the format" : "Try again"}</strong>
        <MathContent html={result.feedback} />
        {result.checkpoint && (!result.checkpoint.correct || result.checkpoint.helpUsed) && <p><a href="#review">See this checkpoint in Review →</a></p>}
        {result.checkpoint?.helpUsed && !check.followUp?.retry && <Button type="button" disabled={loadingSolution} onClick={restart}>Start a new attempt</Button>}
      </div>}
      {next && <p><a href={next.href}>{next.title} →</a></p>}
      {failed && <p className={styles.checkResult} data-status="retry">The answer could not be checked. Try again.</p>}
    </div>
  </form>;
}
