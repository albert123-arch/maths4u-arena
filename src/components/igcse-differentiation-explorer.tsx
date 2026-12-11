"use client";

import { useId, useRef, useState, type PointerEvent } from "react";
import katex from "katex";
import { checkExact } from "@/lib/exact-answer";
import { differentiationModel, differentiationNumber, differentiationParameters, type DifferentiationLab } from "@/lib/igcse-differentiation-model";
import { functionGraphPaths, graphTicks, type Coordinate } from "@/lib/igcse-function-graphs-model";
import { Button, Input, Select } from "./controls";
import { DiagramZoom } from "./diagram-zoom";
import { MathContent } from "./ui";
import styles from "./number-types-explorer.module.css";

const grid = { left: 62, right: 456, top: 22, bottom: 262 };
const size = { width: 480, height: 292 };
type Model = ReturnType<typeof differentiationModel>;
const number = differentiationNumber;

function Equation({ tex }: { tex: string }) {
  return <MathContent html={katex.renderToString(tex)} />;
}

function Plot({ model, reveal, drawing, strokes, draft, handlers, chart }: {
  model: Model; reveal: boolean; drawing?: "tangent" | "sketch"; strokes: Coordinate[][]; draft: Coordinate[];
  handlers: { onPointerDown: (e: PointerEvent<SVGSVGElement>) => void; onPointerMove: (e: PointerEvent<SVGSVGElement>) => void; onPointerUp: (e: PointerEvent<SVGSVGElement>) => void };
  chart: React.RefObject<SVGSVGElement | null>;
}) {
  const clip = useId();
  const [lo, hi, min, max] = model.window;
  const sx = (x: number) => grid.left + (x - lo) * (grid.right - grid.left) / (hi - lo);
  const sy = (y: number) => grid.bottom - (y - min) * (grid.bottom - grid.top) / (max - min);
  const coordinatePoints = (points: Coordinate[]) => points.map(([x, y]) => `${sx(x)},${sy(y)}`).join(" ");
  const screenPoints = (points: Coordinate[]) => points.map(point => point.join(",")).join(" ");
  const graph = (valueAt: Model["valueAt"], color: string, key: string, dashed = false) =>
    functionGraphPaths({ valueAt, window: model.window, rule: "", inputs: [] }).map((trace, i) =>
      <polyline key={i} points={coordinatePoints(trace)} stroke={color} strokeWidth="2.6" strokeDasharray={dashed ? "6 4" : undefined}
        fill="none" data-diff-curve={key} />);
  const base = model.secant;
  return <svg ref={chart} xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${size.width} ${size.height}`} width={size.width} height={size.height}
    aria-label={drawing === "sketch" && !reveal ? "Blank axes for the cubic sketch" : "Curve and gradient model on labelled axes"}
    role="img" data-diff-plot style={{ width: "100%", height: "auto", touchAction: drawing ? "none" : undefined, cursor: drawing ? "crosshair" : undefined }}
    {...(drawing && { ...handlers, onPointerCancel: handlers.onPointerUp, onLostPointerCapture: handlers.onPointerUp })}>
    <rect width={size.width} height={size.height} fill="#fff" />
    <defs><clipPath id={clip}><rect x={grid.left} y={grid.top} width={grid.right - grid.left} height={grid.bottom - grid.top} /></clipPath></defs>
    <g fill="#243348" fontSize="12" fontFamily="Arial, sans-serif">
      {graphTicks(lo, hi).map(x => <g key={x}>
        <path d={`M${sx(x)} ${grid.top}V${grid.bottom}`} stroke="#e2e8f0" />
        <text x={sx(x)} y="280" textAnchor="middle">{number(x)}</text>
      </g>)}
      {graphTicks(min, max).map(y => <g key={y}>
        <path d={`M${grid.left} ${sy(y)}H${grid.right}`} stroke="#e2e8f0" />
        <text x={grid.left - 7} y={sy(y) + 4} textAnchor="end">{number(y)}</text>
      </g>)}
      <path d={`M${grid.left} ${sy(0)}H${grid.right} M${sx(0)} ${grid.top}V${grid.bottom}`} stroke="#243348" />
      <text x={grid.right + 6} y={sy(0) + 4}>x</text>
      <text x={sx(0) + 5} y={grid.top - 6}>y</text>
      <g clipPath={`url(#${clip})`}>
        {drawing !== "sketch" && graph(model.valueAt, "#096a73", "function")}
        {base && <>
          <polyline points={coordinatePoints([base.contact, base.second])} fill="none" stroke="#6243a0" strokeWidth="2.6" />
          {[base.contact, base.second].map(([x, y], i) => <g key={i} fill="#243348">
            <circle cx={sx(x)} cy={sy(y)} r="4" />
            <text x={sx(x) + (i ? 8 : -14)} y={sy(y) - 8}>{i ? "Q" : "P"}</text>
          </g>)}
        </>}
        {reveal && <g data-diff-reference>
          {drawing === "sketch" && graph(model.valueAt, "#096a73", "function")}
          {!drawing && graph(model.slopeAt, "#6243a0", "derivative", true)}
          {model.stationary?.map(([x, y], i) => <g key={x} fill="#92360c">
            <circle cx={sx(x)} cy={sy(y)} r="4" />
            <text x={sx(x) + 8} y={sy(y) + (i ? 16 : -8)}>{`(${number(x)}, ${number(y)})`}</text>
          </g>)}
          {base && <>
            {graph(x => base.contact[1] + base.tangentSlope * (x - base.contact[0]), "#92360c", "tangent", true)}
            <polyline points={coordinatePoints([base.contact, [base.contact[0] + 1, base.contact[1]],
              [base.contact[0] + 1, base.contact[1] + base.tangentSlope]])} fill="none" stroke="#92360c" strokeWidth="1.8" />
          </>}
        </g>}
        <g stroke="#963915" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" fill="none">
          {strokes.map((stroke, i) => <polyline key={i} points={screenPoints(stroke)} data-diff-stroke />)}
          {draft.length > 1 && <polyline points={screenPoints(draft)} />}
        </g>
      </g>
    </g>
  </svg>;
}

async function saveDrawing(svg: SVGSVGElement) {
  const copy = svg.cloneNode(true) as SVGSVGElement;
  copy.querySelector("[data-diff-reference]")?.remove();
  const source = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(copy)], { type: "image/svg+xml;charset=utf-8" }));
  try {
    const img = new window.Image();
    img.src = source;
    await img.decode();
    const canvas = document.createElement("canvas");
    canvas.width = size.width * 2;
    canvas.height = size.height * 2;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Canvas unavailable");
    context.drawImage(img, 0, 0, canvas.width, canvas.height);
    const link = document.createElement("a");
    link.download = "differentiation-drawing.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  } finally {
    URL.revokeObjectURL(source);
  }
}

export default function IgcseDifferentiationExplorer({ lab, title, introduction }: { lab: DifferentiationLab; title: string; introduction: string }) {
  const heading = useId(), chart = useRef<SVGSVGElement>(null);
  const parameters = differentiationParameters[lab];
  const [values, setValues] = useState(() => parameters.map(parameter => parameter.initial));
  const [reveal, setReveal] = useState(false), [prediction, setPrediction] = useState("");
  const [feedback, setFeedback] = useState(""), [drawingStatus, setDrawingStatus] = useState("");
  const [strokes, setStrokes] = useState<Coordinate[][]>([]), [draft, setDraft] = useState<Coordinate[]>([]);
  const active = useRef<{ pointer: number; points: Coordinate[] } | null>(null);
  const drawing = lab === "tangent-estimates" ? "tangent" : lab === "sketching-with-turns" ? "sketch" : undefined;
  const model = differentiationModel(lab, values[0], values[1]);
  function change(i: number, value: number) {
    setValues(values.map((previous, index) => index === i ? value : previous));
    setReveal(false);
    setPrediction("");
    setFeedback("");
    setDrawingStatus("");
    setStrokes([]);
    setDraft([]);
    active.current = null;
  }
  function position(event: PointerEvent<SVGSVGElement>) {
    const transform = event.currentTarget.getScreenCTM();
    return transform ? new DOMPoint(event.clientX, event.clientY).matrixTransform(transform.inverse()) : undefined;
  }
  function begin(event: PointerEvent<SVGSVGElement>) {
    const point = position(event);
    if (!point || event.button !== 0 || active.current || strokes.length >= 80 ||
      point.x < grid.left || point.x > grid.right || point.y < grid.top || point.y > grid.bottom) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const points: Coordinate[] = [[point.x, point.y]];
    active.current = { pointer: event.pointerId, points };
    setDraft(points);
  }
  function move(event: PointerEvent<SVGSVGElement>) {
    const point = position(event), current = active.current;
    if (!point || !current || current.pointer !== event.pointerId || current.points.length >= 600) return;
    const sample: Coordinate = [Math.max(grid.left, Math.min(grid.right, point.x)), Math.max(grid.top, Math.min(grid.bottom, point.y))];
    const next = drawing === "tangent" ? [current.points[0], sample] : [...current.points, sample];
    active.current = { ...current, points: next };
    setDraft(next);
  }
  function end(event: PointerEvent<SVGSVGElement>) {
    const current = active.current;
    if (!current || current.pointer !== event.pointerId) return;
    active.current = null;
    setDraft([]);
    if (current.points.length < 2) return;
    setStrokes(previous => [...previous, current.points]);
    setDrawingStatus("Stroke added.");
  }
  return <section className={"card " + styles.explorer} aria-labelledby={heading} data-differentiation-lab={lab}>
    <h3 id={heading}>{title}</h3>
    <p>{introduction}</p>
    <div className={styles.controls}>
      {parameters.map(({ label, min, max, step }, i) => {
        const value = values[i];
        const nonzero = i === 1 && (lab === "classify-turns" || lab === "sketching-with-turns");
        return <label key={label}>{label}{nonzero
          ? <Select value={value} onChange={event => change(i, Number(event.target.value))}>
            {[-2,-1.5,-1,-.5,.5,1,1.5,2].map(option => <option key={option} value={option}>{option}</option>)}
          </Select>
          : <><output aria-hidden="true"> {number(value)}</output><input aria-label={label} type="range" {...{ min, max, step, value }}
            onChange={event => change(i, Number(event.target.value))} /></>}</label>;
      })}
    </div>
    <Equation tex={`y=${model.rule}`} />
    <form onSubmit={event => {
      event.preventDefault();
      try {
        setFeedback(checkExact(model.prediction, prediction) ? "Correct prediction." : "Try again using the current curve.");
      } catch {
        setFeedback("Check the answer format and try again.");
      }
    }}>
      <div className={styles.controls}>
        <label>{model.prediction.label}{model.prediction.options
          ? <Select required value={prediction} onChange={event => setPrediction(event.target.value)}>
            <option value="">Choose</option>
            {Object.entries(model.prediction.options).map(([key, text]) => <option key={key} value={key}>{text}</option>)}
          </Select>
          : <Input required value={prediction} onChange={event => setPrediction(event.target.value)} />}</label>
        <Button type="submit">Check prediction</Button>
      </div>
      <p role="status">{feedback}</p>
    </form>
    <DiagramZoom><Plot model={model} reveal={reveal} drawing={drawing} strokes={strokes} draft={draft} chart={chart}
      handlers={{ onPointerDown: begin, onPointerMove: move, onPointerUp: end }} /></DiagramZoom>
    {model.secant && <p>Secant gradient: <output data-diff-secant>{number(model.secant.slope)}</output>. The solid purple segment joins P and Q.</p>}
    {drawing && <p>{drawing === "tangent" ? "Drag a line through P or draw it on paper. Use a separate line for each side of a rise/run triangle." : "Draw the curve on these axes or sketch it on paper."} A teacher reviews the drawing and reasoning.</p>}
    <div className={styles.controls}>
      <Button type="button" aria-pressed={reveal} onClick={() => setReveal(!reveal)}>{reveal ? "Hide model" : "Reveal model"}</Button>
      {drawing && <>
        <Button type="button" disabled={!strokes.length} onClick={() => { setStrokes(strokes.slice(0, -1)); setDrawingStatus("Last stroke removed."); }}>Undo stroke</Button>
        <Button type="button" disabled={!strokes.length} onClick={() => { setStrokes([]); setDrawingStatus("Drawing cleared."); }}>Clear drawing</Button>
        <Button type="button" disabled={!strokes.length} onClick={async () => {
          if (!chart.current) return;
          try { await saveDrawing(chart.current); setDrawingStatus("Drawing downloaded. Attach it to your work for review."); }
          catch { setDrawingStatus("The drawing could not be downloaded. Try again."); }
        }}>Download drawing</Button>
      </>}
    </div>
    {drawing && <p role="status">{drawingStatus}</p>}
    {reveal && <div>
      <Equation tex={`\\frac{dy}{dx}=${model.derivative}`} />
      {!drawing && <p>Solid teal shows the function. Dashed purple shows its derivative.</p>}
      <p>{model.explanation}</p>
      {model.tangentEquation && <Equation tex={`y=${model.tangentEquation}`} />}
    </div>}
  </section>;
}
