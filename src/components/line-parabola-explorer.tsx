"use client";

import { useId, useState } from "react";
import { renderToString } from "katex";
import { Button, Select } from "./controls";
import { ExplorerRange, InteractiveExplorer } from "./interactive-explorer";

const initial = { slope: "2", intercept: "1" };
const signed = (value: number) => value === 0 ? "" : value > 0 ? "+" + value : String(value);
const display = (value: number) => Number(value.toFixed(4));

function IntersectionPlot({ id, m, c, roots }: { id: string; m: number; c: number; roots: number[] }) {
  const x = (value: number) => 180 + 27 * value;
  const y = (value: number) => 190 - 6.5 * value;
  const lo = -5.5, hi = 5.5;
  const curveEnd = lo * lo + 1;
  const curveControl = 2 - curveEnd;
  return <svg viewBox="0 0 360 268" width="360" height="268" role="img"
    aria-label={roots.length ? "Line and parabola with checked intersection points" : "Line and parabola on coordinate axes"}>
    <defs><clipPath id={id}><rect x="26" y="26" width="308" height="221" /></clipPath></defs>
    <g clipPath={'url(#' + id + ')'} fill="none">
      <path d="M26 190H334M180 26V247" stroke="currentColor" opacity=".65" />
      <path d={'M' + x(lo) + ',' + y(curveEnd) + ' Q180,' + y(curveControl) + ' ' + x(hi) + ',' + y(curveEnd)}
        stroke="var(--c-primary)" strokeWidth="3" />
      <path d={'M' + x(lo) + ',' + y(m * lo + c) + ' L' + x(hi) + ',' + y(m * hi + c)}
        stroke="currentColor" strokeWidth="2" strokeDasharray="6 3" />
      {roots.map(root => <circle key={root} cx={x(root)} cy={y(root * root + 1)} r="5"
        fill="var(--c-primary)" stroke="var(--c-surface)" strokeWidth="1.5" />)}
    </g>
    {[-4, -2, 2, 4].map(tick => <g key={tick} fill="currentColor">
      <path d={'M' + x(tick) + ' 187v6'} stroke="currentColor" />
      <text x={x(tick)} y="208" textAnchor="middle" fontSize="11">{tick}</text>
    </g>)}
    {[5, 10, 15, 20, 25].map(tick => <text key={tick} x="174" y={y(tick) + 3} textAnchor="end"
      fontSize="11" fill="currentColor">{tick}</text>)}
    <text x="337" y="194" fontSize="13" fill="currentColor">x</text>
    <text x="184" y="21" fontSize="13" fill="currentColor">y</text>
  </svg>;
}

export default function LineParabolaExplorer({ aim }: { aim: "intersect" | "tangent" }) {
  const id = useId();
  const [values, setValues] = useState(initial);
  const [prediction, setPrediction] = useState("");
  const [checked, setChecked] = useState(false);
  const m = Number(values.slope), c = Number(values.intercept);
  const valid = Boolean(values.slope.trim() && values.intercept.trim())
    && Math.abs(m) <= 4 && c >= -4 && c <= 5 && Number.isInteger(4 * c) && Number.isInteger(m);
  const delta = m * m - 4 * (1 - c);
  const count = delta > 0 ? 2 : delta === 0 ? 1 : 0;
  const correct = aim === "tangent" ? count === 1 : Number(prediction) === count;
  const roots = count === 1 ? [m / 2] : count === 2 ? [(m - Math.sqrt(delta)) / 2, (m + Math.sqrt(delta)) / 2] : [];
  const formula = 'y=x^2+1,\\quad y=' + (m === 0 ? c : (m === 1 ? "" : m === -1 ? "-" : m) + 'x' + signed(c));
  function change(key: string, value: string) {
    setValues(previous => ({ ...previous, [key]: value }));
    setPrediction("");
    setChecked(false);
  }
  return <InteractiveExplorer model={"line-parabola-" + aim}
    title={aim === "tangent" ? "Move a line until it just touches" : "Predict the intersections of a line and a parabola"}
    introduction={<p>{aim === "tangent"
      ? "Choose a gradient and adjust the intercept. Check whether you have produced exactly one point of contact."
      : "Choose the line, predict the number of intersections, then check your prediction against the graph and the equation."}</p>}
    controls={<>
      <ExplorerRange id={id + "-slope"} parameter="slope" label="Gradient m" min={-4} max={4} step={1}
        value={values.slope} onChange={change} />
      <ExplorerRange id={id + "-intercept"} parameter="intercept" label="Intercept c" min={-4} max={5} step={0.25}
        value={values.intercept} onChange={change} />
      {aim === "intersect" && <>
        <label htmlFor={id + "-prediction"}>Number of intersections</label>
        <Select id={id + "-prediction"} value={prediction} onChange={event => { setPrediction(event.target.value); setChecked(false); }}>
          <option value="">Choose a number</option><option value="0">0</option><option value="1">1</option><option value="2">2</option>
        </Select>
      </>}
      <Button type="button" disabled={!valid || aim === "intersect" && prediction === ""}
        onClick={() => setChecked(true)}>{aim === "tangent" ? "Check tangency" : "Check prediction"}</Button>
    </>}
    onReset={() => { setValues(initial); setPrediction(""); setChecked(false); }}
    diagram={valid && <IntersectionPlot id={id + "-plot"} m={m} c={c} roots={checked ? roots : []} />}
    results={!valid ? <p role="status">Use a whole-number gradient and an intercept in steps of 0.25 within the shown ranges.</p> : <>
      <p><span dangerouslySetInnerHTML={{ __html: renderToString(formula) }} /></p>
      <p>Solid curve: parabola. Dashed line: selected line.</p>
      {checked && <div role="status">
        <p>{correct ? "Correct." : "Try another choice."} The intersection equation has discriminant {display(delta)} and {count} distinct real {count === 1 ? "root" : "roots"}.</p>
        {count === 1 && <p>Contact point ({display(roots[0])}, {display(roots[0] ** 2 + 1)}).</p>}
        {count === 2 && <p>Intersections, rounded if needed: ({display(roots[0])}, {display(roots[0] ** 2 + 1)}) and ({display(roots[1])}, {display(roots[1] ** 2 + 1)}).</p>}
      </div>}
    </>} />;
}
