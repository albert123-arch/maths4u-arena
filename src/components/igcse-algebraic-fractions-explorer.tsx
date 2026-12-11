"use client";

import { useState } from "react";
import { renderToString } from "katex";
import { algebraicFractionsPrediction, checkAlgebraicFractionsPrediction, type AlgebraicFractionsControl, type AlgebraicFractionsLab } from "@/lib/igcse-algebraic-fractions-model";
import styles from "./number-types-explorer.module.css";

function Formula({tex}: {tex:string}) {
  return <span dangerouslySetInnerHTML={{__html:renderToString(tex)}} />;
}

export default function IgcseAlgebraicFractionsExplorer({lab,title,controls}: {lab:AlgebraicFractionsLab;title:string;controls:AlgebraicFractionsControl[]}) {
  const [values,setValues] = useState(()=>Object.fromEntries(controls.map(control=>[control.key,control.value])));
  const [guess,setGuess] = useState("");
  const [attempt,setAttempt] = useState<"correct"|"retry"|"reveal">();
  const prediction = algebraicFractionsPrediction(lab,values);
  const showAnswer = attempt==="correct" || attempt==="reveal";

  function edit(value:string) {
    setGuess(value);
    setAttempt(undefined);
  }

  function change(key:string,value:string|number) {
    setValues(previous=>({...previous,[key]:value}));
    edit("");
  }

  return <section className={"card "+styles.explorer} aria-label={title} data-algebraic-fractions-lab={lab}>
    <h3>{title}</h3>
    <div className={styles.controls}>{controls.map(control=>"values" in control
      ? <label key={control.key}>{control.label}<select value={values[control.key]} onChange={event=>change(control.key,event.currentTarget.value)}>
        {control.values.map(value=><option key={value}>{value}</option>)}
      </select></label>
      : <label key={control.key}>{control.label} <span aria-hidden="true">{values[control.key]}</span>
        <input type="range" min={control.min} max={control.max} step={control.step} value={values[control.key]}
          onChange={event=>change(control.key,Number(event.currentTarget.value))} />
      </label>)}</div>
    <p>{prediction.prompt} <Formula tex={prediction.problem} /></p>
    <div className={styles.controls}>
      <label>Your prediction<input value={guess} onChange={event=>edit(event.currentTarget.value)} /></label>
      <button type="button" disabled={!guess.trim()} onClick={()=>setAttempt(checkAlgebraicFractionsPrediction(prediction,guess)?"correct":"retry")}>Check prediction</button>
      <button type="button" onClick={()=>setAttempt("reveal")}>Show explanation</button>
    </div>
    {attempt && <p role="status">{showAnswer
      ? <>{attempt==="correct" ? "Correct. " : "Answer. "}<Formula tex={prediction.tex} /></>
      : prediction.numeric ? "Try again. Find the value that makes the original denominator zero."
        : "Try again. Give a single fraction in lowest terms or the simplified expression."}</p>}
    {showAnswer && <table><tbody>
      {prediction.rows.map(([label,tex])=><tr key={label}><th scope="row">{label}</th><td><Formula tex={tex} /></td></tr>)}
      {prediction.exclusions && <tr><th scope="row">Original restrictions</th><td><Formula tex={
        prediction.exclusions.map(value=>`${prediction.variable}\\ne ${value}`).join(",\\quad ")
      } /></td></tr>}
    </tbody></table>}
  </section>;
}
