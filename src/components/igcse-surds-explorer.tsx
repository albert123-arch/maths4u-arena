"use client";

import { useState } from "react";
import { renderToString } from "katex";
import { sameSimplifiedSurd } from "@/lib/exact-answer";
import { surdsPrediction, type SurdsControl, type SurdsLab } from "@/lib/igcse-surds-model";
import styles from "./number-types-explorer.module.css";

function Formula({tex}: {tex: string}) {
  return <span dangerouslySetInnerHTML={{__html:renderToString(tex)}} />;
}

export default function IgcseSurdsExplorer({lab,title,controls}: {lab: SurdsLab; title: string; controls: SurdsControl[]}) {
  const [values,setValues] = useState(() => Object.fromEntries(controls.map(control=>[control.key,control.value])));
  const [guess,setGuess] = useState("");
  const [attempt,setAttempt] = useState<"correct" | "retry" | "reveal">();
  const prediction = surdsPrediction(lab,values);
  const showAnswer = attempt==="correct" || attempt==="reveal";
  const grid = prediction.grid;

  function edit(value: string) {
    setGuess(value);
    setAttempt(undefined);
  }

  function change(key: string,value: string | number) {
    setValues(previous=>({...previous,[key]:value}));
    edit("");
  }

  return <section className={"card "+styles.explorer} aria-label={title} data-surds-lab={lab}>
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
    <p>Use √ or sqrt(...), for example 3sqrt(2)/2.</p>
    <div className={styles.controls}>
      <label>Your prediction<input value={guess} onChange={event=>edit(event.currentTarget.value)} /></label>
      <button type="button" disabled={!guess.trim()} onClick={()=>setAttempt(sameSimplifiedSurd(guess,prediction.answer) ? "correct" : "retry")}>Check prediction</button>
      <button type="button" onClick={()=>setAttempt("reveal")}>Show explanation</button>
    </div>
    {attempt && <p role="status">{showAnswer
      ? <>{attempt==="correct" ? "Correct. " : "Answer. "}<Formula tex={prediction.tex} /></>
      : "Try again. Use square-free radicands and rational denominators."}</p>}
    {showAnswer && (grid
      ? <table><caption>Products of the bracket terms</caption><thead><tr><th scope="col">×</th>
        {grid.right.map((entry,index)=><th key={index} scope="col"><Formula tex={entry} /></th>)}</tr></thead>
        <tbody>{grid.left.map((entry,index)=><tr key={index}><th scope="row"><Formula tex={entry} /></th>
          <td><Formula tex={grid.cells[index*2]} /></td><td><Formula tex={grid.cells[index*2+1]} /></td>
        </tr>)}</tbody></table>
      : <table><tbody>{prediction.rows.map(([label,tex])=><tr key={label}>
        <th scope="row">{label}</th><td><Formula tex={tex} /></td></tr>)}</tbody></table>)}
  </section>;
}
