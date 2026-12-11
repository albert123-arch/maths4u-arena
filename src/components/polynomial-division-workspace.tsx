"use client";

import { useContext, useId, useState, useSyncExternalStore } from "react";
import {
  checkDivisionDraft, divisionCoefficients, divisionInputLimit, emptyDivisionRow, initialDivisionDraft, type DivisionDraft,
} from "@/lib/polynomial-division-workspace";
import { ActorContext } from "./ui";
import { Button, Input } from "./controls";
import styles from "./polynomial-division-workspace.module.css";

const subscribe = () => () => {};
const serverDraft = () => null;
const rowFields = [
  ["term", "Next quotient term"],
  ["product", "Product with the divisor"],
  ["remaining", "Result of subtraction"],
] as const;

function readDraft(raw: string | null): DivisionDraft {
  if (!raw || raw.length > 2000) return initialDivisionDraft;
  try {
    const draft = JSON.parse(raw) as DivisionDraft;
    const valid = (text: unknown) => typeof text === "string" && text.length <= divisionInputLimit;
    return valid(draft.dividend) && valid(draft.divisor) && valid(draft.quotient) && valid(draft.remainder) &&
      Array.isArray(draft.rows) && draft.rows.length >= 1 && draft.rows.length <= 4 &&
      draft.rows.every(row => rowFields.every(([field]) => valid(row[field]))) ? draft : initialDivisionDraft;
  } catch {
    return initialDivisionDraft;
  }
}

function DivisionForm({ storageKey }: { storageKey: string }) {
  const id = useId();
  const saved = useSyncExternalStore(subscribe, () => {
    try { return sessionStorage.getItem(storageKey); }
    catch { return null; }
  }, serverDraft);
  const [edited, setEdited] = useState<DivisionDraft | null>(null);
  const [status, setStatus] = useState("");
  const [saveFailed, setSaveFailed] = useState(false);
  const draft = edited ?? readDraft(saved);
  function change(next: DivisionDraft) {
    setEdited(next);
    setStatus("");
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(next));
      setSaveFailed(false);
    } catch {
      setSaveFailed(true);
    }
  }
  function field(key: "dividend" | "divisor" | "quotient" | "remainder", label: string) {
    return <label className={styles.field}>{label}<Input value={draft[key]} maxLength={divisionInputLimit}
      autoComplete="off" spellCheck={false} onChange={event => change({ ...draft, [key]: event.target.value })} /></label>;
  }
  const coefficients = [["Dividend", draft.dividend], ["Divisor", draft.divisor], ...draft.rows.flatMap((row, index) => [
    [`Product ${index + 1}`, row.product], [`After subtraction ${index + 1}`, row.remaining],
  ])];
  return <section className="card stack" aria-labelledby={id}>
    <h3 id={id}>Long division workbench</h3>
    <p>Divide the given polynomial or enter your own dividend and divisor. Use whole numbers or exact fractions, and powers such as x^3. Use 0 for a zero polynomial.</p>
    <p>Enter one quotient term per row. Multiply that term by the divisor and subtract the product from the current polynomial. Add rows until the remainder has lower degree than the divisor. Your draft stays in this tab.</p>
    <form className="stack" onSubmit={event => { event.preventDefault(); setStatus(checkDivisionDraft(draft)); }}>
      <div className={styles.fields}>{field("dividend", "Dividend")}{field("divisor", "Divisor")}</div>
      <table className={styles.table}>
        <caption>Coefficients aligned by power</caption>
        <thead><tr><th scope="col">Polynomial</th><th scope="col">x³</th><th scope="col">x²</th><th scope="col">x</th><th scope="col">1</th></tr></thead>
        <tbody>{coefficients.map(([title, expression]) => <tr key={title}><th scope="row">{title}</th>
          {divisionCoefficients(expression).map((coefficient, index) => <td key={index}>{coefficient}</td>)}
        </tr>)}</tbody>
      </table>
      {draft.rows.map((row, index) => <fieldset key={index} className={styles.fields}>
        <legend>Division row {index + 1}</legend>
        {rowFields.map(([key, label]) => <label key={key} className={styles.field}>{label}
          <Input value={row[key]} maxLength={divisionInputLimit} autoComplete="off" spellCheck={false} onChange={event => {
            const value = event.target.value;
            change({ ...draft, rows: draft.rows.map((entry, i) => i === index ? { ...entry, [key]: value } : entry) });
          }} />
        </label>)}
      </fieldset>)}
      <div className="row">
        <Button type="button" disabled={draft.rows.length === 4}
          onClick={() => change({ ...draft, rows: [...draft.rows, { ...emptyDivisionRow }] })}>Add a division row</Button>
        <Button type="button" disabled={draft.rows.length === 1}
          onClick={() => change({ ...draft, rows: draft.rows.slice(0, -1) })}>Remove last division row</Button>
      </div>
      <div className={styles.fields}>{field("quotient", "Final quotient")}{field("remainder", "Final remainder")}</div>
      <div className="row">
        <Button type="submit" variant="primary">Check all rows</Button>
        <Button type="button" onClick={() => change(initialDivisionDraft)}>Reset workspace</Button>
      </div>
      <p role="status">{status}{saveFailed ? " This browser could not save the draft." : ""}</p>
    </form>
  </section>;
}

export default function PolynomialDivisionWorkspace() {
  const actor = useContext(ActorContext);
  const storageKey = "arena:0606-polynomial-division:" + (actor?.id ?? "guest");
  return <DivisionForm key={storageKey} storageKey={storageKey} />;
}
