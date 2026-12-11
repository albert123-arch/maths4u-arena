"use client";

import { useState } from "react";
import { renderToString } from "katex";
import { compareProportionRows } from "@/lib/igcse-algebra-proportion-model";
import { compareRationalValues } from "@/lib/igcse-answer-format";
import styles from "./number-types-explorer.module.css";

const tables = [{ label: "A", row: "direct" }, { label: "B", row: "inverse" }] as const;
const inputs = [2, 3, 4, 5, 6, 8, 12];
const emptyPrediction = { A: { model: "", value: "" }, B: { model: "", value: "" } };

function Formula({ value }: { value: string }) {
  return <span dangerouslySetInnerHTML={{ __html: renderToString(value) }} />;
}

export default function ProportionTableExplorer() {
  const [predictions, setPredictions] = useState(emptyPrediction);
  const [result, setResult] = useState<"retry" | "correct" | "shown" | null>(null);
  const [x, setX] = useState(8);
  const models = compareProportionRows(x);
  const shown = result === "correct" || result === "shown";
  const complete = tables.every(({ label }) => predictions[label].model && predictions[label].value.trim());

  function edit(label: "A" | "B", field: "model" | "value", value: string) {
    setPredictions(previous => ({ ...previous, [label]: { ...previous[label], [field]: value } }));
    setResult(null);
    setX(8);
  }

  return <section aria-label="Which quantity stays fixed?" className={`card ${styles.explorer}`} data-proportion-table-lab>
    <h3>Which quantity stays fixed?</h3>
    <p>Each table follows either direct or inverse proportion. Choose the model for each one, then predict the missing value of <Formula value="y" />.</p>
    <form className={styles.explorerResult} onSubmit={event => {
      event.preventDefault();
      const atEight = compareProportionRows(8);
      setResult(tables.every(({ label, row }) => predictions[label].model === row
        && !predictions[label].value.includes("%")
        && compareRationalValues(predictions[label].value, atEight[row].y) === 0) ? "correct" : "retry");
    }}>
      {tables.map(({ label, row }) => <fieldset key={label} className={styles.proportionTable}>
        <legend>Table {label}</legend>
        <table aria-label={`Values in table ${label}`}>
          <thead><tr><th scope="col">x</th><th scope="col">y</th></tr></thead>
          <tbody>{[2, 4, 8].map(input => <tr key={input}><th scope="row">{input}</th>
            <td>{input === 8 && !shown ? <span aria-label="Missing value">?</span> : <Formula value={compareProportionRows(input)[row].y} />}</td>
          </tr>)}</tbody>
        </table>
        <div className={styles.controls}>
          <label>Model for {label}
            <select value={predictions[label].model} onChange={event => edit(label, "model", event.currentTarget.value)}>
              <option value="">Choose a model</option>
              <option value="direct">Direct proportion</option>
              <option value="inverse">Inverse proportion</option>
            </select>
          </label>
          <label>Value of y in {label} when x is 8
            <input maxLength={60} value={predictions[label].value} onChange={event => edit(label, "value", event.currentTarget.value)} />
          </label>
        </div>
      </fieldset>)}
      <div className={styles.controls}>
        <button disabled={!complete}>Check predictions</button>
        {result === "retry" && <button type="button" onClick={() => setResult("shown")}>Show the comparison</button>}
        <button type="button" onClick={() => { setPredictions(emptyPrediction); setResult(null); setX(8); }}>Start again</button>
      </div>
    </form>
    {result === "retry" && <p role="status">Compare both rows you know. In one table the quotient stays fixed, and in the other the product stays fixed.</p>}
    {shown && <div className={styles.explorerResult}>
      <p role="status">{result === "correct" && "Correct. "}Table A is direct proportion with <Formula value="y/x=3" />. Table B is inverse proportion with <Formula value="xy=24" />.</p>
      <div className={styles.controls}>
        <label>Try a new value of x
          <select value={x} onChange={event => setX(Number(event.currentTarget.value))}>
            {inputs.map(input => <option key={input}>{input}</option>)}
          </select>
        </label>
      </div>
      <table aria-label="Compare the quotient and the product" aria-live="polite">
        <thead><tr><th scope="col">Table</th><th scope="col">y</th><th scope="col">y ÷ x</th><th scope="col">x × y</th></tr></thead>
        <tbody>{tables.map(({ label, row }) => <tr key={label}><th scope="row">{label}</th>
          <td><Formula value={models[row].y} /></td><td><Formula value={models[row].quotient} /></td><td><Formula value={models[row].product} /></td>
        </tr>)}</tbody>
      </table>
      <h4>A falling value can follow a different rule</h4>
      <p>A battery starts at 16% and loses one percentage point per minute. After 2, 4 and 8 minutes it has 14%, 12% and 8% left. Is the charge inversely proportional to the time? Explain using two products.</p>
      <details>
        <summary>Check the products</summary>
        <p>The products <Formula value="2\times14=28" /> and <Formula value="4\times12=48" /> differ. The charge falls, but its product with the time changes.</p>
      </details>
    </div>}
  </section>;
}
