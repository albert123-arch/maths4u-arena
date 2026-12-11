"use client";

import { useId, useState } from "react";
import { renderToString } from "katex";
import { compareRationalValues } from "@/lib/rational-answer";
import { evaluateRemainderCurve, remainderAtHalfInteger, scaledLinearDivisor } from "@/lib/polynomial-remainder-exploration";
import { Button, Input, Select } from "./controls";
import { ExplorerRange, InteractiveExplorer } from "./interactive-explorer";
import { FunctionGraph } from "./function-explorer";
import { MathContent } from "./ui";

const initial = { activity: "explore", k: "-1", scale: "2", prediction: "", factor: "" };
const polynomialFormula = renderToString("P(x)=x^3-x^2-7x+3");
const activities = [
  ["explore", "Explore different divisors"],
  ["fraction", "Challenge 1 · a fractional divisor root"],
  ["factor", "Challenge 2 · a possible factor"],
] as const;

export default function PolynomialRemainderExplorer() {
  const id = useId();
  const [values, setValues] = useState(initial);
  const [checked, setChecked] = useState(false);
  const exploring = values.activity === "explore";
  const k = exploring ? values.k.trim() ? Number(values.k) : NaN : values.activity === "fraction" ? -1 : 6;
  const result = remainderAtHalfInteger(k);
  const scale = exploring ? Number(values.scale) : values.activity === "fraction" ? 4 : -2;
  const answer = result && compareRationalValues(values.prediction, result.exactY);
  const correct = result && answer === 0 && values.factor === (result.y === 0 ? "yes" : "no");
  const show = result && checked && (exploring || correct);
  function change(key: keyof typeof initial, value: string) {
    setValues(previous => ({ ...previous, [key]: value,
      ...(key === "activity" || key === "k" || key === "scale" ? { prediction: "", factor: "" } : {}) }));
    setChecked(false);
  }
  return <InteractiveExplorer model="0606-polynomial-remainder" title="Connect the remainder to the graph"
    introduction={<p>Predict the exact remainder and decide whether the divisor is a factor. Check your prediction using the height of the graph where the divisor is zero.</p>}
    controls={<>
      <label htmlFor={id + "-activity"}>Activity</label>
      <Select id={id + "-activity"} value={values.activity} onChange={event => change("activity", event.target.value)}>
        {activities.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </Select>
      {exploring && <>
        <ExplorerRange id={id + "-k"} parameter="k" label="Number k in 2x − k" value={values.k} min={-6} max={6} step={1}
          onChange={(_, value) => change("k", value)} />
        <label htmlFor={id + "-scale"}>Multiply the divisor by</label>
        <Select id={id + "-scale"} value={values.scale} onChange={event => change("scale", event.target.value)}>
          <option value="1">1/2</option><option value="2">1</option><option value="4">2</option><option value="-2">−1</option>
        </Select>
      </>}
      <label htmlFor={id + "-prediction"}>Predicted remainder</label>
      <Input id={id + "-prediction"} value={values.prediction} maxLength={40} autoComplete="off"
        onChange={event => change("prediction", event.target.value)} />
      <label htmlFor={id + "-factor"}>Is the divisor a factor?</label>
      <Select id={id + "-factor"} value={values.factor} onChange={event => change("factor", event.target.value)}>
        <option value="">Choose yes or no</option><option value="yes">Yes</option><option value="no">No</option>
      </Select>
      <Button type="button" disabled={!result || !values.prediction.trim() || !values.factor}
        onClick={() => setChecked(true)}>Check prediction</Button>
    </>}
    onReset={() => { setValues(initial); setChecked(false); }}
    diagram={<FunctionGraph bounds={[-3.75, 3.75, -20, 20]} curves={[evaluateRemainderCurve]}
      markers={show ? [[result.x, result.y]] : undefined}
      trail={show ? [[result.x, 0], [result.x, result.y]] : undefined}
      title={show ? "Polynomial graph with the verified point marked" : "Graph of the polynomial P"} />}
    results={<>
      <MathContent html={polynomialFormula} />
      {result ? <p>Divisor: {scaledLinearDivisor(k, scale)}</p> : <p>Choose a whole number from −6 to 6.</p>}
      {checked && <div role="status">
        <p>{correct ? "Correct." : answer === undefined ? "Use a whole number or an exact fraction for the remainder."
          : "Try again. Find the zero of the entire divisor, then substitute it into P."}</p>
        {show && <>
          <p>The divisor is zero at x = {result.exactX}. The point on the curve is ({result.exactX}, {result.exactY}). The remainder is {result.exactY}.</p>
          <p>{result.y === 0 ? "The divisor is a factor because the remainder is zero." : "The divisor is not a factor because the remainder is nonzero."}
            {" "}Scaling the divisor leaves its zero and the remainder unchanged.</p>
        </>}
      </div>}
    </>} />;
}
