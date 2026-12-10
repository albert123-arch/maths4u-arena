"use client";

import { useCallback, useId, useState } from "react";
import katex from "katex";
import { Select } from "./controls";
import { ExplorerRange, InteractiveExplorer } from "./interactive-explorer";

const initial = { a: "1", h: "2", k: "-1" };
const coefficients = ["1", "2", "3", "-1", "-2", "-3", "0.5", "-0.5"];
const fmt = (value: number) => Number(value.toFixed(5)).toString();
const signed = (value: number) => value === 0 ? "" : value < 0 ? fmt(value) : "+" + fmt(value);

function ParabolaDiagram({ a, h, k, intercept, roots, id }: {
  a: number; h: number; k: number; intercept: number; roots: number[]; id: string;
}) {
  const lo = Math.floor(Math.min(0, h, ...roots)) - 2;
  const hi = Math.ceil(Math.max(0, h, ...roots)) + 2;
  const bottom = Math.floor(Math.min(0, k, intercept)) - 2;
  const top = Math.ceil(Math.max(0, k, intercept)) + 2;
  const x = (value: number) => 22 + 310 * (value - lo) / (hi - lo);
  const y = (value: number) => 218 - 198 * (value - bottom) / (top - bottom);
  const f = (value: number) => a * (value - h) ** 2 + k;
  const mid = (lo + hi) / 2;
  // The control point makes the Bézier represent the quadratic throughout the viewport.
  const control = 2 * f(mid) - (f(lo) + f(hi)) / 2;
  return <svg viewBox="0 0 354 240" role="img" aria-label="Parabola with vertex, axis of symmetry and intercepts">
    <defs><clipPath id={id}><rect x="22" y="20" width="310" height="198" /></clipPath></defs>
    <g clipPath={`url(#${id})`}>
      <path d={`M22 ${y(0)}H332 M${x(0)} 20V218`} stroke="currentColor" fill="none" />
      <path d={`M${x(h)} 20V218`} stroke="currentColor" strokeDasharray="5 4" fill="none" />
      <path d={`M22 ${y(f(lo))} Q${x(mid)} ${y(control)} 332 ${y(f(hi))}`}
        stroke="var(--c-primary)" strokeWidth="3" fill="none" />
      <circle cx={x(h)} cy={y(k)} r="4.5" fill="var(--c-primary)" />
      <circle cx={x(0)} cy={y(intercept)} r="3.5" fill="currentColor" />
      {roots.map(root => <circle key={root} cx={x(root)} cy={y(0)} r="3.5" fill="currentColor" />)}
    </g>
    <text x="338" y={y(0) + 4} fontSize="15">x</text>
    <text x={x(0)} y="15" fontSize="15" textAnchor="middle">y</text>
  </svg>;
}

export default function ParabolaExplorer() {
  const id = useId();
  const [values, setValues] = useState(initial);
  const [showForms, setShowForms] = useState(true);
  const change = useCallback((key: string, value: string) => setValues(previous => ({ ...previous, [key]: value })), []);
  const { a, h, k } = { a: Number(values.a), h: Number(values.h), k: Number(values.k) };
  const valid = values.h.trim() && values.k.trim() && Math.abs(h) <= 4 && Math.abs(k) <= 6;
  const intercept = a * h * h + k, discriminant = -4 * a * k;
  const offset = discriminant > 0 ? Math.sqrt(-k / a) : 0;
  const roots = discriminant > 0 ? [h - offset, h + offset] : discriminant === 0 ? [h] : [];
  const formula = `y=${a === 1 ? "" : a === -1 ? "-" : fmt(a)}(x${signed(-h)})^2${signed(k)}`;

  return <InteractiveExplorer model="parabola" title="Parabola explorer"
    introduction={<p>Change the vertex coordinates or the leading coefficient and compare the graph and its intercepts.</p>}
    controls={<>
      <label htmlFor={id + "a"}>Leading coefficient a</label>
      <Select id={id + "a"} value={values.a} onChange={event => change("a", event.target.value)}>
        {coefficients.map(value => <option key={value} value={value}>{value}</option>)}
      </Select>
      <ExplorerRange id={id + "h"} parameter="h" label="Vertex x-coordinate h" min={-4} max={4}
        step={0.5} value={values.h} onChange={change} />
      <ExplorerRange id={id + "k"} parameter="k" label="Vertex y-coordinate k" min={-6} max={6}
        step={0.5} value={values.k} onChange={change} />
      <label><input type="checkbox" checked={showForms} onChange={event => setShowForms(event.target.checked)} /> Show other forms</label>
    </>}
    onReset={() => { setValues(initial); setShowForms(true); }}
    diagram={valid && <ParabolaDiagram a={a} h={h} k={k} intercept={intercept} roots={roots} id={id + "-plot"} />}
    results={valid ? <div aria-live="polite">
      <p dangerouslySetInnerHTML={{ __html: katex.renderToString(formula) }} />
      <p>Vertex ({fmt(h)}, {fmt(k)}) · Axis x = {fmt(h)} · Range y {a > 0 ? "≥" : "≤"} {fmt(k)}</p>
      <p>Discriminant {fmt(discriminant)} · {roots.length} distinct real {roots.length === 1 ? "root" : "roots"}</p>
      <p>y-intercept (0, {fmt(intercept)}){roots.length > 0 && <> · x-intercepts {roots.map(fmt).join(", ")}</>}</p>
      {showForms && <>
        <p dangerouslySetInnerHTML={{ __html: katex.renderToString(`y=${fmt(a)}x^2${h === 0 ? "" : signed(-2 * a * h) + "x"}${signed(intercept)}`) }} />
        {roots.length > 0 && <p dangerouslySetInnerHTML={{ __html: katex.renderToString(
          `y${roots.some(root => Number(fmt(root)) !== root) ? "\\approx" : "="}${fmt(a)}${roots.length === 1
            ? `(x${signed(-roots[0])})^2` : roots.map(root => `(x${signed(-root)})`).join("")}`,
        ) }} />}
      </>}
    </div> : <p role="alert">Enter h from −4 to 4 and k from −6 to 6.</p>}
    prompt="Keep h fixed. Predict how changing the sign of a changes the range. When will the vertex be the only x-intercept?"
  />;
}
