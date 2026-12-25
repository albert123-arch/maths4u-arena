import {useId} from "react";
import type {GraphData9,GraphSeries9} from "@/lib/public-s9-travel-graphs-tools";
import s from "./curve-plane.module.css";

export function ReadingGraph({data,time,guide}:{data:GraphData9;time:number;guide?:GraphSeries9}){
  const id=useId(),{name,x,y,max,high,step,lines,labels}=data;
  const X=(t:number)=>72+342*t/max,Y=(w:number)=>303-244*w/high;
  const path=(trace:GraphSeries9)=>trace.map(([a,b])=>[X(a),Y(b)].join(",")).join(" ");
  const key=labels.map((label,i)=>(i?"Dashed · ":"Solid · ")+label).join(" / ");
  return <>
    <p>{name} · {key}</p>
    <svg viewBox="0 0 460 386" role="img" aria-label={name+". "+y+" against "+x+". "+key+". Cursor "+Number(time.toFixed(3))+(guide?". Tangent shown.":"")}>
      <defs><clipPath id={id}><rect x="70" y="57" width="346" height="248"/></clipPath></defs>
      <text x="72" y="30">{y}</text><text x="243" y="372" textAnchor="middle">{x}</text>
      {Array.from({length:6},(_,i)=>i*high/5).map(n=><g key={n}>
        <path className={n?s.grid:s.axis} d={"M72 "+Y(n)+"H414"}/>
        <text x="64" y={Y(n)+6} textAnchor="end">{Number(n.toFixed(2))}</text>
      </g>)}
      {Array.from({length:1+Math.floor(max/step)},(_,i)=>i*step).map(n=><g key={n}>
        <path className={n?s.grid:s.axis} d={"M"+X(n)+" 59V303"}/>
        <text x={X(n)} y="331" textAnchor="middle">{n}</text>
      </g>)}
      <g clipPath={"url(#"+id+")"}>
        {lines.map((trace,i)=><polyline key={i} className={i?s.other:s.line} points={path(trace)}/>)}
        {guide&&<polyline className={s.span} points={path(guide)}/>}
        <path className={s.guide} d={"M"+X(time)+" 59V303"}/>
      </g>
    </svg>
  </>;
}
