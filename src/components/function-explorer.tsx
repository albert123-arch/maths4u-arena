"use client";

import { useId, useState } from "react";
import type { FunctionModel, FunctionPlot } from "@/lib/function-model";
import { DiagramZoom } from "./diagram-zoom";
import { ExplorerRange, InteractiveExplorer } from "./interactive-explorer";

export function FunctionGraph({ bounds: [left, right, low, high], curves, axes = ["x", "y"], vertical, trail, solid, title,
  markers, xTicks, yTicks, verticals }: FunctionPlot & {
  title: string;
  markers?: [number, number][];
  xTicks?: number[];
  yTicks?: number[];
  verticals?: number[];
}) {
  const clip = useId();
  const x = (value: number) => 25 + 240 * (value - left) / (right - left);
  const y = (value: number) => 255 - 240 * (value - low) / (high - low);
  const axisX = x(Math.max(left, Math.min(right, 0)));
  const axisY = y(Math.max(low, Math.min(high, 0)));
  return <DiagramZoom><svg viewBox="0 0 300 275" role="img" aria-label={title}>
    <defs><clipPath id={clip}><rect x="25" y="15" width="240" height="240" /></clipPath></defs>
    <g stroke="currentColor" strokeOpacity=".12">
      {xTicks?.map(value => <path key={value} d={`M${x(value)} 15V255`} />)}
      {yTicks?.map(value => <path key={value} d={`M25 ${y(value)}H265`} />)}
    </g>
    <path d={`M25 ${axisY}H265 M${axisX} 15V255`} stroke="currentColor" opacity=".5" />
    <g clipPath={`url(#${clip})`}>
      {vertical !== undefined && <path d={`M${x(vertical)} 15V255`} fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />}
      {verticals?.map(value => <path key={value} d={`M${x(value)} 15V255`} fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />)}
      {curves.map((curve, index) => {
        let penDown = false;
        const path = Array.from({ length: 161 }, (_, i) => {
          const domain = left + (right - left) * i / 160;
          const value = curve(domain);
          if (!Number.isFinite(value)) {
            penDown = false;
            return "";
          }
          const command = penDown ? "L" : "M";
          penDown = true;
          return `${command}${x(domain)},${y(value)}`;
        }).join(" ");
        const reference = index === 1 && !solid;
        return <path key={index} d={path} fill="none" stroke={reference ? "currentColor" : "var(--c-primary)"}
          strokeWidth="2" strokeDasharray={reference ? "4 4" : undefined} />;
      })}
      {trail && <polyline points={trail.map(([u, v]) => `${x(u)},${y(v)}`).join(" ")}
        fill="none" stroke="currentColor" strokeWidth="1.5" />}
      {markers?.map(([u, v], index) => <circle key={index} cx={x(u)} cy={y(v)} r="4" fill="var(--c-primary)"
        stroke="var(--c-surface)" strokeWidth="1.5" />)}
    </g>
    <g fill="currentColor" fontSize="10">
      {xTicks?.map(value => <text key={value} x={x(value)} y={axisY + 13} textAnchor="middle">{value}</text>)}
      {yTicks?.map(value => <text key={value} x={axisX - 4} y={y(value) + 3} textAnchor="end">{value}</text>)}
    </g>
    <text x="268" y={axisY + 4} fill="currentColor" fontSize="12">{axes[0]}</text>
    <text x={axisX + 4} y="12" fill="currentColor" fontSize="12">{axes[1]}</text>
  </svg></DiagramZoom>;
}

export default function FunctionExplorer({ model, modelId }: { model: FunctionModel; modelId: string }) {
  const [entry, setEntry] = useState(String(model.initial));
  const id = useId();
  const value = entry.trim() ? Number(entry) : NaN;
  const result = Number.isInteger(value) && value >= model.min && value <= model.max ? model.calculate(value) : undefined;
  return <InteractiveExplorer model={modelId} title={model.title} introduction={<p>{model.context}</p>}
    controls={<ExplorerRange id={id} parameter="value" label={model.parameter} value={entry} min={model.min}
      max={model.max} step={1} onChange={(_, next) => setEntry(next)} />}
    onReset={() => setEntry(String(model.initial))} diagram={result && <FunctionGraph {...result.plot} title={model.title} />}
    results={<div role="status">{result ? <dl>{result.readings.map(([label, reading]) => <div key={label}>
      <dt>{label}</dt><dd>{typeof reading === "number" ? Number(reading.toPrecision(6)) : reading}</dd>
    </div>)}</dl> : <p>Enter a whole number from {model.min} to {model.max}.</p>}</div>} />;
}
