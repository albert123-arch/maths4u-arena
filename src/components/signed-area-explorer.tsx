"use client";

import { useCallback, useId, useState } from "react";
import katex from "katex";
import { ExplorerRange, InteractiveExplorer } from "./interactive-explorer";

const formula = katex.renderToString(String.raw`y=x-1,\quad 0\le x\le b`, { displayMode: true });
const min = 0.25;
const max = 3;
const step = 0.25;
const initial = "2";
const x = (value: number) => 36 + 100 * value;
const y = (value: number) => 132 - 50 * value;
const format = (value: number) => Number(value.toFixed(5));

function AreaDiagram({ bound }: { bound: number }) {
  const split = Math.min(1, bound);
  return <svg viewBox="0 0 368 207" role="img"
    aria-label={bound > 1 ? "Shaded regions below and above the x-axis" : "Shaded region below the x-axis"}>
    <path d={`M${x(0)} ${y(0)}H${x(split)}V${y(split - 1)}L${x(0)} ${y(-1)}Z`}
      fill="var(--c-warning-text)" fillOpacity=".23" stroke="var(--c-warning-text)" />
    {bound > 1 && <path d={`M${x(1)} ${y(0)}H${x(bound)}V${y(bound - 1)}Z`}
      fill="var(--c-primary)" fillOpacity=".23" stroke="var(--c-primary)" />}
    <path d={`M${x(0)} 17V187 M28 ${y(0)}H350`} fill="none" stroke="currentColor" strokeOpacity=".65" />
    <path d={`M${x(0)} ${y(-1)}L${x(3)} ${y(2)}`} fill="none" stroke="currentColor" strokeWidth="2" />
    <path d={`M${x(bound)} 22V187`} fill="none" stroke="currentColor" strokeDasharray="4 4" />
    <text x="23" y="20" fontSize="13" fill="currentColor">y</text>
    <text x="356" y={y(0) + 4} fontSize="13" fill="currentColor">x</text>
    <text x="28" y={y(0) + 15} textAnchor="end" fontSize="12" fill="currentColor">0</text>
    <text x={x(1)} y={y(0) + 15} textAnchor="middle" fontSize="12" fill="currentColor">1</text>
    <text x={x(bound)} y="201" textAnchor="middle" fontSize="12" fill="currentColor">b</text>
  </svg>;
}

export default function SignedAreaExplorer() {
  const id = useId();
  const [value, setValue] = useState(initial);
  const change = useCallback((_key: string, next: string) => setValue(next), []);
  const bound = Number(value);
  const valid = bound >= min && bound <= max && Number.isInteger(bound / step);
  const below = bound <= 1 ? bound * (1 - bound / 2) : 0.5;
  const above = bound > 1 ? (bound - 1) ** 2 / 2 : 0;

  return <InteractiveExplorer model="signed-area" title="Signed area explorer"
    introduction={<p>Move the upper bound and compare the signed integral with the total shaded area.</p>}
    controls={<ExplorerRange id={id} parameter="bound" label="Upper bound b"
      min={min} max={max} step={step} value={value} onChange={change} />}
    onReset={() => setValue(initial)}
    diagram={valid && <AreaDiagram bound={bound} />}
    results={<>
      <div className="math-content" dangerouslySetInnerHTML={{ __html: formula }} />
      {valid ? <div role="status">
        <p>Positive contribution: {format(above)}</p>
        <p>Negative contribution: {format(-below)}</p>
        <p>Net integral: {format(above - below)}</p>
        <p>Geometric area: {format(above + below)}</p>
      </div> : <p role="alert">Enter an upper bound from 0.25 to 3 in steps of 0.25.</p>}
    </>}
    prompt="For which positive upper bound is the signed integral zero? What is the shaded area then?"
  />;
}
