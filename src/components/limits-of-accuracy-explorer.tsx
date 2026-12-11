"use client";

import { useState } from "react";
import { checkIgcseFormat, compareRationalValues } from "@/lib/igcse-answer-format";
import { limitsPrediction, type LimitsControl, type LimitsLab, type LimitsMethod } from "@/lib/limits-of-accuracy-model";
import styles from "./number-types-explorer.module.css";

const titles: Record<LimitsLab,string> = {
  "rounding-window": "Rounding Window", "precision-ladder": "Precision Ladder", endpoint: "Endpoint Challenge",
  "endpoint-ops": "Endpoint Operation Lab", "rect-bounds": "Rectangle Bounds Explorer", quotient: "Quotient Bounds Lab",
  fit: "Guaranteed Fit Lab", method: "Choose the Method",
};

function IntervalDiagram({ bounds, measured, candidate }: { bounds: [string,string]; measured: string; candidate?: string }) {
  const [lower, upper] = bounds, width = Number(upper) - Number(lower);
  const x = (value: string) => 70 + 180 * (Number(value) - Number(lower)) / width;
  return <svg role="img" aria-label={`Number line from included ${lower} to excluded ${upper}`} viewBox="0 0 320 90"
    style={{ width: "100%", maxWidth: "25rem" }}>
    <path d="M14 45 H306" stroke="#475c72" />
    <path d="M70 45 H250" stroke="#276387" strokeWidth="3" />
    <circle cx="70" cy="45" r="5" fill="#276387" />
    <circle cx="250" cy="45" r="5" fill="#fff" stroke="#276387" strokeWidth="2" />
    <g textAnchor="middle" fill="currentColor" fontSize="12">
      <text x="70" y="65">{lower}</text><text x="160" y="65">{measured}</text><text x="250" y="65">{upper}</text>
    </g>
    {candidate !== undefined && <g>
      <path d={`M${x(candidate)} 38 l-5 -9 h10 Z`} fill="#9d4a10" />
      <text x={x(candidate)} y="23" textAnchor="middle" fontSize="12" fill="currentColor">{candidate}</text>
    </g>}
  </svg>;
}

function BoundsRectangle({ dimensions }: { dimensions: [string,string] }) {
  const [length, width] = dimensions;
  const aspect = Number(length)/Number(width);
  const w = Math.min(200, 108 * aspect), h = w/aspect;
  const x = (300-w)/2, y = (160-h)/2;
  return <svg role="img" aria-label={`Rectangle with rounded sides ${length} and ${width} centimetres`}
    viewBox="0 0 300 170" style={{ width: "100%", maxWidth: "21rem" }}>
    <rect x={x-5} y={y-5} width={w+10} height={h+10} stroke="#276387" strokeDasharray="4 3" fill="none" />
    <rect x={x} y={y} width={w} height={h} stroke="#276387" fill="#cde5f3" />
    <g fill="#17324a" textAnchor="middle" fontSize="12">
      <text x="150" y={y+15}>{length} cm</text><text x="150" y={y+h-7}>{width} cm</text>
    </g>
  </svg>;
}

export default function LimitsOfAccuracyExplorer({ lab, controls, methods = [] }: {
  lab: LimitsLab; controls: LimitsControl[]; methods?: LimitsMethod[];
}) {
  const [values, setValues] = useState(() => Object.fromEntries(controls.map(control => [control.key,control.value])));
  const [guess, setGuess] = useState("");
  const [feedback, setFeedback] = useState("");
  const prediction = limitsPrediction(lab, values, methods);
  const change = (key: string, value: string | number) => {
    setValues(previous => ({ ...previous,[key]:value }));
    setGuess("");
    setFeedback("");
  };
  const editGuess = (value: string) => { setGuess(value); setFeedback(""); };
  const isCorrect = () => {
    if (prediction.options) return guess === prediction.answer;
    if (lab === "rounding-window") return checkIgcseFormat({kind:"ordered-values"},guess,
      JSON.stringify(prediction.answer.split("; ")),(a,b)=>compareRationalValues(a,b)===0);
    return compareRationalValues(guess,prediction.answer) === 0;
  };
  const figure = prediction.diagram;
  return <section className={"card "+styles.explorer} aria-label={titles[lab]} data-limits-lab={lab}>
    <h3>{titles[lab]}</h3>
    <div className={styles.controls}>{controls.map(control => {
      const value = values[control.key];
      return "options" in control
        ? <label key={control.key}>{control.label}<select value={value} onChange={e=>change(control.key,e.currentTarget.value)}>
          {control.options.map(([id,label])=><option key={id} value={id}>{label}</option>)}</select></label>
        : <label key={control.key}>{control.label} <output>{value}</output><input type="range" min={control.min} max={control.max}
          step={control.step} value={value} onChange={e=>change(control.key,Number(e.currentTarget.value))}/></label>;
    })}</div>
    <p>{prediction.prompt}</p>
    {figure && "bounds" in figure && (lab === "endpoint" || feedback) && <IntervalDiagram {...figure} />}
    {figure && "rectangle" in figure && <BoundsRectangle dimensions={figure.rectangle} />}
    {figure && "endpoints" in figure && feedback && <p>{lab === "fit" ? "Object upper and opening lower" : "Selected endpoints"} · {figure.endpoints.join(" and ")}</p>}
    <div className={styles.controls}>
      {prediction.options
        ? <label>Your prediction<select value={guess} onChange={e=>editGuess(e.currentTarget.value)}>
          <option value="">Choose an answer</option>{[...new Set(prediction.options)].map(a=><option key={a}>{a}</option>)}</select></label>
        : <label>Your prediction<input value={guess} onChange={e=>editGuess(e.currentTarget.value)} /></label>}
      <button type="button" disabled={!guess.trim()} onClick={()=>setFeedback(isCorrect()
        ? "Correct. "+prediction.explanation : "Try again. Check the rounding unit and which endpoints are needed.")}>Check prediction</button>
      <button type="button" onClick={()=>setFeedback(prediction.explanation)}>Show explanation</button>
    </div>
    {feedback && <p role="status">{feedback}</p>}
  </section>;
}
