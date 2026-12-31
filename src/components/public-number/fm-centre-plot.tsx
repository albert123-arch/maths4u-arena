import type {Centre} from "@/lib/public-fm-centre";
import {motionValue as f} from "@/lib/public-m1-motion";
import {jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export function CentrePlot({d,components}:{d:Centre;components:boolean}){
  const {X,Y,parts,x,y,lo,hi,low,high}=d;
  const ticks=(a:number,b:number)=>Array.from({length:b-a+1},(_,i)=>i+a);
  return <>
    <text x="220" y="48">x right · y up · 1 m grid</text>
    {ticks(lo,hi).map(v=><path key={v} className={s.grid} d={"M"+X(v)+" 66V254"}/>)}
    {ticks(low,high).map(v=><path key={v} className={s.grid} d={"M45 "+Y(v)+"H395"}/>)}
    <path className={s.guide} opacity=".55" d={"M"+X(0)+" 66V254M45 "+Y(0)+"H395"}/>
    {parts.map((p,i)=>{
      const colour=p.mass<0?copper:i%2?copper:jade;
      return <g key={p.name} data-part={p.name}>
        {p.path.length===1?<circle cx={X(p.x)} cy={Y(p.y)} r="9" fill={colour} stroke={paper} strokeWidth="2"/>:
          <polyline points={p.path.map(([a,b])=>X(a)+","+Y(b)).join(" ")}
            stroke={colour} strokeWidth={p.filled?2.5:5} strokeDasharray={p.mass<0?"6 4":undefined}
            fill={p.filled?(p.mass<0?paper:colour):"none"} fillOpacity={p.mass<0?1:.24}/>}
      </g>;
    })}
    <circle cx={X(0)} cy={Y(0)} r="4" fill="currentColor"/>
    {components&&parts.map(p=><rect data-component="" key={p.name} x={X(p.x)-5} y={Y(p.y)-5}
      width="10" height="10" fill={paper} stroke="currentColor" strokeWidth="2"/>)}
    <g data-centre="" transform={"translate("+X(x)+" "+Y(y)+")"}>
      <circle r="11" stroke={paper} strokeWidth="6" fill="none"/>
      <circle r="11" stroke="currentColor" strokeWidth="3" fill="none"/>
      <path d="M-5 0H5M0 -5V5" stroke="currentColor" strokeWidth="2"/>
    </g>
    <text x="220" y="283">{components?"Squares mark component centres":"Dashed axes meet at the origin"}</text>
    <text x="220" y="311">Ring at G = ({f(x)}, {f(y)}) m</text>
  </>;
}
