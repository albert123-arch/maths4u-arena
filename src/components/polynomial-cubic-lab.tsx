"use client";

import { useContext, useId, useState, useSyncExternalStore } from "react";
import { renderToString } from "katex";
import { checkCubicLab, cubicLabCases, type CubicLabEntries } from "@/lib/polynomial-cubic-lab";
import { Button, Input, Select } from "./controls";
import { ActorContext, MathContent } from "./ui";
import styles from "./polynomial-workspace.module.css";

type CubicDraft = { index: number; stage: number; entries: CubicLabEntries };
const emptyEntries: CubicLabEntries = { root: "", quotient: "", delta: "", roots: "", factors: "" };
const initial: CubicDraft = { index: 0, stage: 0, entries: emptyEntries };
const inputLimit = 100;
const subscribe = () => () => {};
const serverDraft = () => null;
const maths = cubicLabCases.map(({ expression }) => renderToString("P(x)=" + expression));

function readDraft(raw: string | null): CubicDraft {
  if (!raw || raw.length > 1200) return initial;
  try {
    const draft = JSON.parse(raw) as CubicDraft;
    return Number.isInteger(draft.index) && !!cubicLabCases[draft.index] &&
      Number.isInteger(draft.stage) && draft.stage >= 0 && draft.stage <= 4 &&
      Object.keys(emptyEntries).every(key => {
        const entry = draft.entries[key as keyof CubicLabEntries];
        return typeof entry === "string" && entry.length <= inputLimit;
      }) ? draft : initial;
  } catch {
    return initial;
  }
}

function CubicForm({ storageKey }: { storageKey: string }) {
  const id = useId();
  const saved = useSyncExternalStore(subscribe, () => {
    try { return sessionStorage.getItem(storageKey); }
    catch { return null; }
  }, serverDraft);
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const [edited, setEdited] = useState<CubicDraft | null>(null);
  const [feedback, setFeedback] = useState("");
  const [saveFailed, setSaveFailed] = useState(false);
  const draft = edited ?? readDraft(saved);
  function change(next: CubicDraft) {
    setEdited(next);
    setFeedback("");
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(next));
      setSaveFailed(false);
    } catch {
      setSaveFailed(true);
    }
  }
  function field(key: keyof CubicLabEntries, label: string, stage: number) {
    return <label className={styles.field}>{label}<Input value={draft.entries[key]}
      autoComplete="off" spellCheck={false} disabled={!ready} readOnly={stage < draft.stage} maxLength={inputLimit}
      onChange={event => change({ ...draft, entries: { ...draft.entries, [key]: event.target.value } })} /></label>;
  }
  return <section className="card stack" aria-labelledby={id}>
    <h3 id={id}>Solve a cubic one factor at a time</h3>
    <p>Choose a cubic. Try any exact value that may be a root, divide out its monic linear factor, then solve the remaining quadratic. The draft stays in this tab.</p>
    <div className={styles.field}>
      <label htmlFor={id + "-polynomial"}>Polynomial</label>
      <Select id={id + "-polynomial"} value={draft.index} disabled={!ready}
        onChange={event => change({ ...initial, index: Number(event.target.value) })}>
        {cubicLabCases.map(({ label }, index) => <option key={label} value={index}>{label}</option>)}
      </Select>
    </div>
    <MathContent html={maths[draft.index]} />
    <form className="stack" onSubmit={event => {
      event.preventDefault();
      const result = checkCubicLab(cubicLabCases[draft.index], draft.entries, draft.stage);
      if (result.stage !== draft.stage) change({ ...draft, stage: result.stage });
      setFeedback(result.feedback);
    }}>
      {field("root", "Your trial root", 0)}
      {draft.stage >= 1 && field("quotient", "Quotient after division by x minus your trial root", 1)}
      {draft.stage >= 2 && <>
        {field("delta", "Discriminant of your quadratic quotient", 2)}
        {field("roots", "All distinct real roots, separated by commas", 2)}
      </>}
      {draft.stage >= 3 && <>
        <p>Write the cubic as a product of rational factors. Include any overall constant. Keep a quadratic factor whole if it has no rational roots.</p>
        {field("factors", "Cubic in factorised form", 3)}
      </>}
      <p role="status">
        {draft.stage === 4 ? "All steps complete. " : "Step " + (draft.stage + 1) + " of 4. "}
        {feedback}{saveFailed ? " This browser could not save the draft." : ""}
      </p>
      <div className="row">
        {draft.stage < 4 && <Button type="submit" variant="primary" disabled={!ready}>Check this step</Button>}
        {draft.stage > 0 && <Button type="button" onClick={() => change({ ...draft, stage: draft.stage - 1 })}>Edit previous step</Button>}
        <Button type="button" disabled={!ready} onClick={() => change({ ...initial, index: draft.index })}>Reset this cubic</Button>
      </div>
    </form>
  </section>;
}

export default function PolynomialCubicLab() {
  const actor = useContext(ActorContext);
  const storageKey = "arena:0606-polynomial-cubic:" + (actor?.id ?? "guest");
  return <CubicForm key={storageKey} storageKey={storageKey} />;
}
