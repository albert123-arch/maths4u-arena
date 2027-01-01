import type {ActivityProps} from "@/lib/public-activities";
import {loopTrial,fmSlackLabs,type FMSlackModel} from "@/lib/public-fm-complete-circles-turning-points-and-slackness-tools";
import {FMStory} from "./fm-story";
import {useState} from "react";
import {motionValue as f} from "@/lib/public-m1-motion";
import {degree} from "@/lib/public-fm-vertical-arc";
import {VerticalTrack} from "./fm-vertical-track";
import {jade,copper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function FMSlackLab({model,values,change}:ActivityProps<FMSlackModel>){
  const d=loopTrial(model,values),[plot,setPlot]=useState(false);
  const X=(a:number)=>54+332*a/Math.PI,Y=(v:number)=>177-15*v;
  const series=(mult:number,from:number,to:number)=>Array.from({length:65},(_,i)=>{
    const a=from+(to-from)*i/64;
    return X(a)+","+Y(d.k-2+mult*Math.cos(a));
  }).join(" ");
  return <FMStory key={model} title={"First event · k = "+d.k} activity={fmSlackLabs[model]} notes={d}
    values={values} change={change} label={frame=>"Time = "+f(d.at(frame).time)+" s"}
    steps={[["Start",0],["Half time",8],["Last frame",16]]}
    extra={<button type="button" aria-pressed={plot} onClick={()=>setPlot(!plot)}>{plot?"Show orbit":"Plot tests"}</button>}
    draw={frame=>{
      const p=d.at(frame);
      return <>
        <text x="220" y="47">{frame===16?d.status:"Angle = "+f(degree(p.angle))+"°"}</text>
        {plot?<g data-cutoff={degree(d.to)}>
          <path d="M54 66V241M54 177H386" className={s.axis}/>
          <path d="M220 66V241" className={s.guide}/>
          <text x="33" y="183">0</text>
          {[0,90,180].map((n,i)=><text key={n} x={54+166*i} y="264">{n}°</text>)}
          {[2,3].map(mult=><g key={mult} stroke={mult===2?jade:copper} fill="none">
            <polyline points={series(mult,0,d.to)} strokeWidth="3"/>
            <polyline points={series(mult,d.to,Math.PI)} strokeWidth="2" strokeDasharray="5 5"/>
            <circle cx={X(p.angle)} cy={Y(d.k-2+mult*p.co)} r={mult===2?6:4} strokeWidth="3"/>
          </g>)}
          <path d={"M"+X(p.angle)+" 66V241"} className={s.guide}/>
        </g>:<VerticalTrack p={p} from={0} showLine={d.kind==="string"||d.kind==="rod"}/>}
        <text x="220" y="288" fill={jade}>{plot?"Speed test V = "+f(p.v2/20):"Speed² = "+f(p.v2)+" m²/s²"}</text>
        <text x="220" y="316" fill={copper}>{plot?"Force test C = "+f(p.Q/10):"Signed Q = "+f(p.Q)+" N"}</text>
      </>;
    }}/>;
}
