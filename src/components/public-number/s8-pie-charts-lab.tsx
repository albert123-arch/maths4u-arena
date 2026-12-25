import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {comparePies8,undoSector8,type PieCharts8Model} from "@/lib/public-s8-pie-charts-tools";
import {roundShare,sectorPath} from "@/lib/public-s7-pie-charts-and-waffle-diagrams-tools";
import s from "./curve-plane.module.css";

function Pie({x,angles,chosen,pattern}:{x:number;angles:number[];chosen:number;pattern:string}){
  return <g transform={"translate("+(x-180)+" 0)"}>
    {angles.map((n,i)=>n>0&&<path key={i} d={sectorPath(angles.slice(0,i).reduce((p,q)=>p+q,0),n)}
      stroke="currentColor" strokeWidth="1.6" fill={["var(--jade)","url(#"+pattern+")","var(--page)"][i]}/>)}
    {angles[chosen]>0&&<path d={sectorPath(angles.slice(0,chosen).reduce((p,q)=>p+q,0),angles[chosen])} fill="none" stroke="currentColor" strokeWidth="5"/>}
  </g>;
}
export default function PieCharts8Lab({model,values:v,change}:ActivityProps<PieCharts8Model>){
  const id=useId(),stripe=<defs><pattern id={id} patternUnits="userSpaceOnUse" width="9" height="9">
    <rect width="9" height="9" fill="var(--copper)"/><path d="M0 9L9 0" stroke="var(--page)" strokeWidth="2.5"/>
  </pattern></defs>;
  if(model==="s8UndoSector"){
    const [n,deg,other,show]=v,{total,count,valid}=undoSector8(v);
    return <div className={s.lab}>
      <svg role="img" viewBox="0 0 460 255" aria-label={deg+" degrees represents "+n+". Compare "+other+" degrees using the same whole."}>
        {stripe}
        <Pie x={114} angles={[deg,360-deg]} chosen={0} pattern={id}/>
        <Pie x={346} angles={[other,360-other]} chosen={0} pattern={id}/>
        <text x="114" y="241" textAnchor="middle">{deg}° · {n}</text>
        <text x="346" y="241" textAnchor="middle">{other}° · ?</text>
      </svg>
      <button type="button" onClick={()=>change(2,180)}>Half turn</button>
      <button type="button" onClick={()=>change(2,360)}>Full turn</button>
      <button type="button" aria-pressed={!!show} onClick={()=>change(3,1-show)}>Show scale</button>
      {!!show&&<><table><caption>One total · values shown to at most 2 decimal places</caption>
        <thead><tr><th>Angle</th><th>{deg}°</th><th>{other}°</th><th>360°</th></tr></thead>
        <tbody><tr><th scope="row">Count</th><td>{n}</td><td>{roundShare(count)}</td><td>{roundShare(total)}</td></tr></tbody>
      </table>{!valid&&<p>At least one exact result is fractional.</p>}</>}
    </div>;
  }
  const {left,right}=comparePies8(v),i=v[6];
  return <div className={s.lab}>
    <p>A solid · B striped · C plain</p>
    <svg role="img" viewBox="0 0 460 255" aria-label={"Categories A, B and C. Left counts "+left.counts.join(", ")+". Right counts "+right.counts.join(", ")+". Compare "+"ABC"[i]}>
      {stripe}
      <Pie x={114} angles={left.angles} chosen={i} pattern={id}/>
      <Pie x={346} angles={right.angles} chosen={i} pattern={id}/>
      <text x="114" y="241" textAnchor="middle">Left · {left.total}</text>
      <text x="346" y="241" textAnchor="middle">Right · {right.total}</text>
    </svg>
    <p>Category {"ABC"[i]} · left {left.counts[i]} · right {right.counts[i]}</p>
    <button type="button" onClick={()=>change(6,(i+1)%3)}>Next category</button>
    <button type="button" aria-pressed={!!v[7]} onClick={()=>change(7,1-v[7])}>Angle table</button>
    {!!v[7]&&<table><caption>Category {"ABC"[i]} · rounded to at most 2 decimal places</caption>
      <thead><tr><th>Survey</th><th>Count</th><th>Share</th><th>Angle</th></tr></thead>
      <tbody>{[left,right].map((p,j)=><tr key={j}><th scope="row">{j?"Right":"Left"}</th>
        <td>{p.counts[i]}</td><td>{roundShare(p.percent)}%</td><td>{roundShare(p.sector)}°</td></tr>)}</tbody>
    </table>}
  </div>;
}
