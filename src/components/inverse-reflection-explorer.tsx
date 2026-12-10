"use client";

import { useCallback, useId, useState } from "react";
import katex from "katex";
import { Select } from "./controls";
import { ExplorerRange, InteractiveExplorer } from "./interactive-explorer";

type Point = [number, number];
const curves = {
  line: { title: "Linear · 2x − 1", fn: (x: number) => 2 * x - 1, from: 0, to: 3, inverse: String.raw`\frac{x+1}{2}` },
  quadratic: { title: "Restricted quadratic · (x − 1)² + 2", fn: (x: number) => (x - 1) ** 2 + 2, from: 1, to: 3, inverse: String.raw`1+\sqrt{x-2}` },
  root: { title: "Square root · √(x + 2) − 1", fn: (x: number) => Math.sqrt(x + 2) - 1, from: -2, to: 7, inverse: "(x+1)^2-2" },
  reciprocal: { title: "Reciprocal branch · 3 + 2/(x + 1)", fn: (x: number) => 3 + 2 / (x + 1), from: -0.97, to: 12, inverse: String.raw`\frac{2}{x-3}-1` },
  self: { title: "Self-inverse · 4 − x", fn: (x: number) => 4 - x, from: 0, to: 4, inverse: "4-x" },
};
type Curve = keyof typeof curves;
const initial = { point: "0.5", reflection: "1" };
const format = (value: number) => Number(value.toFixed(3));
const pointText = ([x, y]: Point) => `(${format(x)}, ${format(y)})`;
const project = (value: number) => 22 + (value + 3) * 20;
const screen = ([x, y]: Point): Point => [project(x), 304 - project(y)];
const polyline = (points: Point[]) => points.map(point => screen(point).join(",")).join(" ");

function ReflectionPlot({ curve, open, t, progress, clip }: {
  curve: Curve; open: boolean; t: number; progress: number; clip: string;
}) {
  const { from, to, fn } = curves[curve];
  const mirror = ([x, y]: Point): Point => [x + progress * (y - x), y + progress * (x - y)];
  const at = (fraction: number): Point => {
    const x = from + fraction * (to - from);
    return [x, fn(x)];
  };
  const points = Array.from({ length: 181 }, (_, i) => at(i / 180));
  const start = at(0), end = at(1), probe = at(t);
  const finite = curve !== "reciprocal";
  const dot = (point: Point, color: string, hollow = false) => {
    const [cx, cy] = screen(point);
    return <circle cx={cx} cy={cy} r={hollow ? "4.5" : "3.6"} stroke={color} strokeWidth="2"
      fill={hollow ? "var(--c-surface)" : color} />;
  };
  const [px, py] = screen(probe), [mx, my] = screen(mirror(probe));
  return <svg viewBox="0 0 304 304" role="img" aria-label="Original graph and its reflection in y equals x, drawn on equal scales">
    <defs><clipPath id={clip}><rect x="22" y="22" width="260" height="260" /></clipPath></defs>
    <g clipPath={`url(#${clip})`} fill="none">
      <path d={`M22 ${screen([0, 0])[1]}H282 M${project(0)} 22V282`} stroke="currentColor" />
      <path d="M22 282L282 22" stroke="currentColor" strokeOpacity="0.55" strokeDasharray="4 4" />
      {!finite && <path d={`M${project(-1)} 22V282 M22 ${screen([0, 3])[1]}H282
        ${progress === 1 ? `M${project(3)} 22V282 M22 ${screen([0, -1])[1]}H282` : ""}`}
        stroke="currentColor" strokeOpacity="0.45" strokeDasharray="2 4" />}
      <polyline points={polyline(points)} stroke="var(--c-primary)" strokeWidth="2.5" />
      <polyline points={polyline(points.map(mirror))} stroke="currentColor" strokeWidth="2" strokeDasharray="6 4" />
      <line x1={px} y1={py} x2={mx} y2={my} stroke="currentColor" strokeOpacity="0.65" />
      {finite && <>{dot(start, "var(--c-primary)")}{dot(mirror(start), "currentColor")}
        {dot(end, "var(--c-primary)", open)}{dot(mirror(end), "currentColor", open)}</>}
      {dot(probe, "var(--c-primary)", open && t === 1)}
      {dot(mirror(probe), "currentColor", open && t === 1)}
    </g>
    <text x="288" y={screen([0, 0])[1] + 4} fontSize="14">x</text>
    <text x={project(0)} y="16" fontSize="14">y</text>
    <text x="238" y="18" fontSize="13">y = x</text>
  </svg>;
}

export default function InverseReflectionExplorer() {
  const id = useId();
  const [curve, setCurve] = useState<Curve>("quadratic");
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState(initial);
  const change = useCallback((key: string, value: string) => setValues(p => ({ ...p, [key]: value })), []);
  const t = Number(values.point), progress = Number(values.reflection);
  const valid = values.point.trim() && values.reflection.trim() && t >= 0 && t <= 1 && progress >= 0 && progress <= 1;
  const { from, to, fn, inverse } = curves[curve];
  const x = from + t * (to - from), y = fn(x);
  const excluded = curve !== "reciprocal" && open && t === 1;
  const a = fn(from), b = fn(to), increasing = a < b;
  const domain = curve === "reciprocal" ? String.raw`(3,\infty)` :
    `${!increasing && open ? "(" : "["}${Math.min(a, b)},${Math.max(a, b)}${increasing && open ? ")" : "]"}`;
  return <InteractiveExplorer model="inverse-reflection" title="Inverse reflection explorer"
    introduction={<p>Compare the solid original curve with its dashed reflection across the line y = x.</p>}
    controls={<>
      <label htmlFor={id + "curve"}>Function</label>
      <Select id={id + "curve"} value={curve} onChange={e => setCurve(e.target.value as Curve)}>
        {Object.entries(curves).map(([key, config]) => <option key={key} value={key}>{config.title}</option>)}
      </Select>
      {curve !== "reciprocal" && <label><input type="checkbox" checked={open} onChange={e => setOpen(e.target.checked)} /> Open right endpoint</label>}
      <ExplorerRange id={id + "point"} parameter="point" label="Point along curve" min={0} max={1}
        step={0.01} value={values.point} onChange={change} />
      <ExplorerRange id={id + "reflection"} parameter="reflection" label="Reflection progress" min={0} max={1}
        step={0.01} value={values.reflection} onChange={change} />
    </>}
    onReset={() => { setCurve("quadratic"); setOpen(false); setValues(initial); }}
    diagram={valid && <ReflectionPlot curve={curve} open={curve !== "reciprocal" && open} t={t} progress={progress} clip={id + "-plot"} />}
    results={valid ? <div aria-live="polite">
      <p>{excluded ? "Excluded endpoint" : "Original point"} {pointText([x, y])} · {excluded ? "Excluded inverse endpoint" : "Inverse point"} {pointText([y, x])}</p>
      {progress < 1 && <p>The dashed curve is partway through the reflection.</p>}
      <p dangerouslySetInnerHTML={{ __html: katex.renderToString(String.raw`f^{-1}(x)=${inverse},\quad x\in${domain}`) }} />
      {curve === "reciprocal" && <p>The graph shows a window of the unbounded branch.</p>}
    </div> : <p role="alert">Enter a value from 0 to 1 for each control.</p>}
    prompt="Before reflecting, predict where an open endpoint goes. Could the reflected endpoint become included?"
  />;
}
