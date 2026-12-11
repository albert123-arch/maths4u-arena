"use client";

import { useId, useState } from "react";
import { renderToString } from "katex";
import { checkEquationsPrediction, equationsPrediction, type EquationCurve, type EquationsControl, type EquationsLab } from "@/lib/igcse-equations-model";
import styles from "./number-types-explorer.module.css";

function Formula({tex}:{tex:string}) {
  return <span dangerouslySetInnerHTML={{__html:renderToString(tex)}} />;
}

function Graph({curves}:{curves:EquationCurve[]}) {
  const id=useId();
  const plotX=(x:number)=>160+x*(138/9);
  const plotY=(y:number)=>83-y*6;
  const xs=Array.from({length:145},(_,i)=>i/8-9);
  const xTicks=[-8,-6,-4,-2,2,4,6,8];
  return <svg viewBox="0 0 320 166" width="320" height="166" style={{maxWidth:"100%",height:"auto"}} role="img" aria-label={
    curves.length===1 ? "Graph of the quadratic and its x-intercepts" : "Graphs of both equations and their intersections"
  }>
    <defs><clipPath id={id}><rect x="22" y="11" width="276" height="144" /></clipPath></defs>
    <path d="M22 83H298M160 11V155" stroke="currentColor" opacity=".7" />
    <g stroke="currentColor" opacity=".5">
      {xTicks.map(n=><path key={n} d={`M${plotX(n)} 80v6`} />)}
      {[-12,-8,-4,4,8,12].map(n=><path key={n} d={`M157 ${plotY(n)}h6`} />)}
    </g>
    <g fill="currentColor" textAnchor="middle" fontSize="10">
      {xTicks.map(n=><text key={n} x={plotX(n)} y="98">{n}</text>)}
      <text x="148" y={plotY(12)+4}>12</text><text x="148" y={plotY(-12)+4}>−12</text>
      <text x="308" y="87">x</text><text x="170" y="14">y</text>
    </g>
    <g clipPath={`url(#${id})`}>
      {curves.map(([a,b,c],i)=><polyline key={i} points={xs.map(x=>`${plotX(x)},${plotY(a*x*x+b*x+c)}`).join(" ")}
        stroke={i===0?"#218472":"#3979b5"} strokeDasharray={i===1?"5 3":undefined} strokeWidth="2.5" fill="none" />)}
    </g>
  </svg>;
}

export default function IgcseEquationsExplorer({lab,title,controls}:{
  lab:EquationsLab; title:string; controls:EquationsControl[];
}) {
  const [values,setValues]=useState(()=>Object.fromEntries(controls.map(control=>[control.key,control.value])));
  const [guess,setGuess]=useState("");
  const [attempt,setAttempt]=useState<"correct"|"retry"|"reveal">();
  const prediction=equationsPrediction(lab,values);
  const showAnswer=attempt==="correct" || attempt==="reveal";
  const placeholder=prediction.field.type==="pairs"?"(x, y)":prediction.field.type==="set"?"All roots, separated by commas":"Exact answer";

  function edit(value:string) {
    setGuess(value);
    setAttempt(undefined);
  }

  return <section className={"card "+styles.explorer} aria-label={title} data-equations-lab={lab}>
    <h3>{title}</h3>
    <div className={styles.controls}>{controls.map(control=><label key={control.key}>
      {control.label} <span aria-hidden="true">{values[control.key]}</span>
      <input type="range" min={control.min} max={control.max} step={control.step} value={values[control.key]}
        onChange={event=>{
          const value=Number(event.currentTarget.value);
          setValues(previous=>({...previous,[control.key]:value}));
          edit("");
        }} />
    </label>)}</div>
    <p>{prediction.prompt} {prediction.problem && <Formula tex={prediction.problem} />}</p>
    <form className={styles.controls} onSubmit={event=>{
      event.preventDefault();
      if(guess.trim())setAttempt(checkEquationsPrediction(prediction,guess)?"correct":"retry");
    }}>
      <label>Your prediction<input value={guess} placeholder={placeholder} onChange={event=>edit(event.currentTarget.value)} /></label>
      <button type="submit" disabled={!guess.trim()}>Check prediction</button>
      <button type="button" onClick={()=>setAttempt("reveal")}>Show explanation</button>
    </form>
    {attempt && <p role="status">{showAnswer
      ? <>{attempt==="correct"?"Correct. ":"Answer. "}<Formula tex={prediction.answer} /></>
      : "Try again. Check your working and use "+(prediction.field.type==="set"?"all distinct roots.":prediction.field.type==="pairs"?"the correct order of coordinates.":"an exact result.")}</p>}
    {showAnswer && <>
      <table><tbody>{prediction.steps.map(([label,tex])=><tr key={label}><th scope="row">{label}</th><td><Formula tex={tex} /></td></tr>)}</tbody></table>
      {prediction.curves && <Graph curves={prediction.curves} />}
    </>}
  </section>;
}
