"use client";

import { useState } from "react";
import { renderToString } from "katex";
import { sequencePositions, sequencesControls, sequencesModel, type SequencesLab } from "@/lib/igcse-sequences-model";
import styles from "./number-types-explorer.module.css";

function Formula({tex}:{tex:string}) {
  return <span dangerouslySetInnerHTML={{__html:renderToString(tex)}} />;
}

function Tiles({first,total}:{first:number;total:number}) {
  return <svg viewBox={`0 0 292 ${20+22*Math.ceil(total/12)}`} role="img" aria-label={`Figure has ${total} tiles, including the first ${first} tiles`}
    style={{width:"100%",maxWidth:"20rem"}}>
    {Array.from({length:total},(_,i)=><rect key={i} x={15+(i%12)*22} y={10+Math.floor(i/12)*22}
      width="18" height="18" rx="2" fill={i<first?"#2a658e":"#b46c24"} />)}
  </svg>;
}

function PositionPlot({terms,selected}:{terms:number[];selected:number}) {
  const low=Math.min(0,...terms)-2,high=Math.max(0,...terms)+2;
  const X=(position:number)=>33+position*36;
  const Y=(term:number)=>15+134*(high-term)/(high-low);
  const ticks=[Math.max(...terms),Math.min(...terms)].filter((value,i,values)=>value!==0&&values.indexOf(value)===i);
  return <svg viewBox="0 0 320 184" role="img" aria-label={`Seven discrete terms. The term at position ${selected} is ${terms[selected-1]}.`}
    style={{width:"100%",maxWidth:"22rem"}}>
    <path d={`M33 15V150 M33 ${Y(0)}H297`} fill="none" stroke="currentColor" opacity=".65" />
    <g fontSize="11" fill="currentColor" textAnchor="middle">
      {sequencePositions.map(n=><text key={n} x={X(n)} y="167">{n}</text>)}
      {ticks.map(value=><text key={value} x="17" y={Y(value)+4}>{value}</text>)}
      <text x="17" y={Y(0)+4}>0</text><text x="300" y="180">n</text>
    </g>
    {sequencePositions.map((n,i)=><circle key={n} cx={X(n)} cy={Y(terms[i])} r={selected===n?6:4}
      fill={selected===n?"#b46c24":"#2a658e"} data-selected={selected===n?"true":undefined} />)}
  </svg>;
}

export default function IgcseSequencesExplorer({lab,title}:{lab:SequencesLab;title:string}) {
  const controls=sequencesControls[lab];
  const [values,setValues]=useState(()=>Object.fromEntries(controls.map(control=>[control.key,control.value])));
  const model=sequencesModel(lab,values);
  const change=(key:string,value:number|string)=>setValues(previous=>({...previous,[key]:value}));
  return <section className={"card "+styles.explorer} aria-label={title} data-sequences-lab={lab}>
    <h3>{title}</h3>
    <div className={styles.controls}>{controls.map(control=>"values" in control
      ? <label key={control.key}>{control.label}<select value={values[control.key]} onChange={event=>change(control.key,event.currentTarget.value)}>
        {control.values.map(value=><option key={value}>{value}</option>)}
      </select></label>
      : <label key={control.key}>{control.label} <span aria-hidden="true">{values[control.key]}</span>
        <input type="range" min={control.min} max={control.max} step={control.step} value={values[control.key]}
          onChange={event=>change(control.key,Number(event.currentTarget.value))} />
      </label>)}</div>
    <p role="status"><Formula tex={model.rule} /> {model.result && <Formula tex={model.result} />}</p>
    {model.figure?.kind==="tiles" && <Tiles {...model.figure} />}
    {model.figure?.kind==="plot" && <PositionPlot {...model.figure} />}
    <table><thead><tr><th scope="col">Position</th>{model.columns.map(c=><th key={c.label} scope="col">{c.label}</th>)}</tr></thead>
      <tbody>{sequencePositions.map((n,i)=><tr key={n}><th scope="row" aria-current={model.selected===n?"true":undefined}>{n}</th>
        {model.columns.map(c=><td key={c.label}>{c.values[i]??"—"}</td>)}
      </tr>)}</tbody>
    </table>
    <p>{model.note}</p>
  </section>;
}
