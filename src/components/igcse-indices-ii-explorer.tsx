"use client";

import { useState } from "react";
import { renderToString } from "katex";
import { checkIndicesIIPrediction, indicesIIPrediction, type IndicesIIControl, type IndicesIILab } from "@/lib/igcse-indices-ii-model";
import styles from "./number-types-explorer.module.css";

function Formula({tex}: {tex:string}) {
  return <span dangerouslySetInnerHTML={{__html:renderToString(tex)}} />;
}

export default function IgcseIndicesIIExplorer({lab,title,controls}: {
  lab:IndicesIILab; title:string; controls:IndicesIIControl[];
}) {
  const [values,setValues] = useState(()=>Object.fromEntries(controls.map(control=>[control.key,control.value])));
  const [guess,setGuess] = useState("");
  const [attempt,setAttempt] = useState<"correct"|"retry"|"reveal">();
  const prediction = indicesIIPrediction(lab,values);
  const showAnswer = attempt === "correct" || attempt === "reveal";

  function edit(value:string) {
    setGuess(value);
    setAttempt(undefined);
  }

  function change(key:string,value:string|number) {
    setValues(previous=>({...previous,[key]:value}));
    edit("");
  }

  return <section className={"card "+styles.explorer} aria-label={title} data-indices-ii-lab={lab}>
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
    <form className={styles.controls} onSubmit={event=>{
      event.preventDefault();
      if (guess.trim()) setAttempt(checkIndicesIIPrediction(prediction,guess) ? "correct" : "retry");
    }}>
      <label>Your prediction<input value={guess} onChange={event=>edit(event.currentTarget.value)}
        placeholder={prediction.monomial ? "2x^3 or 2/(x^3)" : "Exact value"} /></label>
      <button type="submit" disabled={!guess.trim()}>Check prediction</button>
      <button type="button" onClick={()=>setAttempt("reveal")}>Show explanation</button>
    </form>
    {attempt && <p role="status">{showAnswer
      ? <>{attempt==="correct" ? "Correct. " : "Answer. "}<Formula tex={prediction.tex} /></>
      : prediction.monomial ? "Try again. Check the coefficient and each index." : "Try again. Give the exact value."}</p>}
    {showAnswer && <table><tbody>
      {prediction.rows.map(([label,tex])=><tr key={label}><th scope="row">{label}</th><td><Formula tex={tex} /></td></tr>)}
    </tbody></table>}
  </section>;
}
