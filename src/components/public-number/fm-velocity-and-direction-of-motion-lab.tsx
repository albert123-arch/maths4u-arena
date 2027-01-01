import type {ActivityProps} from "@/lib/public-activities";
import {directionTrial,fmTangentFlightLabs,type FMTangentFlightModel} from "@/lib/public-fm-velocity-and-direction-of-motion-tools";
import {FMStory} from "./fm-story";
import {useState} from "react";
import {motionValue as f} from "@/lib/public-m1-motion";
import {flightScale} from "@/lib/public-fm-projectile";
import {FlightDiagram} from "./fm-flight-diagram";
import {VectorMark} from "./fm-wheel";
import {copper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function FMTangentFlightLab({model,values,change}:ActivityProps<FMTangentFlightModel>){
  const d=directionTrial(model,values),[ring,setRing]=useState(false);
  const {X,Y}=flightScale(d);
  return <FMStory key={model} title={d.title} notes={d} activity={fmTangentFlightLabs[model]} values={values} change={change}
    label={n=>"Moving point · "+f(d.at(n).t)+" s"}
    steps={[["Launch",0],["Apex",8],["Landing",16]]}
    extra={<button type="button" aria-pressed={ring} onClick={()=>setRing(!ring)}>{ring?"Hide ring tangent":"Show ring tangent"}</button>}
    draw={n=>{
      const p=d.at(n),x=X(p.x),y=Y(p.y),a=X(d.sample.x),b=Y(d.sample.y);
      const L=33/Math.hypot(1,d.m);
      return <>
        <text x="220" y="48">Angle = {f(p.angle)}° · speed = {f(p.speed)} m/s</text>
        <FlightDiagram d={d} frame={n}>
          {d.test?<path d={"M"+(x-L)+" "+(y+L*d.m)+"l"+2*L+" "+(-2*L*d.m)}
              stroke="currentColor" strokeWidth="2.5" strokeDasharray="5 3"/>:
            <path d={"M"+X(0)+" 216L"+x+" "+y} className={s.guide}/>}
          <circle cx={a} cy={b} r="10" stroke={copper} strokeWidth="2.5" fill="none"/>
          {ring&&<g data-ring="yes">
            <VectorMark x={a} y={b} dx={36*d.ux/d.sample.speed} dy={-36*d.sample.vy/d.sample.speed} colour={copper}/>
          </g>}
        </FlightDiagram>
        <text x="220" y="275">Moving slope = {f(p.vy/d.ux)}</text>
        <text x="220" y="305">{ring?"Ring slope = "+f(d.slope):d.test?"Line slope = "+d.m:n===0?"Chord begins at release":"Chord slope = "+f(p.y/p.x)}</text>
      </>;
    }}/>;
}
