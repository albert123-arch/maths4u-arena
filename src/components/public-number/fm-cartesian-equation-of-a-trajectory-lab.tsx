import type {ActivityProps} from "@/lib/public-activities";
import {cartesianTrial,fmTrajectoryLabs,type FMTrajectoryModel} from "@/lib/public-fm-cartesian-equation-of-a-trajectory-tools";
import {FMStory} from "./fm-story";
import {useState} from "react";
import {motionValue as f} from "@/lib/public-m1-motion";
import {jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function FMTrajectoryLab({model,values,change}:ActivityProps<FMTrajectoryModel>){
  const d=cartesianTrial(model,values),[line,setLine]=useState(true),R=d.end.x;
  const title={clock:"Eliminate the clock",angle:"Initial angle and speed",height:"Launch from a platform",recover:"Read the coefficients",symmetry:"Equal heights"}[d.kind];
  const scale=Math.min(334/R,144/(line?Math.max(d.line(R),d.high):d.high));
  const X=(x:number)=>220+scale*(x-R/2),Y=(y:number)=>225-y*scale;
  const curve=Array.from({length:81},(_,i)=>{const x=R*i/80;return X(x)+","+Y(d.Y(x))}).join(" ");
  return <FMStory key={model} title={title} notes={d} activity={fmTrajectoryLabs[model]} values={values} change={change}
    label={n=>"Horizontal distance = "+f(d.at(n).x)+" m"}
    steps={[["Launch",0],["Half range",8],["Landing",16]]}
    extra={<button type="button" aria-pressed={line} onClick={()=>setLine(!line)}>{line?"Hide straight line":"Show straight line"}</button>}
    draw={n=>{
      const p=d.at(n),x=X(p.x),y=Y(p.y),top=Y(d.line(p.x));
      return <>
        <text x="220" y="48">x = {f(p.x)} m · t = {f(p.t)} s</text>
        <path d={"M"+X(0)+" 68V225M30 225H410"} className={s.axis}/>
        {line&&<g data-straight="yes">
          <path d={"M"+X(0)+" "+Y(d.height)+"L"+X(R)+" "+Y(d.line(R))} stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray="6 5"/>
          <path d={"M"+x+" "+y+"V"+top} stroke={copper} strokeWidth="3"/>
          <circle cx={x} cy={top} r="4" fill={copper}/>
        </g>}
        <polyline points={curve} stroke={jade} strokeWidth="3" fill="none"/>
        {d.kind==="symmetry"&&<g data-mirror="yes">
          <path d={"M"+x+" "+y+"H"+X(R-p.x)} className={s.guide}/>
          <circle cx={X(R-p.x)} cy={y} r="8" fill="none" stroke={copper} strokeWidth="2.5"/>
        </g>}
        <circle cx={x} cy={y} r="5" fill={paper} stroke="currentColor" strokeWidth="3"/>
        <text x="220" y="258">Straight line = {f(d.line(p.x))} m</text>
        <text x="220" y="285">Gravity drop = {f(d.drop(p.x))} m</text>
        <text x="220" y="312">Height = {f(d.Y(p.x))} m</text>
      </>;
    }}/>;
}
