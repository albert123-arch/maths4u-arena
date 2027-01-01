import type {ActivityProps} from "@/lib/public-activities";
import {transferTrial,fmReleaseStagesLabs,type FMReleaseStagesModel} from "@/lib/public-fm-combined-mechanics-and-exam-modelling-tools";
import {FMStory} from "./fm-story";
import {useState} from "react";
import {motionValue as f} from "@/lib/public-m1-motion";
import {VectorMark} from "./fm-wheel";
import {jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function FMReleaseStagesLab({model,values,change}:ActivityProps<FMReleaseStagesModel>){
  const d=transferTrial(model,values),[prior,setPrior]=useState(true);
  const all=[...d.before,...d.path,{x:0,y:d.base}];
  const left=Math.min(...all.map(p=>p.x)),right=Math.max(...all.map(p=>p.x));
  const top=Math.max(...all.map(p=>p.y)),bottom=Math.min(...all.map(p=>p.y));
  const scale=Math.min(300/(right-left),131/(top-bottom));
  const X=(x:number)=>218+(x-(right+left)/2)*scale,Y=(y:number)=>157-(y-(top+bottom)/2)*scale;
  const path=(ps:{x:number;y:number}[])=>ps.map(p=>X(p.x)+","+Y(p.y)).join(" ");
  return <FMStory key={model} title={d.title} notes={d} activity={fmReleaseStagesLabs[model]} values={values} change={change}
    label={n=>"Since release = "+f(d.at(n).t)+" s"}
    steps={[["Release",0],["Half time",8],["End of model",16]]}
    extra={<button type="button" aria-pressed={prior} onClick={()=>setPrior(!prior)}>{prior?"Hide approach":"Show approach"}</button>}
    draw={n=>{
      const p=d.at(n),x=X(p.x),y=Y(p.y),scale=28/Math.hypot(p.vx,p.vy);
      return <>
        <text x="220" y="48">{d.loose?(n===16?"Full length again":"No tension"):p.after?"Rebound age = "+f(p.t-d.first)+" s":"First flight"}</text>
        {prior&&<polyline data-prior="yes" points={path(d.before)} stroke="currentColor" strokeDasharray="5 4" strokeWidth="2.5" fill="none"/>}
        {!d.loose&&<path className={s.axis} d={"M28 "+Y(d.base)+"H412"}/>}
        {(d.loose||d.rim)&&<><path d={"M"+X(0)+" "+Y(0)+"L"+X(d.x0)+" "+Y(d.y0)} className={s.guide}/>
          <circle cx={X(0)} cy={Y(0)} r="4" fill="currentColor"/></>}
        <polyline points={path(d.path)} stroke={jade} strokeWidth="3" fill="none"/>
        <circle cx={X(d.x0)} cy={Y(d.y0)} r="8" fill="none" stroke={copper} strokeWidth="2"/>
        <VectorMark x={x} y={y} dx={scale*p.vx} dy={-scale*p.vy} colour={copper}/>
        <circle cx={x} cy={y} r="5" fill={paper} stroke="currentColor" strokeWidth="3"/>
        <text x="220" y="278">Position ({f(p.x)}, {f(p.y)}) m</text>
        <text x="220" y="307">Velocity ({f(p.vx)}, {f(p.vy)}) m/s</text>
      </>;
    }}/>;
}
