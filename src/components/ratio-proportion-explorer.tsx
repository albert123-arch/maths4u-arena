"use client";

import { useState } from "react";
import { checkRatioPrediction, ratioPrediction, type RatioControl, type RatioFigure, type RatioLab, type RatioMethod } from "@/lib/ratio-proportion-model";
import styles from "./number-types-explorer.module.css";

export function RatioDiagram({ figure }: { figure: RatioFigure }) {
  switch (figure.kind) {
    case "table":
      return <table>
        <thead><tr>{figure.headings.map((heading,index)=><th key={index} scope="col">{heading}</th>)}</tr></thead>
        <tbody><tr>{figure.values.map((value,index)=><td key={index}>{value}</td>)}</tr></tbody>
      </table>;
    case "strip": {
      const partWidth = 178 / Math.max(...figure.parts);
      return <svg role="img" aria-label={"Equal-sized parts in ratio "+figure.parts.join(":")} width="100%" viewBox={"0 0 320 "+38*figure.parts.length}>
        {figure.parts.map((parts,index) => <g key={index} transform={"translate(0,"+38*index+")"}>
          <text x="12" y="24" fill="currentColor" fontSize="15">{"ABC"[index]}</text>
          {Array.from({length:parts},(_,part)=><rect key={part} x={34+partWidth*part} y="6" width={partWidth-2} height="24" rx="2"
            fill={index===1 ? "#bdf0db" : "#cbe5f4"} stroke={index===1 ? "#17654e" : "#276387"} />)}
          <text x={42+parts*partWidth} y="24" fill="currentColor" fontSize="14">{figure.shares?.[index] ?? parts+" parts"}</text>
        </g>)}
      </svg>;
    }
    case "scale":
      return <svg role="img" aria-label={figure.centimetres+" centimetres on the map represents "+figure.kilometres+" kilometres"}
        width="100%" viewBox="0 0 320 118">
        <path d="M48 32 H274 M48 78 H274 M48 26 V38 M48 72 V84 M274 26 V38 M274 72 V84"
          stroke="currentColor" fill="none" />
        <path d="M48 39 V71 M274 39 V71" stroke="currentColor" strokeDasharray="3 4" />
        <g fill="currentColor" fontSize="14">
          <text x="48" y="20" textAnchor="middle">0</text><text x="274" y="20" textAnchor="end">{figure.centimetres} cm</text>
          <text x="48" y="104" textAnchor="middle">0</text><text x="274" y="104" textAnchor="end">{figure.kilometres} km</text>
        </g>
      </svg>;
    case "value": {
      const max = Math.max(...figure.lengths);
      return <svg role="img" aria-label={"A costs "+figure.prices[0]+" dollars per kg and B costs "+figure.prices[1]+" dollars per kg"}
        width="100%" viewBox="0 0 320 92">
        {figure.lengths.map((length,index) => <g key={index} transform={"translate(0,"+44*index+")"}>
          <text x="10" y="29" fill="currentColor" fontSize="15">{"AB"[index]}</text>
          <rect x="32" y="10" width={128*length/max} height="25" rx="2"
            fill={index===1 ? "#bdf0db" : "#cbe5f4"} stroke={index===1 ? "#17654e" : "#276387"} />
          <text x={42+128*length/max} y="29" fill="currentColor" fontSize="14">&#36;{figure.prices[index]}/kg</text>
        </g>)}
      </svg>;
    }
  }
}

export default function RatioProportionExplorer({ lab, title, controls, methods = [] }: {
  lab: RatioLab; title: string; controls: RatioControl[]; methods?: RatioMethod[];
}) {
  const [values,setValues] = useState(() => Object.fromEntries(controls.map(control => [control.key,control.value])));
  const [guess,setGuess] = useState("");
  const [attempt,setAttempt] = useState<"correct" | "retry" | "reveal">();
  const prediction = ratioPrediction(lab,values,methods);
  const showSolution = attempt === "correct" || attempt === "reveal";

  function change(key: string, value: string | number) {
    setValues(previous => ({ ...previous,[key]:value }));
    setGuess("");
    setAttempt(undefined);
  }

  function edit(value: string) {
    setGuess(value);
    setAttempt(undefined);
  }

  return <section className={"card "+styles.explorer} aria-label={title} data-ratio-lab={lab}>
    <h3>{title}</h3>
    <div className={styles.controls}>{controls.map(control => "options" in control
      ? <label key={control.key}>{control.label}<select value={values[control.key]} onChange={event=>change(control.key,event.currentTarget.value)}>
        {control.options.map(([id,label])=><option key={id} value={id}>{label}</option>)}
      </select></label>
      : <label key={control.key}>{control.label} <span aria-hidden="true">{values[control.key]}</span>
        <input type="range" min={control.min} max={control.max} step={control.step} value={values[control.key]}
          onChange={event=>change(control.key,Number(event.currentTarget.value))} />
      </label>)}</div>
    <p>{prediction.prompt}</p>
    <div className={styles.controls}>
      {prediction.options
        ? <label>Your prediction<select value={guess} onChange={event=>edit(event.currentTarget.value)}>
          <option value="">Choose an answer</option>{prediction.options.map(answer=><option key={answer}>{answer}</option>)}
        </select></label>
        : <label>Your prediction<input value={guess} onChange={event=>edit(event.currentTarget.value)} /></label>}
      <button type="button" disabled={!guess.trim()} onClick={()=>setAttempt(checkRatioPrediction(prediction,guess) ? "correct" : "retry")}>Check prediction</button>
      <button type="button" onClick={()=>setAttempt("reveal")}>Show explanation</button>
    </div>
    {attempt && <p role="status">{showSolution
      ? (attempt === "correct" ? "Correct. " : "Answer. ")+prediction.answer+". "+prediction.explanation
      : "Try again. Check the order of the quantities and which amounts you are comparing."}</p>}
    {showSolution && prediction.figure && <div style={{ maxWidth: "27rem" }}><RatioDiagram figure={prediction.figure} /></div>}
  </section>;
}
