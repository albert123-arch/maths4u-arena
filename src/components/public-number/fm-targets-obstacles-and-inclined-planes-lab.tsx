import type {ActivityProps} from "@/lib/public-activities";
import {targetTrial,fmFlightTargetsLabs,type FMFlightTargetsModel} from "@/lib/public-fm-targets-obstacles-and-inclined-planes-tools";
import {FMStory} from "./fm-story";
import {useState} from "react";
import {motionValue as f} from "@/lib/public-m1-motion";
import {jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function FMFlightTargetsLab({model,values,change}:ActivityProps<FMFlightTargetsModel>){
  const z=targetTrial(model,values),[ghost,setGhost]=useState(true),d=z.d;
  const scale=Math.min(344/d.end.x,145/Math.max(d.high,z.surface(z.right)));
  const X=(x:number)=>220+(x-d.end.x/2)*scale,Y=(y:number)=>224-y*scale;
  const arc=(t:number)=>Array.from({length:81},(_,i)=>{
    const p=d.atTime(t*i/80);return X(p.x)+","+Y(p.y);
  }).join(" ");
  return <FMStory key={model} title={z.title} notes={z} activity={fmFlightTargetsLabs[model]} values={values} change={change}
    label={n=>"Elapsed time = "+f(z.at(n).t)+" s"}
    steps={[["Release",0],["Half time",8],["First contact",16]]}
    extra={<button type="button" aria-pressed={ghost} onClick={()=>setGhost(!ghost)}>{ghost?"Hide prediction":"Show prediction"}</button>}
    draw={n=>{
      const p=z.at(n);
      return <>
        <text x="220" y="48">{n===16?z.label:z.incline?"Height above the plane":z.roof?"Check the whole width":"Compare at the wall"}</text>
        <path d={"M"+X(0)+" 69V224M26 224H414"} className={s.axis}/>
        <path d={"M"+X(z.left)+" 224V"+Y(z.surface(z.left))+"L"+X(z.right)+" "+Y(z.surface(z.right))+"V224"}
          fill={copper} fillOpacity=".13" stroke={copper} strokeWidth="3"/>
        {ghost&&<polyline data-prediction="yes" points={arc(d.duration)} fill="none" stroke="currentColor" strokeDasharray="4 5" strokeWidth="2"/>}
        <polyline points={arc(p.t)} fill="none" stroke={jade} strokeWidth="3.5"/>
        {z.incline&&<path d={"M"+X(p.x)+" "+Y(p.y)+"V"+Y(z.surface(p.x))} className={s.guide}/>}
        <circle cx={X(p.x)} cy={Y(p.y)} r="6" stroke="currentColor" strokeWidth="3" fill={paper}/>
        <text x="220" y="262">x = {f(p.x)} m · y = {f(p.y)} m</text>
        <text x="220" y="292">{z.incline?"Vertical gap = "+f(z.gap(p.x))+" m":z.roof?"Roof ends at x = "+z.right+" m":"Wall at x = "+z.left+" m"}</text>
        <text x="220" y="318">{z.incline?"Plane slope = "+z.m:"Top height = "+z.W+" m"}</text>
      </>;
    }}/>;
}
