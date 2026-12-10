"use client";

import { useCallback, useId, useState } from "react";
import katex from "katex";
import { Select } from "./controls";
import { ExplorerRange, InteractiveExplorer } from "./interactive-explorer";

const duration = 8;
const initial = { velocity: "8", acceleration: "-2", time: "3" };
const ranges = {
  velocity: { label: "Initial velocity (m/s)", min: -15, max: 15, step: 1 },
  acceleration: { label: "Acceleration (m/s²)", min: -5, max: 5, step: 0.5 },
  time: { label: "Elapsed time (s)", min: 0, max: duration, step: 0.05 },
};
const views = { velocity: "Velocity (m/s)", position: "Displacement (m)", acceleration: "Acceleration (m/s²)" };
type View = keyof typeof views;
type Parameter = keyof typeof initial;
const parameters = Object.keys(ranges) as Parameter[];
const format = (n: number) => Number(n.toFixed(4));
const formula = katex.renderToString(String.raw`v=u+at,\quad s=ut+\tfrac12 at^2`, { displayMode: true });

function travelled(u: number, v: number, t: number) {
  if (u * v >= 0) return Math.abs((u + v) * t / 2);
  const turn = t * Math.abs(u) / (Math.abs(u) + Math.abs(v));
  return (Math.abs(u) * turn + Math.abs(v) * (t - turn)) / 2;
}

function MotionDiagram({ u, a, t, view }: { u: number; a: number; t: number; view: View }) {
  const velocity = (time: number) => u + a * time;
  const position = (time: number) => (u + a * time / 2) * time;
  const fn = { velocity, position, acceleration: () => a }[view];
  const points = Array.from({ length: 33 }, (_, i) => fn(i * duration / 32));
  const low = Math.min(-1, ...points), high = Math.max(1, ...points);
  const pad = (high - low) * 0.08;
  const x = (time: number) => 42 + 300 * time / duration;
  const y = (value: number) => 176 - 148 * (value - low + pad) / (high - low + 2 * pad);
  const zero = y(0);
  const turn = a === 0 ? NaN : -u / a;
  const intervals = turn > 0 && turn < t ? [[0, turn], [turn, t]] : [[0, t]];
  return <svg viewBox="0 0 370 207" role="img" aria-label={views[view] + " against time"}>
    <path d={`M${x(0)} 27V177 M${x(0)} ${zero}H349`} fill="none" stroke="currentColor" strokeOpacity=".55" />
    {view === "velocity" && t > 0 && intervals.map(([start, end]) =>
      <path key={start} d={`M${x(start)} ${zero}V${y(velocity(start))}L${x(end)} ${y(velocity(end))}V${zero}Z`}
        fill={velocity((start + end) / 2) < 0 ? "var(--c-warning-text)" : "var(--c-primary)"} fillOpacity=".24" />)}
    <polyline points={points.map((v, i) => `${x(i * duration / 32)},${y(v)}`).join(" ")}
      stroke="var(--c-primary)" strokeWidth="2.5" fill="none" />
    <path d={`M${x(t)} 27V177`} fill="none" stroke="currentColor" strokeDasharray="4 4" />
    <circle cx={x(t)} cy={y(fn(t))} r="4" fill="currentColor" />
    <g fontSize="12" fill="currentColor">
      <text x="42" y="17">{views[view]}</text>
      <text x="35" y={zero + 4} textAnchor="end">0</text>
      <text x={x(duration)} y="197" textAnchor="middle">{duration} s</text>
      <text x={x(t)} y="197" textAnchor="middle" visibility={t >= 7 ? "hidden" : "visible"}>{format(t)} s</text>
    </g>
  </svg>;
}

export default function UniformAccelerationExplorer() {
  const id = useId();
  const [values, setValues] = useState(initial);
  const [view, setView] = useState<View>("velocity");
  const change = useCallback((key: string, value: string) => setValues(previous => ({ ...previous, [key]: value })), []);
  const u = Number(values.velocity), a = Number(values.acceleration), t = Number(values.time);
  const valid = parameters.every(key => {
    const value = Number(values[key]);
    const { min, max, step } = ranges[key];
    const steps = (value - min) / step;
    return values[key] !== "" && value >= min && value <= max && Math.abs(steps - Math.round(steps)) < 1e-9;
  });
  const v = u + a * t;
  return <InteractiveExplorer model="uniform-acceleration" title="Uniform acceleration explorer"
    introduction={<p>Set the initial velocity, acceleration and elapsed time to compare displacement and distance.</p>}
    controls={<>
      {parameters.map(key => <ExplorerRange key={key} id={id + key} parameter={key} value={values[key]}
        onChange={change} {...ranges[key]} />)}
      <label htmlFor={id + "graph"}>Graph</label>
      <Select id={id + "graph"} value={view} onChange={event => setView(event.target.value as View)}>
        {Object.entries(views).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
      </Select>
    </>}
    onReset={() => { setValues(initial); setView("velocity"); }}
    diagram={valid && <MotionDiagram u={u} a={a} t={t} view={view} />}
    results={<>
      <div className="math-content" dangerouslySetInnerHTML={{ __html: formula }} />
      {valid ? <div role="status">
        <p>Velocity: {format(v)} m/s</p>
        <p>Displacement: {format((u + v) * t / 2)} m</p>
        <p>Distance: {format(travelled(u, v, t))} m</p>
      </div> : <p role="alert">Enter each value within the slider range using the marked step.</p>}
    </>}
    prompt="When does the particle turn around? What happens to displacement and distance after that time?"
  />;
}
