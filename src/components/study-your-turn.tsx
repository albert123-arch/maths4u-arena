"use client";

import dynamic from "next/dynamic";
import { useContext, useEffect, useId, useRef, useState } from "react";
import { answerFormat } from "@/lib/square-presentation";
import type { StudyCheck, StudyCheckpoint, StudyCheckResult } from "@/lib/study-lesson-model";
import { Button, Input } from "./controls";
import { MatrixInput } from "./matrix-input";
import { MixedNumberInput } from "./mixed-number-input";
import { checkpointAnchor, type StudySessionState } from "./study-checkpoint-progress";
import { ActorContext, api, MathContent } from "./ui";
import { useView } from "./view-state";
import styles from "./lesson-study.module.css";

type RecordCheckpoint = (checkpoint: StudyCheckpoint) => void;
type CheckAnswers = Record<string, string>;
const FurtherLabAnswerPlot = dynamic(() => import("./further-lab-answer-plot"));
const SymmetryFigure = dynamic(() => import("./stage-seven-symmetry").then(module => module.SymmetryFigure));
const FractionChallenge = dynamic(() => import("./stage-seven-fractions").then(module => module.FractionChallenge));
const CupExplorer = dynamic(() => import("./stage-seven-fractions").then(module => module.CupExplorer));
const PuzzleWorkspace = dynamic(() => import("./stage-seven-puzzle").then(module => module.PuzzleWorkspace));
const ApplicationFigure = dynamic(() => import("./stage-seven-application"));

export function YourTurn({ check, lessonId, onCheckpoint, session, supplementary = false, teachingCopy=false }: { teachingCopy?:boolean; check: StudyCheck; lessonId: string; onCheckpoint?: RecordCheckpoint; session: StudySessionState; supplementary?: boolean }) {
  const id = useId(), lens = useView();
  const account = useContext(ActorContext);
  const [solution, setSolution] = useState<string | null>(null);
  const [solutionOpen, setSolutionOpen] = useState(false);
  const [loadingSolution, setLoadingSolution] = useState(false);
  const [solutionFailed, setSolutionFailed] = useState(false);
  const [answers, setAnswers] = useState<CheckAnswers>({});
  const [history, setHistory] = useState<CheckAnswers[]>([]);
  const [hint, setHint] = useState(false);
  const [helpUsed, setHelpUsed] = useState(false);
  const attempt = useRef<{ signature: string; key: string }>(null);
  const [result, setResult] = useState<StudyCheckResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const preview = lens?.mode === "USER";
  const { fields } = check;
  const workspace = check.workspace;
  const reasoning = /^(s7-apply|s[89]-transfer)-/.test(check.id);
  const symmetry = workspace?.kind === "symmetry" ? workspace : undefined;
  const fractions = workspace?.kind === "fractions" ? workspace : undefined;
  const puzzle = workspace?.kind === "puzzle" ? workspace.part : undefined;
  const customInputs = puzzle && ["table","chart","compare","outlier"].includes(puzzle);
  const visual = !!(symmetry || fractions || puzzle);
  const tiles = symmetry?.figure === "tiles";
  const reviewed = visual && (result?.status === "correct" || result?.status === "retry");
  const locked = busy || preview || ((visual || reasoning) && session === "loading");
  const comparison = useRef<HTMLDivElement>(null);
  const [restartCount, setRestartCount] = useState(0);
  const [activeModel, setActiveModel] = useState(false);
  useEffect(() => {
    if (reviewed) comparison.current?.scrollIntoView({ block: "start" });
  }, [reviewed, result]);
  const draftKey = workspace && !lens && session !== "loading"
    ? `maths4u.study-workspace.v1.${account?.id ?? "guest"}.${lessonId}.${check.id}` : undefined;
  const pointField = workspace?.kind === "points" ? fields.find(field => field.key === workspace.field) : undefined;
  const table = workspace?.kind === "table" ? workspace : undefined;
  useEffect(() => {
    if (!draftKey) return;
    let restored: CheckAnswers = {};
    try {
      const draft = JSON.parse(localStorage.getItem(draftKey) ?? "null");
      if (draft && typeof draft === "object") restored = Object.fromEntries(fields.flatMap(({key}) =>
        typeof draft[key] === "string" && draft[key].length<=400 ? [[key,draft[key]]] : []));
    } catch { /* An unavailable or invalid draft starts clean. */ }
    // The browser is the source of truth for drafts and is only accessible after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAnswers(restored);
    setHistory([]);
  }, [draftKey, fields]);

  function saveDraft(values: CheckAnswers) {
    setAnswers(values);
    if (draftKey) {
      try { localStorage.setItem(draftKey,JSON.stringify(values)); }
      catch { /* Checking remains available when browser storage is unavailable. */ }
    }
  }
  const simple = !visual && fields.length === 1 && !["choice", "matrix"].includes(fields[0].type) && !fields[0].mixedNumber;
  const complete = (puzzle !== "chart" && puzzle !== "outlier" || activeModel)
    && fields.every(field => answers[field.key]?.trim());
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
    if (reviewed) setHelpUsed(true);
    if (check.followUp && result?.status === "retry" && answers[key] !== value) setHelpUsed(true);
    if (workspace) setHistory(previous => [...previous.slice(-19), answers]);
    saveDraft({ ...answers, [key]: value });
    setResult(null);
    setFailed(false);
  }
  function restart() {
    if (puzzle) { setActiveModel(false); setRestartCount(n => n+1); }
    if (visual) setHistory([]);
    else if (workspace) setHistory(previous => [...previous.slice(-19), answers]);
    saveDraft({});
    setHint(false);
    setSolutionOpen(false);
    setSolutionFailed(false);
    setHelpUsed(false);
    setResult(null);
    attempt.current = null;
  }
  function undo() {
    const previous = history.at(-1);
    if (!previous) return;
    if (reviewed) setHelpUsed(true);
    saveDraft(previous);
    setHistory(history.slice(0,-1));
    setResult(null);
    setFailed(false);
  }
  const feedback = <div id={id + "-result"} aria-live="polite">
    {result && <div className={styles.checkResult} data-status={result.status}>
      <strong>{result.status === "correct" ? reasoning ? "Entries correct · Check your reasoning with a partner" : puzzle && ["compare","outlier","rethink"].includes(puzzle)
        ? "Calculations correct" : visual ? "Answer correct" : "Correct" : result.status === "format" ? "Check the format" : "Try again"}</strong>
      <MathContent html={result.feedback} />
      {result.checkpoint && (!result.checkpoint.correct || result.checkpoint.helpUsed) && <p><a href="#review">See this checkpoint in Review →</a></p>}
      {result.checkpoint?.helpUsed && !check.followUp?.retry && <Button type="button" disabled={loadingSolution} onClick={restart}>Start a new attempt</Button>}
    </div>}
    {next && <p><a href={next.href}>{next.title} →</a></p>}
    {failed && <p className={styles.checkResult} data-status="retry">The answer could not be checked. Try again.</p>}
  </div>;
  return <form id={teachingCopy?undefined:checkpointAnchor(check.id)} className={styles.yourTurn} aria-label={(check.title ?? fields[0].label) + " quick check"} data-study-check={teachingCopy?undefined:check.id}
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
    {check.id.startsWith("s7-apply-") && <ApplicationFigure name={check.id.slice(9)} checked={result?.status === "correct" || result?.status === "retry"} />}
    {puzzle && <PuzzleWorkspace key={(draftKey ?? "preview") + restartCount} part={puzzle} values={answers}
      participant={draftKey ? account?.id ?? "guest" : undefined} disabled={locked} change={change}
      activate={active => {setActiveModel(active); if (!active) setResult(null);}}
      correct={result?.status === "correct"} />}
    {visual && <div ref={comparison} className={styles.visualComparison}>
      {symmetry && <SymmetryFigure figure={symmetry.figure} reveal={reviewed}
        disabled={locked} value={answers.tiles ?? ""} change={value => change("tiles", value)} />}
      {fractions && <FractionChallenge figure={fractions.figure} reveal={reviewed} />}
      {tiles && result?.status === "retry" && <p>+ Add a mark. × Remove a mark.</p>}
      {feedback}
    </div>}
    <noscript><p>Work out your answer on paper. Enable JavaScript to check it here.</p></noscript>
    {table && <div className="table-wrap" tabIndex={0} role="region" aria-label="Editable results table">
      <table><thead><tr>{table.headings.map(heading=><th key={heading} scope="col">{heading}</th>)}</tr></thead>
        <tbody><tr><th scope="row">{table.row}</th>{table.fields.map(key => {
          const field = fields.find(item => item.key === key)!;
          return <td key={key}><Input aria-label={field.label} value={answers[key] ?? ""} required readOnly={busy || preview}
            className={styles.workspaceCell} maxLength={40} autoComplete="off" spellCheck={false}
            onChange={event => change(key,event.target.value)} /></td>;
        })}</tr></tbody>
      </table>
    </div>}
    {!tiles && !customInputs && fields.filter(field=>!table?.fields.includes(field.key) && !(puzzle==="scale" && field.key==="axis")).map(field => {
      const fieldId = id + "-" + field.key;
      const format = answerFormat(field);
      const label = field.labelHtml ? <span dangerouslySetInnerHTML={{ __html: field.labelHtml }} /> : field.label.replace(/([=<>≤≥]\s*)-(?=\d)/g, "$1−");
      if (field.options) return <fieldset key={field.key} className={styles.checkChoices}>
        <legend>{label}</legend>
        {Object.entries(field.options).map(([value, html]) => <label key={value}>
          <Input type="radio" name={fieldId} value={value} checked={answers[field.key] === value}
            disabled={locked} onChange={() => change(field.key, value)} />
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
          <Input id={fieldId} value={answers[field.key] ?? ""} readOnly={locked} required maxLength={400}
            inputMode={field.answerRequirement?.kind === "decimal-places" ? "decimal" : undefined}
            autoComplete="off" spellCheck={false} placeholder={field.inverseAngle ? "Exact value"
              : lessonId.startsWith("lower-0862-s7-") && field.classroom === "count" ? "" : format.placeholder}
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
    {workspace?.kind === "points" && pointField?.columns && <FurtherLabAnswerPlot
      text={answers[pointField.key] ?? ""} columns={pointField.columns} original={workspace.original} close={workspace.close} />}
    {!simple && <div className={styles.actions}>
      {actions}
      {visual && !tiles && Object.values(answers).some(Boolean) &&
        <Button type="button" disabled={locked} onClick={restart}>Reset challenge</Button>}
    </div>}
    {fractions?.figure === "jug" && reviewed && <CupExplorer />}
    {workspace && (!visual || tiles) && <div className={styles.actions}>
      <Button type="button" variant="outline" disabled={busy || preview || !history.length} onClick={undo}>Undo edit</Button>
      <Button type="button" variant="outline" disabled={busy || preview || !Object.values(answers).some(Boolean)} onClick={restart}>Clear workspace</Button>
    </div>}
    <div className={styles.hint} id={id + "-hint"} hidden={!hint}>{hint && <MathContent html={check.hint} />}</div>
    {check.solutionAvailable && <div className={styles.hint} id={id + "-solution"} hidden={!solutionOpen}>
      <strong>Worked solution</strong>
      <p>Compare every step with your own working. Then try a fresh practice question without help.</p>
      {solution !== null && <MathContent html={solution} />}
    </div>}
    {solutionFailed && <p role="alert">The worked solution could not be loaded. Try again.</p>}
    {!visual && feedback}
  </form>;
}
