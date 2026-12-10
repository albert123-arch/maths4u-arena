"use client";

import { useCallback, useId, useState } from "react";
import katex from "katex";
import { ExplorerRange, InteractiveExplorer } from "./interactive-explorer";

const parameters = [
  { key: "a", label: "Centre x", min: -3, max: 3, step: 1, initial: 0 },
  { key: "b", label: "Centre y", min: -3, max: 3, step: 1, initial: 0 },
  { key: "r", label: "Radius", min: 1, max: 6, step: 1, initial: 5 },
  { key: "angle", label: "Line normal direction (degrees)", min: 0, max: 180, step: 15, initial: 90 },
  { key: "offset", label: "Signed perpendicular offset", min: -8, max: 8, step: 0.5, initial: 3 },
];
const initial = Object.fromEntries(parameters.map(({ key, initial }) => [key, String(initial)]));
type Point = [number, number];
const format = (n: number) => Number(n.toFixed(3));
const pointText = ([x, y]: Point) => `(${format(x)}, ${format(y)})`;
const screen = ([x, y]: Point): Point => [172 + 12 * x, 172 - 12 * y];
const centredSquare = (axis: string, centre: number) => centre === 0
  ? axis + "^2"
  : `(${axis}${centre > 0 ? "-" : "+"}${Math.abs(centre)})^2`;

function segment(from: Point, to: Point) {
  return `M${screen(from).join(",")} L${screen(to).join(",")}`;
}

function dot(point: Point, label: string, fill: string, dy = -8) {
  const [x, y] = screen(point);
  return <g key={label} fill={fill}>
    <circle cx={x} cy={y} r="3.8" />
    <text x={x + 7} y={y + dy} fontSize="13">{label}</text>
  </g>;
}

function lineCircleView({ a, b, r, angle, offset, clip }: {
  a: number; b: number; r: number; angle: number; offset: number; clip: string;
}) {
  const radians = angle * Math.PI / 180;
  const nx = angle === 90 ? 0 : Math.cos(radians);
  const ny = angle === 0 || angle === 180 ? 0 : Math.sin(radians);
  const centre: Point = [a, b];
  const foot: Point = [a + offset * nx, b + offset * ny];
  const along = (t: number): Point => [foot[0] - t * ny, foot[1] + t * nx];
  const gap = r ** 2 - offset ** 2;
  const halfChord = Math.sqrt(Math.max(0, gap));
  const intersections = gap > 0 ? [along(-halfChord), along(halfChord)] : gap === 0 ? [foot] : [];
  const [cx, cy] = screen(centre);
  const relation = gap > 0 ? "Secant · two intersections" : gap === 0 ? "Tangent · one intersection" : "No real intersections";
  const discriminant = 4 * (ny === 0 ? 1 : ny ** 2) * gap;
  const circle = `${centredSquare("x", a)}+${centredSquare("y", b)}=${r ** 2}`;
  const [A, B] = [format(nx), format(ny)];
  const line = B === 0 ? `X=${offset / nx}` : A === 0 ? `Y=${offset}` :
    `${A}X + ${B}Y \\approx ${offset}`;
  const delta = ny === 0 || ny === 1 || gap === 0 ? "=" : "\\approx";
  const formulas = katex.renderToString(
    `\\begin{gathered}${circle}\\\\${line}\\\\ d=${Math.abs(offset)},\\quad r^2-d^2=${gap},\\quad \\Delta${delta} ${format(discriminant)}\\end{gathered}`,
    { displayMode: true },
  );
  return { diagram: <svg viewBox="0 0 344 344" role="img"
    aria-label="Circle, line and intersection points on equal coordinate scales">
    <defs><clipPath id={clip}><rect x="16" y="16" width="312" height="312" /></clipPath></defs>
    <g clipPath={`url(#${clip})`} fill="none">
      <path d="M16 172H328 M172 16V328" stroke="currentColor" strokeOpacity="0.65" />
      <circle cx={cx} cy={cy} r={12 * r} stroke="var(--c-primary)" strokeWidth="2.5" />
      <path d={segment(along(-30), along(30))} stroke="currentColor" strokeWidth="2" />
      <path d={segment(centre, foot)} stroke="currentColor" strokeDasharray="4 4" />
      {gap > 0 && <path d={segment(intersections[0], intersections[1])} stroke="var(--c-primary)" strokeWidth="4" />}
      {dot(centre, "C", "currentColor")}
      {gap !== 0 && offset !== 0 && dot(foot, "H", "currentColor", 14)}
      {intersections.map((point, i) => dot(point, gap === 0 ? "T" : i === 0 ? "A" : "B", "var(--c-primary)"))}
    </g>
    <text x="331" y="176" fontSize="13">x</text>
    <text x="178" y="15" fontSize="13">y</text>
  </svg>, results: <div aria-live="polite">
    <p><strong>{relation}</strong></p>
    <div className="math-content" dangerouslySetInnerHTML={{ __html: formulas }} />
    {gap > 0 && <p>A ≈ {pointText(intersections[0])} · B ≈ {pointText(intersections[1])}
      {" · Chord length ≈ "}{format(2 * halfChord)}</p>}
    {gap === 0 && <p>T ≈ {pointText(foot)}</p>}
    <p>Here X = x − a and Y = y − b. {ny === 0 ? "For a vertical line, fix X first and solve for Y." :
      "Eliminate Y to connect the sign of the discriminant to the number of intersections."}</p>
  </div> };
}

export default function LineCircleExplorer() {
  const id = useId();
  const [values, setValues] = useState(initial);
  const change = useCallback((key: string, value: string) => setValues(previous => ({ ...previous, [key]: value })), []);
  const numbers = Object.fromEntries(parameters.map(({ key }) => [key, Number(values[key])]));
  const valid = parameters.every(({ key, min, max, step }) =>
    values[key].trim() && numbers[key] >= min && numbers[key] <= max && Number.isInteger((numbers[key] - min) / step));
  const view = valid ? lineCircleView({
    a: numbers.a, b: numbers.b, r: numbers.r, angle: numbers.angle, offset: numbers.offset, clip: id + "-plot",
  }) : undefined;

  return <InteractiveExplorer model="line-circle" title="Line and circle intersections"
    introduction={<p>Move the line along its normal and compare its distance from the centre with the radius.</p>}
    controls={parameters.map(({ key, label, min, max, step }) => <ExplorerRange key={key} id={id + "-" + key}
      parameter={key} label={label} min={min} max={max} step={step} value={values[key]} onChange={change} />)}
    onReset={() => setValues(initial)}
    diagram={view?.diagram}
    results={view?.results ?? <p role="alert">Use the values and increments shown by the controls.</p>}
    prompt="Predict how many intersections remain when the signed offset changes sign, but its magnitude stays the same."
  />;
}
