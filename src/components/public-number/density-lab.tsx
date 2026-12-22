import type {ActivityProps} from "@/lib/public-activities";
import {areas,type DensityModel} from "@/lib/public-density-tools";
import s from "./density-lab.module.css";

export default function DensityLab({values,change}:ActivityProps<DensityModel>){
  const rows=areas(values),show=!!values[4],letters="ABC";
  return <div className={s.lab}>
    <table>
      <caption>Survey {values[0]} · waiting times in minutes</caption>
      <thead><tr><th scope="col">Bar</th><th scope="col">Minutes</th><th scope="col">Count</th>{show&&<th scope="col">Area</th>}</tr></thead>
      <tbody>{rows.map(({target,left,right,area},i)=><tr key={i}>
        <th scope="row">{letters[i]}</th><td>{left} ≤ t &lt; {right}</td><td>{target}</td>
        {show&&<td>{area} {area===target?"=":area<target?"<":">"} {target}</td>}
      </tr>)}</tbody>
    </table>
    <svg viewBox="0 0 520 312" role="img" aria-label={"Waiting time histogram. Frequency densities "+rows.map((r,i)=>letters[i]+" "+r.h).join(", ")}>
      <text x="258" y="23">Frequency density</text>
      {Array.from({length:6},(_,n)=><g key={n}>
        <text x="32" y={242-40*n}>{n}</text>
        <path className={s.grid} d={"M56 "+(235-40*n)+"h435"}/>
      </g>)}
      {rows.map(({left,right,h},i)=><g key={i}>
        <rect x={56+left*14.5} y={235-40*h} height={40*h} width={(right-left)*14.5} className={i===1?s.second:s.bar}/>
        <text x={56+(left+right)*7.25} y="225">{letters[i]}</text>
      </g>)}
      <path className={s.axis} d="M56 35V235H491"/>
      {[0,...rows.map(r=>r.right)].map(edge=><g key={edge}>
        <path d={"M"+(56+edge*14.5)+" 235v7"} className={s.axis}/>
        <text x={56+edge*14.5} y="265">{edge}</text>
      </g>)}
      <text x="275" y="302">Waiting time (min)</text>
    </svg>
    <div className={s.controls}>{rows.map(({h},i)=><span key={i}>
      <button type="button" aria-label={"Lower "+letters[i]} disabled={h===0} onClick={()=>change(i+1,h-.5)}>−</button>
      <b>{letters[i]}</b>
      <button type="button" aria-label={"Raise "+letters[i]} disabled={h===5} onClick={()=>change(i+1,h+.5)}>+</button>
    </span>)}</div>
    <button type="button" aria-pressed={show} onClick={()=>change(4,show?0:1)}>{show?"Hide areas":"Show areas"}</button>
    <button type="button" onClick={()=>change(0,values[0]%3+1)}>Next survey</button>
  </div>;
}
