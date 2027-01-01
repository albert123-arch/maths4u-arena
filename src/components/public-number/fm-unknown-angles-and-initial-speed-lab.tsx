import type {ActivityProps} from "@/lib/public-activities";
import {inverseTrial,fmLaunchInverseLabs,type FMLaunchInverseModel} from "@/lib/public-fm-unknown-angles-and-initial-speed-tools";
import {FMStory} from "./fm-story";
import {useState} from "react";
import {motionValue as f} from "@/lib/public-m1-motion";
import {jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function FMLaunchInverseLab({model,values,change}:ActivityProps<FMLaunchInverseModel>){
  const d=inverseTrial(model,values),[sight,setSight]=useState(false);
  const bottom=Math.min(0,d.H),top=Math.max(...d.options.map(z=>z.high));
  const scale=Math.min(334/d.D,147/(top-bottom));
  const X=(x:number)=>220+scale*(x-d.D/2),Y=(y:number)=>152-scale*(y-(top+bottom)/2);
  return <FMStory key={model} title={d.title} notes={d} activity={fmLaunchInverseLabs[model]} values={values} change={change}
    label={n=>"Time = "+f(d.path.at(n).t)+" s"}
    steps={[["Launch",0],["Halfway",8],["At target",16]]}
    extra={<button type="button" aria-pressed={sight} onClick={()=>setSight(!sight)}>{sight?"Hide sight line":"Join launch and target"}</button>}
    draw={n=>{
      const p=d.path.at(n);
      return <>
        <text x="220" y="49">Target ({d.D}, {d.H}) m</text>
        <path d={"M"+X(0)+" 66V238M30 "+Y(0)+"H410"} className={s.axis}/>
        {sight&&<path data-sight="yes" d={"M"+X(0)+" "+Y(0)+"L"+X(d.D)+" "+Y(d.H)} stroke={copper} strokeWidth="2.5"/>}
        {d.options.map((z,i)=><polyline key={i} points={Array.from({length:81},(_,j)=>{
          const point=z.at(j/5);
          return X(point.x)+","+Y(point.y);
        }).join(" ")} data-selected={d.chosen===i?"yes":"no"} fill="none"
          stroke={d.chosen===i?jade:"currentColor"} strokeWidth={d.chosen===i?3.5:2} strokeDasharray={d.chosen===i?undefined:"6 4"}/>)}
        <circle cx={X(d.D)} cy={Y(d.H)} r="10" stroke={copper} strokeWidth="3" fill="none"/>
        <circle cx={X(p.x)} cy={Y(p.y)} r="5" stroke="currentColor" strokeWidth="3" fill={paper}/>
        <text x="220" y="261">Launch angle = {f(d.path.angle)}°</text>
        <text x="220" y="289">x = {f(p.x)} m · y = {f(p.y)} m</text>
        <text x="220" y="316">Vertical velocity = {f(p.vy)} m/s</text>
      </>;
    }}/>;
}
