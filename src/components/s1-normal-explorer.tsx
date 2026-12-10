"use client";

import { useId, useState } from "react";
import { normalLabs, type NormalLab } from "@/lib/s1-normal-model";
import { DiagramZoom } from "./diagram-zoom";
import { ExplorerRange, InteractiveExplorer } from "./interactive-explorer";

const format = (value: number) => Number(value.toPrecision(4)).toString();

function NormalPlot({ mu, sd, cutoff }: { mu: number; sd: number; cutoff: number }) {
  const boundary = (cutoff - mu) / sd;
  const x = (z: number) => 30 + 330 * (z + 4) / 8;
  const y = (z: number) => 135 - 108 * Math.exp(-z * z / 2);
  const curve = (end: number) => Array.from({ length: 65 }, (_, i) => {
    const z = -4 + (end + 4) * i / 64;
    return `${x(z)},${y(z)}`;
  }).join(" ");
  return <DiagramZoom><svg viewBox="0 0 390 169" role="img" aria-label="Normal curve with the area below the cutoff shaded">
    <polygon points={`${x(-4)},135 ${curve(boundary)} ${x(boundary)},135`} fill="var(--c-primary)" fillOpacity=".3" />
    <polyline points={curve(4)} fill="none" stroke="currentColor" strokeWidth="2" />
    <path d={`M${x(-4)} 135H${x(4)}`} stroke="currentColor" />
    <path d={`M${x(boundary)} 135V${y(boundary)}`} stroke="currentColor" strokeDasharray="3 3" />
    <path d={`M${x(0)} 135V${y(0)}`} stroke="currentColor" strokeDasharray="3 3" opacity=".55" />
    <text x={x(boundary)} y="151" textAnchor="middle" fill="currentColor" fontSize="12">{format(cutoff)}</text>
    {Math.abs(boundary) > .35 && <text x={x(0)} y="151" textAnchor="middle" fill="currentColor" fontSize="12">{format(mu)}</text>}
  </svg></DiagramZoom>;
}

export default function NormalExplorer({ lab }: { lab: NormalLab }) {
  const model = normalLabs[lab];
  const [entry, setEntry] = useState(String(model.initial));
  const id = useId();
  const value = entry.trim() ? Number(entry) : NaN;
  const result = Number.isInteger(value) && value >= model.min && value <= model.max ? model.run(value) : undefined;
  return <InteractiveExplorer model={`s1norm-${lab}`} title={model.title} introduction={<p>{model.context}</p>}
    controls={<ExplorerRange id={id} parameter="cutoff" label={model.parameter} value={entry} min={model.min}
      max={model.max} step={1} onChange={(_, next) => setEntry(next)} />}
    onReset={() => setEntry(String(model.initial))}
    diagram={result && <NormalPlot mu={result.mu} sd={result.sd} cutoff={result.cutoff} />}
    results={<div role="status">{result ? <dl>{result.readings.map(([label, reading]) =>
      <div key={label}><dt>{label}</dt><dd>{format(reading)}</dd></div>)}</dl> :
      <p>Enter a whole number from {model.min} to {model.max}.</p>}</div>} />;
}
