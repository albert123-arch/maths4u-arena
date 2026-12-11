"use client";

import { useState } from "react";
import { checkGrowthDecayPrediction, growthDecayPrediction, type GrowthDecayControl, type GrowthDecayFigure, type GrowthDecayLab } from "@/lib/igcse-growth-decay-model";
import styles from "./number-types-explorer.module.css";

function ModelFigure({figure}: {figure: GrowthDecayFigure}) {
  if (figure.kind==="reverse") return <table><tbody>{figure.rows.map(([label,value])=>
    <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table>;

  const {amounts,fixedAmounts,target} = figure;
  const last = amounts.length-1;
  const maximum = Math.max(...amounts,...(fixedAmounts ?? []),target ?? 0);
  const x = (period: number) => 37+period*266/last;
  const y = (amount: number) => 124-amount*100/maximum;
  const tickStep = Math.ceil(last/8);
  const points = (values: number[]) => values.map((value,period)=>`${x(period)},${y(value)}`).join(" ");
  return <svg role="img" aria-label={fixedAmounts ? "Fixed-percentage and fixed-amount models by period"
    : target!==undefined ? "Exponential model and threshold by period" : "Exponential model by period"} width="100%" viewBox="0 0 322 188">
    <path d="M 37 18 V 124 H 307" fill="none" stroke="currentColor" />
    <text x="37" y="14" fill="currentColor" fontSize="13">Amount</text>
    {target!==undefined && <path d={`M 37 ${y(target)} H 307`} stroke="currentColor" strokeDasharray="2 4" />}
    {fixedAmounts && <polyline points={points(fixedAmounts)} fill="none" stroke="#6884b9" strokeWidth="2.5" strokeDasharray="6 4" />}
    <polyline points={points(amounts)} fill="none" stroke="#258977" strokeWidth="2.5" />
    {amounts.map((value,period)=><g key={period}>
      <circle cx={x(period)} cy={y(value)} r="2.8" fill="#258977" />
      {period%tickStep===0 && <text x={x(period)} y="140" textAnchor="middle" fill="currentColor" fontSize="12">{period}</text>}
    </g>)}
    <text x="171" y="157" textAnchor="middle" fill="currentColor" fontSize="13">Complete periods</text>
    <line x1="16" x2="31" y1="174" y2="174" stroke="#258977" strokeWidth="2.5" />
    <text x="37" y="178" fill="currentColor" fontSize="13">Fixed percentage</text>
    {fixedAmounts && <>
      <line x1="170" x2="185" y1="174" y2="174" stroke="#6884b9" strokeWidth="2.5" strokeDasharray="6 4" />
      <text x="191" y="178" fill="currentColor" fontSize="13">Fixed amount</text>
    </>}
    {target!==undefined && <>
      <line x1="170" x2="185" y1="174" y2="174" stroke="currentColor" strokeDasharray="2 4" />
      <text x="191" y="178" fill="currentColor" fontSize="13">Target {target}</text>
    </>}
  </svg>;
}

export default function IgcseGrowthDecayExplorer({lab,title,controls}: {lab: GrowthDecayLab; title: string; controls: GrowthDecayControl[]}) {
  const [values,setValues] = useState(() => Object.fromEntries(controls.map(control=>[control.key,control.value])));
  const [guess,setGuess] = useState("");
  const [attempt,setAttempt] = useState<"correct" | "retry" | "reveal">();
  const prediction = growthDecayPrediction(lab,values);
  const showAnswer = attempt==="correct" || attempt==="reveal";

  function edit(value: string) {
    setGuess(value);
    setAttempt(undefined);
  }

  function change(key: string,value: string | number) {
    setValues(previous=>({...previous,[key]:value}));
    edit("");
  }

  return <section className={"card "+styles.explorer} aria-label={title} data-growth-decay-lab={lab}>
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
      <label>Your prediction<input value={guess} onChange={event=>edit(event.currentTarget.value)} /></label>
      <button type="button" disabled={!guess.trim()} onClick={()=>setAttempt(checkGrowthDecayPrediction(prediction,guess) ? "correct" : "retry")}>Check prediction</button>
      <button type="button" onClick={()=>setAttempt("reveal")}>Show explanation</button>
    </div>
    {attempt && <p role="status">{showAnswer
      ? (attempt==="correct" ? "Correct. " : "Answer. ")+prediction.answer+". "+prediction.explanation
      : prediction.places ? "Try again. Check the model and round the final result to two decimal places."
        : "Try again. Check the multiplier and count the complete periods."}</p>}
    {showAnswer && <div style={{maxWidth:"27rem"}}><ModelFigure figure={prediction.figure} /></div>}
  </section>;
}
