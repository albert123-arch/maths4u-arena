import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {shares,roundShare,sectorPath,type WafflePieModel} from "@/lib/public-s7-pie-charts-and-waffle-diagrams-tools";
import s from "./curve-plane.module.css";

export default function WafflePieLab({values:v,change}:ActivityProps<WafflePieModel>){
  const r=shares(v),[a,b,c,focus,grid,show]=v;
  const stripe=useId(),fill=["var(--jade)","url(#"+stripe+")","var(--page)"];
  const step=Math.min(30,308/r.rows,320/r.columns),letter="ABC"[focus];
  return <div className={s.lab}>
    <p>A solid · B striped · C plain</p>
    <svg viewBox={grid?"0 0 360 "+(r.rows*step+20):"0 0 360 230"} role="img"
      aria-label={(grid?"Waffle, "+r.columns+" cells per full row":"Pie chart")+". A "+a+", B "+b+", C "+c+". Selected "+letter}>
      <defs><pattern id={stripe} width="7" height="7" patternUnits="userSpaceOnUse">
        <rect width="7" height="7" fill="var(--copper)"/><path d="M0 7L7 0" stroke="var(--page)" strokeWidth="2"/>
      </pattern></defs>
      {grid?Array.from({length:r.total},(_,i)=>{
        const group=i<a?0:i<a+b?1:2;
        return <rect key={i} x={180+(i%r.columns-r.columns/2)*step+1} y={11+Math.floor(i/r.columns)*step}
          width={step-2} height={step-2} fill={fill[group]} stroke="currentColor" strokeWidth={group===focus?2.5:1}/>;
      }):[0,1,2].sort((x,y)=>Number(x===focus)-Number(y===focus)).map(i=>r.counts[i]>0&&
        <path key={i} d={sectorPath(r.start[i],r.angles[i])} fill={fill[i]} stroke="currentColor" strokeWidth={i===focus?4:1.5}/>)}
    </svg>
    <p>{letter} · {r.counts[focus]} of {r.total} {grid?"cells":"responses"}</p>
    <button type="button" onClick={()=>change(4,1-grid)}>{grid?"Show pie":"Show waffle"}</button>
    <button type="button" onClick={()=>change(3,(focus+1)%3)}>Next group</button>
    <button type="button" onClick={()=>change(5,1-show)}>{show?"Hide angles":"Check angles"}</button>
    {show===1&&<table><caption>Full turn · 360°</caption>
      <thead><tr><th scope="col">Set</th><th scope="col">Count</th><th scope="col">Share</th><th scope="col">Angle</th></tr></thead>
      <tbody>{r.counts.map((n,i)=><tr key={i}><th scope="row">{"ABC"[i]}</th><td>{n}</td><td>{roundShare(n*100/r.total)}%</td><td>{roundShare(r.angles[i])}°</td></tr>)}</tbody>
    </table>}
  </div>;
}
