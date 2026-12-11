"use client";

import { useId, useState } from "react";
import { graphNumber, practicalGraphsControls, practicalGraphsModel, type GraphPoint, type PracticalGraphsLab } from "@/lib/igcse-practical-graphs-model";
import styles from "./number-types-explorer.module.css";

function Graph({model}:{model:ReturnType<typeof practicalGraphsModel>}) {
  const clip=useId();
  const X=(x:number)=>54+x/model.maxX*290;
  const Y=(y:number)=>188-y/model.maxY*166;
  const coordinates=(points:GraphPoint[])=>points.map(([x,y])=>`${X(x)},${Y(y)}`).join(" ");
  return <svg viewBox="0 0 366 233" role="img" aria-label={`${model.yLabel} versus ${model.xLabel}`} style={{width:"100%",maxWidth:"35rem"}}>
    <defs><clipPath id={clip}><rect x="54" y="22" width="290" height="166" /></clipPath></defs>
    {[0,1,2,3,4,5].map(i=>{
      const x=model.maxX*i/5,y=model.maxY*i/5;
      return <g key={i} fill="currentColor" fontSize="11">
        <path d={`M${X(x)} 22V188 M54 ${Y(y)}H344`} stroke="currentColor" opacity=".2" />
        <text x={X(x)} y="204" textAnchor="middle">{Number(x.toFixed(1))}</text>
        <text x="48" y={Y(y)+4} textAnchor="end">{Number(y.toFixed(1))}</text>
      </g>;
    })}
    <path d="M54 22V188H344" fill="none" stroke="currentColor" />
    <text x="199" y="225" textAnchor="middle" fill="currentColor" fontSize="13">{model.xLabel}</text>
    <text transform="translate(14 105) rotate(-90)" textAnchor="middle" fill="currentColor" fontSize="13">{model.yLabel}</text>
    <g clipPath={`url(#${clip})`}>
      {model.area&&<polygon points={coordinates(model.area)} fill="#4a97bc" opacity=".35" data-practical-area />}
      {model.series.map((series,i)=><polyline key={i} points={coordinates(series)} fill="none" stroke={["#2b779d","#b06b24","#358364"][i]}
        strokeWidth="2.8" strokeDasharray={[undefined,"7 4","2 3"][i]} data-practical-series={i} />)}
      {model.guide&&<polyline points={coordinates(model.guide)} fill="none" stroke="#b06b24" strokeWidth="2" strokeDasharray="4 3" data-practical-guide />}
      {model.points?.map(([x,y])=><circle key={x} cx={X(x)} cy={Y(y)} r="4" fill="#b06b24" data-practical-point />)}
    </g>
  </svg>;
}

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
    <Graph model={model} />
    {model.headers&&<table><thead><tr>{model.headers.map(label=><th key={label} scope="col">{label}</th>)}</tr></thead>
      <tbody>{model.rows?.map(([name,...values])=><tr key={name}><th scope="row">{name}</th>
        {values.map((value,i)=><td key={i}>{typeof value==="number"?graphNumber(value):value}</td>)}
      </tr>)}</tbody></table>}
    <p>{model.detail}</p>
  </section>;
}
