"use client";

import { useId, useState } from "react";
import katex from "katex";
import { checkExact } from "@/lib/exact-answer";
import { functionGraphPaths, graphTicks, type Coordinate } from "@/lib/igcse-function-graphs-model";
import { functionsControls, functionsModel, type FunctionsLab } from "@/lib/igcse-functions-model";
import { Button, Input, Select } from "./controls";
import { DiagramZoom } from "./diagram-zoom";
import { MathContent } from "./ui";
import styles from "./number-types-explorer.module.css";

type Plot = NonNullable<ReturnType<typeof functionsModel>["plot"]>;
const color = { function: "#315f8b", inverse: "#087374", guide: "#805116" };

function FunctionsPlot({ plot, revealed }: { plot: Plot; revealed: boolean }) {
  const clip = useId();
  const { limit, segment } = plot;
  const left = 35, top = 21, size = 280, midX = left + size/2, midY = top + size/2;
  const scale = size / (2*limit);
  const x = (n: number) => midX + n*scale, y = (n: number) => midY - n*scale;
  const xy = (coords: Coordinate[]) => coords.map(([u,v]) => `${x(u)},${y(v)}`).join(" ");
  const ticks = graphTicks(-limit,limit);
  return <svg viewBox="0 0 338 330" width="338" height="330" role="img"
    aria-label="Function plot with equally scaled x and y axes" style={{ width: "100%", height: "auto" }} data-functions-plot>
    <rect width="338" height="330" fill="#fff" />
    <defs><clipPath id={clip}><rect x={left} y={top} width={size} height={size} /></clipPath></defs>
    <g fill="#253549" fontFamily="Arial, sans-serif" fontSize="11">
      {ticks.map(n => <g key={n}>
        <path d={`M${x(n)} ${top}v${size} M${left} ${y(n)}h${size}`} fill="none" stroke="#dae5eb" />
        <text x={x(n)} y={top+size+15} textAnchor="middle">{n}</text>
        <text x={left-6} y={y(n)+4} textAnchor="end">{n}</text>
      </g>)}
      <path d={`M${midX} ${top}v${size} M${left} ${midY}h${size}`} stroke="#253549" fill="none" />
      <text x={left+size+7} y={midY+4}>x</text>
      <text x={midX+7} y={top-7}>y</text>
      <g clipPath={`url(#${clip})`}>
        {segment && <polyline points={xy(segment)} fill="none" stroke={color.function} strokeWidth="2.6" />}
        {plot.curves.filter(curve => revealed || !curve.after).flatMap(({kind,valueAt,straight}, i) =>
          functionGraphPaths({ rule:"", window:[-limit,limit,-limit,limit], inputs:[], valueAt, straight }).map((trace,j) =>
            <polyline key={`${i}-${j}`} points={xy(trace)} fill="none" stroke={color[kind]} strokeWidth="2.6"
              strokeDasharray={kind === "guide" ? "6 4" : undefined} data-functions-curve={kind} />))}
        {plot.points.filter(point => revealed || !point.after).map(({at:[u,v],kind,open,label},i) =>
          <g key={i} fill={color[kind]} data-functions-point={kind} data-x={u} data-y={v}>
            <circle cx={x(u)} cy={y(v)} r="4.3" fill={open ? "white" : color[kind]} stroke={color[kind]} strokeWidth="2" data-endpoint={open?"open":"closed"} />
            {label && <text x={x(u)+6} y={y(v)-8}>{label}</text>}
          </g>)}
      </g>
    </g>
  </svg>;
}

export default function IgcseFunctionsExplorer({ lab, title }: { lab: FunctionsLab; title: string }) {
  const heading = useId(), controls = functionsControls[lab];
  const [values,setValues] = useState(() => Object.fromEntries(controls.map(control => [control.key,control.initial])));
  const [prediction,setPrediction] = useState(""), [feedback,setFeedback] = useState(""), [revealed,setRevealed] = useState(false);
  const model = functionsModel(lab,values);
  function change(key: string, value: string) {
    setValues(previous => ({...previous,[key]:Number(value)}));
    setPrediction("");
    setFeedback("");
    setRevealed(false);
  }
  function attempt() {
    if (revealed) { setRevealed(false); setFeedback(""); return; }
    try {
      const correct = checkExact(model.prediction,prediction);
      setFeedback(correct ? "Correct prediction." : "Compare your prediction with the worked steps.");
      setRevealed(true);
    } catch { setFeedback("Check the answer format and try again."); }
  }
  return <section className={"card "+styles.explorer} aria-labelledby={heading} data-functions-lab={lab}>
    <h3 id={heading}>{title}</h3>
    <div className={styles.controls}>
      {controls.map(control => {
        const {key,label} = control, value = values[key];
        return <label key={key}>{label}{"options" in control
          ? <Select value={value} onChange={event => change(key,event.target.value)}>
            {control.options.map(([option,name]) => <option key={option} value={option}>{name}</option>)}
          </Select>
          : <><output aria-hidden="true"> {value}</output><input aria-label={label} type="range" min={control.min} max={control.max}
              step={control.step ?? 1} value={value} onChange={event => change(key,event.target.value)} /></>}</label>;
      })}
    </div>
    {model.formula && <MathContent html={katex.renderToString(model.formula)} />}
    {model.examples && <table data-functions-examples>
      <thead><tr><th scope="col">Input</th><th scope="col">Output</th></tr></thead>
      <tbody>{model.examples.map(([input, output]) => <tr key={input}><th scope="row">{input}</th><td>{output}</td></tr>)}</tbody>
    </table>}
    <form onSubmit={event => { event.preventDefault(); attempt(); }}>
      <div className={styles.controls}>
        <label>{model.prediction.label}{model.prediction.options
          ? <Select required value={prediction} onChange={event=>setPrediction(event.target.value)}>
            <option value="">Choose</option>
            {Object.entries(model.prediction.options).map(([key,label])=><option key={key} value={key}>{label}</option>)}
          </Select>
          : <Input required value={prediction} onChange={event=>setPrediction(event.target.value)} />}</label>
        <Button type="submit">{revealed ? "Hide result" : "Check prediction and reveal"}</Button>
      </div>
      <p role="status">{feedback}</p>
    </form>
    {model.machine && <ol data-functions-machine>{model.machine.map(({label,value,after}) =>
      <li key={label}>{label} <strong>{!after || revealed ? value : "?"}</strong></li>)}</ol>}
    {model.plot && <DiagramZoom><FunctionsPlot plot={model.plot} revealed={revealed} /></DiagramZoom>}
    {revealed && <div data-functions-result>
      {model.result && <MathContent html={katex.renderToString(model.result)} />}
      {lab === "inverse-linear" && <p>Blue shows the original function. Teal shows the inverse. The dashed line is the line of reflection.</p>}
      <p>{model.reasoning}</p>
    </div>}
  </section>;
}
