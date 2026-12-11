"use client";

import { useState } from "react";
import { renderToString } from "katex";
import { checkIntroAlgebraPrediction, introAlgebraPrediction, type IntroAlgebraControl, type IntroAlgebraLab } from "@/lib/igcse-intro-algebra-model";
import styles from "./number-types-explorer.module.css";

function Formula({tex}: {tex: string}) {
  return <span dangerouslySetInnerHTML={{__html:renderToString(tex)}} />;
}

function Trapezium({first,second,height}: {first: number; second: number; height: number}) {
  const top = 145-12*height, bottom = 145, mid = 160;
  const topHalf = 6*first, bottomHalf = 6*second;
  return <svg role="img" aria-label={`Trapezium with parallel sides of ${first} and ${second} centimetres and perpendicular height ${height} centimetres`}
    width="100%" viewBox="0 0 320 174" style={{maxWidth:"24rem"}}>
    <polygon points={`${mid-topHalf},${top} ${mid+topHalf},${top} ${mid+bottomHalf},${bottom} ${mid-bottomHalf},${bottom}`}
      fill="#dceaf3" stroke="#3979b5" strokeWidth="2" />
    <path d={`M ${mid} ${top} V ${bottom} m 0 -8 h 8 v 8`} fill="none" stroke="#17654e" strokeWidth="1.5" />
    <g fill="currentColor" fontSize="13" textAnchor="middle">
      <text x={mid} y={top-8}>a = {first} cm</text>
      <text x={mid} y={bottom+18}>b = {second} cm</text>
      <text x={mid+114} y={(top+bottom)/2+4}>h = {height} cm</text>
    </g>
  </svg>;
}

export default function IgcseIntroAlgebraExplorer({lab,title,controls}: {lab: IntroAlgebraLab; title: string; controls: IntroAlgebraControl[]}) {
  const [values,setValues] = useState(() => Object.fromEntries(controls.map(control=>[control.key,control.value])));
  const [guess,setGuess] = useState("");
  const [attempt,setAttempt] = useState<"correct" | "retry" | "reveal">();
  const prediction = introAlgebraPrediction(lab,values);
  const showAnswer = attempt==="correct" || attempt==="reveal";

  function edit(value: string) {
    setGuess(value);
    setAttempt(undefined);
  }

  function change(key: string,value: string | number) {
    setValues(previous=>({...previous,[key]:value}));
    edit("");
  }

  return <section className={"card "+styles.explorer} aria-label={title} data-intro-algebra-lab={lab}>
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
    <p><Formula tex={prediction.problem} /></p>
    {prediction.trapezium && <Trapezium {...prediction.trapezium} />}
    <div className={styles.controls}>
      <label>Your prediction<input value={guess} onChange={event=>edit(event.currentTarget.value)} /></label>
      <button type="button" disabled={!guess.trim()} onClick={()=>setAttempt(checkIntroAlgebraPrediction(prediction,guess) ? "correct" : "retry")}>Check prediction</button>
      <button type="button" onClick={()=>setAttempt("reveal")}>Show explanation</button>
    </div>
    {attempt && <p role="status">{showAnswer
      ? <>{attempt==="correct" ? "Correct. " : "Answer. "}<Formula tex={prediction.tex} /></>
      : "Try again. Check the signs, grouping and order of operations."}</p>}
    {showAnswer && <table><tbody>{prediction.rows.map(([label,tex])=><tr key={label}>
      <th scope="row">{label}</th><td><Formula tex={tex} /></td></tr>)}</tbody></table>}
  </section>;
}
