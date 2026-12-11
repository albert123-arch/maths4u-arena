"use client";

import { useState } from "react";
import { checkPercentagesPrediction, percentagesPrediction, type PercentagesControl, type PercentagesFigure, type PercentagesLab } from "@/lib/igcse-percentages-model";
import styles from "./number-types-explorer.module.css";

function PercentagesDiagram({ figure }: { figure: PercentagesFigure }) {
  switch (figure.kind) {
    case "bars": {
      const max = Math.max(...figure.values,figure.reference ?? 0);
      const scale = 290/max;
      const height = 44*figure.values.length+12;
      return <svg role="img" aria-label={figure.labels.join(", ")} width="100%" viewBox={`0 0 330 ${height}`}>
        {figure.values.map((value,index)=>{
          const y = 44*index;
          return <g key={figure.labels[index]}>
            <text x="14" y={16+y} fill="currentColor" fontSize="14">{figure.labels[index]}</text>
            <rect x="14" y={22+y} width={scale*value} height="17" rx="2"
              fill={index===0 ? "#cbe5f4" : "#bdf0db"} stroke={index===0 ? "#276387" : "#17654e"} />
          </g>;
        })}
        {figure.reference!==undefined && <path d={`M${14+scale*figure.reference} 20 V${height-5}`}
          fill="none" stroke="currentColor" strokeDasharray="3 4" />}
      </svg>;
    }
    case "interest": {
      const last = figure.compound.length-1;
      const top = figure.compound[last];
      const min = figure.original*0.95;
      const points = (values: number[]) => values.map((value,index)=>[34+266*index/last,118-83*(value-min)/(top-min)]).join(" ");
      return <svg role="img" aria-label="Simple and compound balances by year from the same principal" width="100%" viewBox="0 0 330 160">
        <path d="M34 32 V118 H305" stroke="currentColor" fill="none" />
        <g fill="currentColor" fontSize="13">
          <text x="34" y="20">Balance ($)</text><text x="34" y="135" textAnchor="middle">0</text>
          <text x="300" y="135" textAnchor="middle">{last}</text><text x="166" y="150" textAnchor="middle">Years</text>
          <text x="151" y="19">Simple</text><text x="246" y="19">Compound</text>
        </g>
        <path d="M127 14 H145" stroke="#3279b4" strokeDasharray="5 3" strokeWidth="3" />
        <path d="M223 14 H241" stroke="#198b78" strokeWidth="3" />
        <polyline points={points(figure.compound)} stroke="#198b78" strokeWidth="3" fill="none" />
        <polyline points={points(figure.simple)} stroke="#3279b4" strokeWidth="2.5" strokeDasharray="5 3" fill="none" />
      </svg>;
    }
    case "reverse":
      return <svg role="img" aria-label={`Divide the final amount ${figure.final} by ${figure.multiplier} to find the original ${figure.original}`}
        width="100%" viewBox="0 0 330 86">
        <rect x="8" y="17" width="105" height="56" rx="4" fill="#cbe5f4" stroke="#276387" />
        <rect x="217" y="17" width="105" height="56" rx="4" fill="#bdf0db" stroke="#17654e" />
        <path d="M206 43 H126 L133 36 M126 43 L133 50" stroke="currentColor" strokeWidth="2" fill="none" />
        <g textAnchor="middle" fontSize="14">
          <text x="60" y="38" fill="#17324a">Original</text><text x="60" y="60" fill="#17324a">&#36;{figure.original}</text>
          <text x="269" y="38" fill="#17324a">Final</text><text x="269" y="60" fill="#17324a">&#36;{figure.final}</text>
          <text x="165" y="30" fill="currentColor">÷ {figure.multiplier}</text>
        </g>
      </svg>;
  }
}

export default function IgcsePercentagesExplorer({ lab, title, controls }: {
  lab: PercentagesLab; title: string; controls: PercentagesControl[];
}) {
  const [values,setValues] = useState(() => Object.fromEntries(controls.map(control=>[control.key,control.value])));
  const [guess,setGuess] = useState("");
  const [attempt,setAttempt] = useState<"correct" | "retry" | "reveal">();
  const prediction = percentagesPrediction(lab,values);
  const showAnswer = attempt==="correct" || attempt==="reveal";

  function edit(value: string) {
    setGuess(value);
    setAttempt(undefined);
  }

  return <section className={"card "+styles.explorer} aria-label={title} data-percentages-lab={lab}>
    <h3>{title}</h3>
    <div className={styles.controls}>{controls.map(control=><label key={control.key}>
      {control.label} <span aria-hidden="true">{values[control.key]}</span>
      <input type="range" min={control.min} max={control.max} step={control.step} value={values[control.key]}
        onChange={event=>{
          const value = Number(event.currentTarget.value);
          setValues(previous=>({ ...previous,[control.key]:value }));
          edit("");
        }} />
    </label>)}</div>
    <p>{prediction.prompt}</p>
    <div className={styles.controls}>
      {prediction.options
        ? <label>Your prediction<select value={guess} onChange={event=>edit(event.currentTarget.value)}>
          <option value="">Choose an answer</option>{prediction.options.map(answer=><option key={answer}>{answer}</option>)}
        </select></label>
        : <label>Your prediction<input value={guess} onChange={event=>edit(event.currentTarget.value)} /></label>}
      <button type="button" disabled={!guess.trim()} onClick={()=>setAttempt(checkPercentagesPrediction(prediction,guess) ? "correct" : "retry")}>Check prediction</button>
      <button type="button" onClick={()=>setAttempt("reveal")}>Show explanation</button>
    </div>
    {attempt && <p role="status">{showAnswer
      ? (attempt==="correct" ? "Correct. " : "Answer. ")+prediction.answer+". "+prediction.explanation
      : prediction.format==="cents" ? "Try again. Subtract the principal and enter the interest to two decimal places."
        : "Try again. Identify the amount that represents 100% before choosing a multiplier."}</p>}
    {showAnswer && <div style={{maxWidth:"28rem"}}><PercentagesDiagram figure={prediction.figure} /></div>}
  </section>;
}
