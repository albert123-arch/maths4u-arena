"use client";

import { useState } from "react";
import { graphNumber, practicalGraphsControls, practicalGraphsModel, type PracticalGraphsLab } from "@/lib/igcse-practical-graphs-model";
import PracticalGraphsPlot from "./practical-graphs-plot";
import styles from "./number-types-explorer.module.css";

export default function IgcsePracticalGraphsExplorer({lab,title}:{lab:PracticalGraphsLab;title:string}) {
  const controls=practicalGraphsControls[lab];
  const [state,setState]=useState(()=>Object.fromEntries(controls.map(control=>[control.key,control.value])));
  const model=practicalGraphsModel(lab,state);
  const change=(key:string,value:string)=>setState(previous=>({...previous,[key]:Number(value)}));
  return <section className={"card "+styles.explorer} aria-label={title} data-practical-graphs-lab={lab}>
    <h3>{title}</h3>
    <div className={styles.controls}>{controls.map(control=>"options" in control
      ? <label key={control.key}>{control.label}<select value={state[control.key]} onChange={e=>change(control.key,e.currentTarget.value)}>
        {control.options.map(([value,label])=><option key={value} value={value}>{label}</option>)}
      </select></label>
      : <label key={control.key}>{control.label} <span aria-hidden="true">{graphNumber(state[control.key])}</span>
        <input type="range" min={control.min} max={control.max} step={control.step} value={state[control.key]} onChange={e=>change(control.key,e.currentTarget.value)} />
      </label>)}</div>
    <p role="status">{model.result}</p>
    <PracticalGraphsPlot model={model} />
    {model.headers&&<table><thead><tr>{model.headers.map(label=><th key={label} scope="col">{label}</th>)}</tr></thead>
      <tbody>{model.rows?.map(([name,...values])=><tr key={name}><th scope="row">{name}</th>
        {values.map((value,i)=><td key={i}>{typeof value==="number"?graphNumber(value):value}</td>)}
      </tr>)}</tbody></table>}
    <p>{model.detail}</p>
  </section>;
}
