"use client";

import { useState } from "react";
import { renderToString } from "katex";
import { checkManipulationPrediction, manipulationPrediction, type ManipulationControl, type ManipulationFigure, type ManipulationLab } from "@/lib/igcse-manipulation-model";
import styles from "./number-types-explorer.module.css";

function Formula({tex}: {tex:string}) {
  return <span dangerouslySetInnerHTML={{__html:renderToString(tex.replace(/\*/g,"\\cdot "))}} />;
}

function VertexGraph({coefficient,horizontal,vertical}: Extract<ManipulationFigure,{kind:"vertex"}>) {
  const left = Math.min(0,horizontal-4), right = Math.max(0,horizontal+4);
  const samples = Array.from({length:65},(_,i)=>{
    const x = left+(right-left)*i/64;
    return {x,y:coefficient*(x-horizontal)**2+vertical};
  });
  const bottom = Math.min(0,...samples.map(point=>point.y))-1;
  const top = Math.max(0,...samples.map(point=>point.y))+1;
  const plotX = (x:number) => 28+264*(x-left)/(right-left);
  const plotY = (y:number) => 134-112*(y-bottom)/(top-bottom);
  const vx = plotX(horizontal), vy = plotY(vertical);
  return <svg role="img" aria-label={`Parabola with ${coefficient>0?"minimum":"maximum"} at (${horizontal}, ${vertical})`} viewBox="0 0 320 163" width="100%">
    <path d={`M 28 ${plotY(0)} H 295 M ${plotX(0)} 15 V 139`} fill="none" stroke="currentColor" />
    <polyline points={samples.map(({x,y})=>`${plotX(x)},${plotY(y)}`).join(" ")} fill="none" stroke="#258977" strokeWidth="2.5" />
    <circle cx={vx} cy={vy} r="4" fill="#258977" />
    <g fill="currentColor" fontSize="13">
      <text x="300" y={plotY(0)+4}>x</text><text x={plotX(0)+4} y="14">y</text>
      <text x="160" y="156" textAnchor="middle">Vertex ({horizontal}, {vertical})</text>
    </g>
  </svg>;
}

function ModelFigure({figure}: {figure:ManipulationFigure}) {
  switch (figure.kind) {
    case "grid": return <table><caption>Products of the terms</caption><thead><tr><th scope="col">×</th>
      {figure.right.map((factor,i)=><th key={i} scope="col"><Formula tex={factor} /></th>)}</tr></thead>
      <tbody>{figure.left.map((factor,i)=><tr key={i}><th scope="row"><Formula tex={factor} /></th>
        {figure.cells[i].map((product,j)=><td key={j}><Formula tex={product} /></td>)}
      </tr>)}</tbody></table>;
    case "difference": {
      const left = 26+11*figure.first, right = 26+11*figure.second;
      return <svg role="img" aria-label={`Two squares with sides ${figure.first} x and ${figure.second} y`} viewBox="0 0 320 150" width="100%">
        <rect x={80-left/2} y={124-left} width={left} height={left} fill="#dceaf3" stroke="#3979b5" />
        <rect x={240-right/2} y={124-right} width={right} height={right} fill="#a9ddd1" stroke="#258977" />
        <g fill="currentColor" textAnchor="middle" fontSize="14"><text x="80" y="142">{figure.first}x</text><text x="240" y="142">{figure.second}y</text></g>
      </svg>;
    }
    case "tiles": {
      const extra = 17+9*figure.half;
      return <svg role="img" aria-label={`A square tile, two strips of width ${figure.half}, and a corner of area ${figure.half**2}`} viewBox="0 0 240 218" width="100%">
        <rect x="28" y="24" width="96" height="96" fill="#dceaf3" stroke="#3979b5" />
        <rect x="124" y="24" width={extra} height="96" fill="#a9ddd1" stroke="#258977" />
        <rect x="28" y="120" width="96" height={extra} fill="#a9ddd1" stroke="#258977" />
        <rect x="124" y="120" width={extra} height={extra} fill="#f8e5be" stroke="#a16a13" />
        <g fill="#19364c" fontSize="14" textAnchor="middle">
          <text x="76" y="76">x²</text><text x={124+extra/2} y="76">{figure.half}x</text>
          <text x="76" y={124+extra/2}>{figure.half}x</text><text x={124+extra/2} y={124+extra/2}>{figure.half**2}</text>
        </g>
      </svg>;
    }
    case "vertex": return <VertexGraph {...figure} />;
  }
}

export default function IgcseManipulationExplorer({lab,title,controls}: {lab:ManipulationLab;title:string;controls:ManipulationControl[]}) {
  const [values,setValues] = useState(()=>Object.fromEntries(controls.map(control=>[control.key,control.value])));
  const [guess,setGuess] = useState("");
  const [attempt,setAttempt] = useState<"correct"|"retry"|"reveal">();
  const prediction = manipulationPrediction(lab,values);
  const showAnswer = attempt==="correct" || attempt==="reveal";

  function edit(value:string) {
    setGuess(value);
    setAttempt(undefined);
  }

  function change(key:string,value:string|number) {
    setValues(previous=>({...previous,[key]:value}));
    edit("");
  }

  return <section className={"card "+styles.explorer} aria-label={title} data-manipulation-lab={lab}>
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
      <button type="button" disabled={!guess.trim()} onClick={()=>setAttempt(checkManipulationPrediction(prediction,guess)?"correct":"retry")}>Check prediction</button>
      <button type="button" onClick={()=>setAttempt("reveal")}>Show explanation</button>
    </div>
    {attempt && <p role="status">{showAnswer
      ? <>{attempt==="correct" ? "Correct. " : "Answer. "}<Formula tex={prediction.answer} /></>
      : "Try again. Give the expression in the requested form."}</p>}
    {showAnswer && <>
      {prediction.figure && <div style={{maxWidth:"26rem"}}><ModelFigure figure={prediction.figure} /></div>}
      <table><tbody>{prediction.rows.map(([label,tex])=><tr key={label}>
        <th scope="row">{label}</th><td><Formula tex={tex} /></td></tr>)}</tbody></table>
    </>}
  </section>;
}
