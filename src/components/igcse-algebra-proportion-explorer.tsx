"use client";

import { useState } from "react";
import { renderToString } from "katex";
import { algebraProportionControls, algebraProportionModel, proportionCurve, type AlgebraProportionLab } from "@/lib/igcse-algebra-proportion-model";
import styles from "./number-types-explorer.module.css";

function Formula({tex}:{tex:string}) {
  return <span dangerouslySetInnerHTML={{__html:renderToString(tex)}} />;
}

function Graph({model}:{model:ReturnType<typeof algebraProportionModel>}) {
  const X=(x:number)=>36+x/model.maxX*270;
  const Y=(y:number)=>171-y/model.maxY*148;
  const points=proportionCurve(model).map(([x,y])=>`${X(x)},${Y(y)}`).join(" ");
  const [original,scaled]=model.samples;
  const yTick=Math.floor(model.maxY*0.75);
  return <svg viewBox="0 0 330 207" role="img" aria-label={`${model.exponent>0?"Direct":"Inverse"} proportion graph with x values ${original.x} and ${scaled.x} marked`}
    style={{width:"100%",maxWidth:"26rem"}}>
    <path d="M36 22V171H306" stroke="currentColor" fill="none" />
    <path d="M31 28l5-6 5 6 M300 166l6 5-6 5" stroke="currentColor" fill="none" />
    <text x="16" y="28" fill="currentColor" fontSize="12">y</text>
    <text x="315" y="176" fill="currentColor" fontSize="12">x</text>
    <text x="27" y="188" fill="currentColor" fontSize="11">0</text>
    <text x="29" y={Y(yTick)+4} textAnchor="end" fill="currentColor" fontSize="11">{yTick}</text>
    <line x1="33" x2="39" y1={Y(yTick)} y2={Y(yTick)} stroke="currentColor" />
    <polyline points={points} fill="none" stroke="#2b7190" strokeWidth="2.6" data-proportion-curve />
    {model.samples.map(sample=><g key={sample.x}>
      <path d={`M36 ${Y(sample.y)}H${X(sample.x)}V171`} fill="none" stroke="#946327" strokeDasharray="4 3" opacity=".7" />
      <circle cx={X(sample.x)} cy={Y(sample.y)} r="4" fill="#aa641a" data-proportion-sample />
      <text x={X(sample.x)} y="190" textAnchor="middle" fill="currentColor" fontSize="11">{sample.x}</text>
    </g>)}
  </svg>;
}

export default function IgcseAlgebraProportionExplorer({lab,title}:{lab:AlgebraProportionLab;title:string}) {
  const controls=algebraProportionControls[lab];
  const [values,setValues]=useState(()=>Object.fromEntries(controls.map(control=>[control.key,control.value])));
  const model=algebraProportionModel(lab,values);
  const change=(key:string,value:string|number)=>setValues(previous=>({...previous,[key]:value}));
  return <section className={"card "+styles.explorer} aria-label={title} data-algebra-proportion-lab={lab}>
    <h3>{title}</h3>
    <div className={styles.controls}>{controls.map(control=>"values" in control
      ? <label key={control.key}>{control.label}<select value={values[control.key]} onChange={event=>change(control.key,event.currentTarget.value)}>
        {control.values.map(value=><option key={value}>{value}</option>)}
      </select></label>
      : <label key={control.key}>{control.label} <span aria-hidden="true">{values[control.key]}</span>
        <input type="range" min={control.min} max={control.max} step={control.step} value={values[control.key]}
          onChange={event=>change(control.key,Number(event.currentTarget.value))} />
      </label>)}</div>
    <p role="status"><Formula tex={model.rule} /> <Formula tex={model.scaleRule} /></p>
    <Graph model={model} />
    <table><thead><tr><th scope="col">Input x</th><th scope="col">Output y</th><th scope="col">Invariant</th></tr></thead>
      <tbody>{model.samples.map(sample=><tr key={sample.x}><th scope="row">{sample.x}</th>
        <td><Formula tex={sample.exact} /></td><td><Formula tex={model.invariant} /></td>
      </tr>)}</tbody>
    </table>
  </section>;
}
