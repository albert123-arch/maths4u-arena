"use client";

import { useId, useState } from "react";
import { algebraLabs, type AlgebraLab } from "@/lib/p3-algebra-model";
import { DiagramZoom } from "./diagram-zoom";
import { ExplorerRange, InteractiveExplorer } from "./interactive-explorer";

type Plot = NonNullable<ReturnType<(typeof algebraLabs)[AlgebraLab]["calculate"]>["plot"]>;

function Graph({ curve, reference, markers = [], shaded }: Plot) {
  const left = Math.min(-4, ...markers.map(value => value - .5));
  const right = Math.max(4, ...markers.map(value => value + .5));
  const domain = Array.from({ length: 81 }, (_, i) => left + (right - left) * i / 80);
  const guide = reference ? domain.map(reference) : [];
  const samples = domain.map(curve);
  const lo = Math.min(-1, ...guide, ...samples);
  const hi = Math.max(1, ...guide, ...samples);
  const x = (value: number) => 27 + 322 * (value - left) / (right - left);
  const y = (value: number) => 148 - 125 * (value - lo) / (hi - lo);
  const points = (values: number[]) => values.map((value, index) => `${x(domain[index])},${y(value)}`).join(" ");
  return <DiagramZoom><svg viewBox="0 0 372 170" role="img" aria-label="Interactive Algebra graph">
    <path d={`M27 ${y(0)}H349 M${x(0)} 18V153`} stroke="currentColor" opacity=".5" />
    {shaded && <line x1={x(shaded[0])} x2={x(shaded[1])} y1={y(0)} y2={y(0)} stroke="var(--c-primary)" strokeWidth="6" />}
    {reference && <polyline points={points(guide)} fill="none" stroke="currentColor" strokeDasharray="4 4" />}
    <polyline points={points(samples)} fill="none" stroke="var(--c-primary)" strokeWidth="2.5" />
    {markers.map(value => <circle key={value} cx={x(value)} cy={y(curve(value))} r="4" fill="currentColor" />)}
    <text x="13" y="23" fill="currentColor" fontSize="12">y</text>
    <text x="355" y={y(0) + 4} fill="currentColor" fontSize="12">x</text>
  </svg></DiagramZoom>;
}

export default function AlgebraExplorer({ lab }: { lab: AlgebraLab }) {
  const model = algebraLabs[lab];
  const [entry, setEntry] = useState(String(model.initial));
  const id = useId();
  const value = entry.trim() ? Number(entry) : NaN;
  const result = Number.isInteger(value) && value >= model.min && value <= model.max ? model.calculate(value) : undefined;
  return <InteractiveExplorer model={"p3-algebra-" + lab} title={model.title} introduction={<p>{model.context}</p>}
    controls={<ExplorerRange id={id} parameter="value" label={model.parameter} value={entry} min={model.min}
      max={model.max} step={1} onChange={(_, next) => setEntry(next)} />}
    onReset={() => setEntry(String(model.initial))} diagram={result?.plot && <Graph {...result.plot} />}
    results={<div role="status">{result ? <dl>{result.rows.map(([label, reading]) => <div key={label}>
      <dt>{label}</dt><dd>{typeof reading === "number" ? Number(reading.toPrecision(6)) : reading}</dd>
    </div>)}</dl> : <p>Enter a whole number from {model.min} to {model.max}.</p>}</div>} />;
}
