"use client";

import { useCallback, useId, useState } from "react";
import katex from "katex";
import { Button, Input } from "./controls";
import { ExplorerRange, InteractiveExplorer } from "./interactive-explorer";

const initial = { order: "5", selections: "2" };
type Feedback = "correct" | "incorrect" | "revealed";

function choose(n: number, k: number) {
  let value = 1;
  for (let i = 1; i <= Math.min(k, n - k); i++) value = value * (n - i + 1) / i;
  return value;
}

function Triangle({ order, selection, revealed }: { order: number; selection: number; revealed: boolean }) {
  return <svg viewBox={`0 0 360 ${40 + order * 29}`} role="img"
    aria-label={`Pascal’s triangle through row ${order}, with entry ${selection + 1} highlighted`}>
    {Array.from({ length: order + 1 }, (_, row) => {
      const y = 20 + row * 29;
      return <g key={row}>
        {Array.from({ length: row + 1 }, (_, k) => {
          const x = 180 + (k - row / 2) * 36;
          const selected = row === order && k === selection;
          return <g key={k}>
            <circle cx={x} cy={y} r="12" fill={selected ? "var(--c-primary)" : "var(--c-surface)"}
              stroke="var(--c-primary)" strokeOpacity={selected ? 1 : 0.5} />
            <text x={x} y={y + 4} fontSize="12" textAnchor="middle"
              fill={selected ? "var(--c-on-primary)" : "currentColor"}>{selected && !revealed ? "?" : choose(row, k)}</text>
          </g>;
        })}
      </g>;
    })}
  </svg>;
}

export default function PascalBinomialExplorer() {
  const id = useId();
  const [values, setValues] = useState(initial);
  const [prediction, setPrediction] = useState("");
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const order = Number(values.order), selection = Number(values.selections);
  const validOrder = Number.isInteger(order) && order >= 1 && order <= 8;
  const valid = validOrder && values.selections.trim() && Number.isInteger(selection) && selection >= 0 && selection <= order;
  const coefficient = valid ? choose(order, selection) : 0;
  const change = useCallback((key: string, value: string) => {
    setValues(previous => ({
      ...previous,
      [key]: value,
      ...(key === "order" && Number(value) >= 1 && Number(value) < Number(previous.selections)
        ? { selections: value } : {}),
    }));
    setPrediction("");
    setFeedback(null);
  }, []);
  const term = valid ? katex.renderToString(
    `T_{${selection + 1}}=\\binom{${order}}{${selection}}a^{${order - selection}}b^{${selection}}`,
    { displayMode: true },
  ) : "";
  const edge = selection === 0 || selection === order;
  return <InteractiveExplorer model="pascal-binomial" title="Pascal’s triangle and binomial terms"
    introduction={<p>Choose how many factors contribute a b, then predict the highlighted coefficient.</p>}
    controls={<>
      <ExplorerRange id={id + "-order"} parameter="order" label="Number of brackets" min={1} max={8}
        step={1} value={values.order} onChange={change} />
      <ExplorerRange id={id + "-selections"} parameter="selections" label="Selections of b" min={0} max={validOrder ? order : 8}
        step={1} value={values.selections} onChange={change} />
      <label htmlFor={id + "-guess"}>Predicted coefficient</label>
      <Input id={id + "-guess"} type="number" min={1} step={1} value={prediction} onChange={e => {
        setPrediction(e.target.value);
        setFeedback(null);
      }} />
      <Button type="button" disabled={!valid || !prediction.trim() || !Number.isInteger(Number(prediction))}
        onClick={() => setFeedback(Number(prediction) === coefficient ? "correct" : "incorrect")}>Check prediction</Button>
      <Button type="button" variant="outline" disabled={!valid} onClick={() => setFeedback("revealed")}>Reveal coefficient</Button>
    </>}
    onReset={() => { setValues(initial); setPrediction(""); setFeedback(null); }}
    diagram={valid && <Triangle order={order} selection={selection} revealed={feedback !== null} />}
    results={valid ? <>
      <div className="math-content" dangerouslySetInnerHTML={{ __html: term }} />
      <p role="status">{feedback ? <>
        {feedback === "correct" ? "Correct. " : feedback === "incorrect" ? "Try another prediction. " : ""}
        The coefficient is {coefficient}. {edge ? "There is only one selection at the edge of the row." :
          `Add ${choose(order - 1, selection - 1)} and ${choose(order - 1, selection)} from the preceding row.`}
      </> : "Predict the highlighted entry before revealing it."}</p>
    </> : <p role="alert">Enter a whole number of brackets from 1 to 8, and a whole selection count between 0 and that number.</p>}
    prompt="What happens to the coefficient if you swap the number of factors contributing a with the number contributing b?"
  />;
}
