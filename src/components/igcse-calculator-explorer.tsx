"use client";

import { useState } from "react";
import katex from "katex";
import { calculatorPrediction, checkCalculatorPrediction, type CalculatorControl, type CalculatorFigure, type CalculatorLab } from "@/lib/igcse-calculator-model";
import styles from "./number-types-explorer.module.css";

function CalculatorDiagram({ figure }: { figure: CalculatorFigure }) {
  switch (figure.kind) {
    case "math":
      return <div className="math-content" dangerouslySetInnerHTML={{__html:katex.renderToString(figure.tex,{throwOnError:false})}} />;
    case "display":
      return <svg role="img" aria-label={figure.label+": "+figure.value} width="100%" viewBox="0 0 330 98">
        <rect x="10" y="10" width="310" height="55" rx="5" fill="#dceee2" stroke="#46795c" />
        <text x="302" y="46" textAnchor="end" fill="#163c29" fontFamily="monospace" fontSize="26">{figure.value}</text>
        <text x="165" y="88" textAnchor="middle" fill="currentColor" fontSize="14">{figure.label}</text>
      </svg>;
    case "precision":
      return <table>
        <thead><tr><th scope="col">Calculation</th><th scope="col">Result to 2 d.p.</th></tr></thead>
        <tbody>
          <tr><th scope="row">Keep the full value</th><td>{figure.unroundedResult}</td></tr>
          <tr><th scope="row">Re-enter {figure.roundedInput}</th><td>{figure.roundedResult}</td></tr>
        </tbody>
      </table>;
    case "hour":
      return <svg role="img" aria-label={`${figure.minutes} minutes on the 60-minute scale`} width="100%" viewBox="0 0 330 80">
        <rect x="15" y="24" width="300" height="23" rx="3" fill="#e6edf1" stroke="#527185" />
        <rect x="15" y="24" width={5*figure.minutes} height="23" rx="3" fill="#bdf0db" stroke="#17654e" />
        <g fill="currentColor" fontSize="14">
          <text x="15" y="16">0 min</text><text x="315" y="16" textAnchor="end">60 min</text>
          <text x="165" y="70" textAnchor="middle">{figure.minutes} minutes</text>
        </g>
      </svg>;
  }
}

export default function IgcseCalculatorExplorer({ lab,title,controls }: {
  lab: CalculatorLab; title: string; controls: CalculatorControl[];
}) {
  const [values,setValues] = useState(() => Object.fromEntries(controls.map(control=>[control.key,control.value])));
  const [guess,setGuess] = useState("");
  const [attempt,setAttempt] = useState<"correct" | "retry" | "reveal">();
  const prediction = calculatorPrediction(lab,values);
  const reveal = attempt === "correct" || attempt === "reveal";

  function edit(value: string) {
    setGuess(value);
    setAttempt(undefined);
  }

  function change(key: string, value: string | number) {
    setValues(previous=>({ ...previous,[key]:value }));
    edit("");
  }

  return <section className={"card "+styles.explorer} aria-label={title} data-calculator-lab={lab}>
    <h3>{title}</h3>
    <div className={styles.controls}>{controls.map(control=>"values" in control
      ? <label key={control.key}>{control.label}<select value={values[control.key]}
          onChange={event=>change(control.key,event.currentTarget.value)}>
          {control.values.map(value=><option key={value}>{value}</option>)}
        </select></label>
      : <label key={control.key}>{control.label} <span aria-hidden="true">{values[control.key]}</span>
        <input type="range" min={control.min} max={control.max} step={control.step} value={values[control.key]}
          onChange={event=>change(control.key,Number(event.currentTarget.value))} />
      </label>)}</div>
    <p>{prediction.prompt}</p>
    {prediction.promptFigure && <div style={{maxWidth:"28rem"}}><CalculatorDiagram figure={prediction.promptFigure} /></div>}
    <div className={styles.controls}>
      <label>Your prediction<input value={guess} onChange={event=>edit(event.currentTarget.value)} /></label>
      <button type="button" disabled={!guess.trim()} onClick={()=>setAttempt(checkCalculatorPrediction(prediction,guess) ? "correct" : "retry")}>Check prediction</button>
      <button type="button" onClick={()=>setAttempt("reveal")}>Show explanation</button>
    </div>
    {attempt && <p role="status">{reveal
      ? (attempt==="correct" ? "Correct. " : "Answer. ")+prediction.answer+". "+prediction.explanation
      : "Try again. Check the calculator entry and the required form of the answer."}</p>}
    {reveal && prediction.resultFigure && <div style={{maxWidth:"28rem"}}><CalculatorDiagram figure={prediction.resultFigure} /></div>}
  </section>;
}
