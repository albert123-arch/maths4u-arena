"use client";

import { useState } from "react";
import { checkMoneyPrediction, moneyPrediction, type MoneyControl, type MoneyFigure, type MoneyLab } from "@/lib/igcse-money-model";
import styles from "./number-types-explorer.module.css";

function MoneyDiagram({ figure }: { figure: MoneyFigure }) {
  switch (figure.kind) {
    case "table":
      return <table><tbody>{figure.rows.map(([label,value])=>
        <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table>;
    case "bill": {
      const width = 280*figure.fixed/(figure.fixed+figure.usage);
      const fixed = (figure.fixed/100).toFixed(2), usage = (figure.usage/100).toFixed(2);
      return <svg role="img" aria-label={`Bill has ${fixed} dollars fixed and ${usage} dollars for usage`}
        width="100%" viewBox="0 0 320 106">
        <rect x="20" y="16" width={width} height="27" fill="#cbe5f4" stroke="#276387" />
        <rect x={20+width} y="16" width={280-width} height="27" fill="#bdf0db" stroke="#17654e" />
        <g fill="currentColor" fontSize="14">
          <rect x="20" y="61" width="12" height="12" fill="#cbe5f4" stroke="#276387" />
          <text x="40" y="72">Fixed charge &#36;{fixed}</text>
          <rect x="20" y="85" width="12" height="12" fill="#bdf0db" stroke="#17654e" />
          <text x="40" y="96">Usage &#36;{usage}</text>
        </g>
      </svg>;
    }
    case "wages": {
      const hourWidth = 280/(figure.hours+1), fullHours = hourWidth*figure.hours;
      return <svg role="img" aria-label={`Wage timeline of ${figure.hours} hours and ${figure.minutes} minutes at ${figure.rate} dollars per hour`}
        width="100%" viewBox="0 0 320 95">
        <rect x="20" y="31" width="280" height="23" fill="#e6edf1" stroke="#527185" />
        <rect x="20" y="31" width={fullHours} height="23" fill="#cbe5f4" stroke="#276387" />
        <rect x={20+fullHours} y="31" width={hourWidth*figure.minutes/60} height="23" fill="#bdf0db" stroke="#17654e" />
        <g fill="currentColor" fontSize="14" textAnchor="middle">
          <text x="160" y="20">{figure.hours} h {figure.minutes} min</text>
          <text x="160" y="81">&#36;{figure.rate} per hour</text>
        </g>
      </svg>;
    }
  }
}

export default function IgcseMoneyExplorer({ lab,title,controls }: { lab: MoneyLab; title: string; controls: MoneyControl[] }) {
  const [values,setValues] = useState(() => Object.fromEntries(controls.map(control=>[control.key,control.value])));
  const [guess,setGuess] = useState("");
  const [attempt,setAttempt] = useState<"correct" | "retry" | "reveal">();
  const prediction = moneyPrediction(lab,values);
  const showAnswer = attempt==="correct" || attempt==="reveal";

  function edit(value: string) {
    setGuess(value);
    setAttempt(undefined);
  }

  function change(key: string,value: string | number) {
    setValues(previous=>({...previous,[key]:value}));
    edit("");
  }

  return <section className={"card "+styles.explorer} aria-label={title} data-money-lab={lab}>
    <h3>{title}</h3>
    <div className={styles.controls}>{controls.map(control=>"values" in control
      ? <label key={control.key}>{control.label}<select value={values[control.key]} onChange={event=>change(control.key,event.currentTarget.value)}>
        {control.values.map(value=><option key={value}>{value}</option>)}
      </select></label>
      : <label key={control.key}>{control.label} <span aria-hidden="true">{values[control.key]}</span>
        <input type="range" min={control.min} max={control.max} step={control.step} value={values[control.key]}
          onChange={event=>change(control.key,Number(event.currentTarget.value))} />
      </label>)}</div>
    <p>{prediction.prompt}</p>
    <div className={styles.controls}>
      {prediction.options
        ? <label>Your prediction<select value={guess} onChange={event=>edit(event.currentTarget.value)}>
          <option value="">Choose an answer</option>{prediction.options.map(answer=>
            <option key={answer} value={answer}>{answer==="equal" ? "Equal" : answer}</option>)}
        </select></label>
        : <label>Your prediction<input value={guess} onChange={event=>edit(event.currentTarget.value)} /></label>}
      <button type="button" disabled={!guess.trim()} onClick={()=>setAttempt(checkMoneyPrediction(prediction,guess) ? "correct" : "retry")}>Check prediction</button>
      <button type="button" onClick={()=>setAttempt("reveal")}>Show explanation</button>
    </div>
    {attempt && <p role="status">{showAnswer
      ? (attempt==="correct" ? "Correct. " : "Answer. ")+prediction.answer+". "+prediction.explanation
      : prediction.options ? "Try again. Compare the total cost of enough whole packs."
        : "Try again. Check the units and give the result to two decimal places."}</p>}
    {showAnswer && <div style={{maxWidth:"27rem"}}><MoneyDiagram figure={prediction.figure} /></div>}
  </section>;
}
