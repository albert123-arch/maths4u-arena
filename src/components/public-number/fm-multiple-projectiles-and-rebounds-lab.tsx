import type {ActivityProps} from "@/lib/public-activities";
import {stageTrial,fmFlightStagesLabs,type FMFlightStagesModel} from "@/lib/public-fm-multiple-projectiles-and-rebounds-tools";
import {FMStory} from "./fm-story";
import {useState} from "react";
import {motionValue as f} from "@/lib/public-m1-motion";
import {jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Point={x:number;y:number};

export default function FMFlightStagesLab({model,values,change}:ActivityProps<FMFlightStagesModel>){
  const d=stageTrial(model,values),[traces,setTraces]=useState(true);
  const sample=(fn:(t:number)=>Point,T:number)=>Array.from({length:81},(_,i)=>fn(T*i/80));
  const first=d.two?sample(d.a,d.stop):sample(d.before,d.first);
  const second=d.two?sample(d.b,d.elapsed):sample(d.after,d.second);
  const all=[...first,...second],left=Math.min(...all.map(p=>p.x)),right=Math.max(...all.map(p=>p.x));
  const top=Math.max(...all.map(p=>p.y)),scale=Math.min(335/(right-left),140/top);
  const X=(x:number)=>220+(x-(right+left)/2)*scale,Y=(y:number)=>223-y*scale;
  const path=(ps:Point[])=>ps.map(p=>X(p.x)+","+Y(p.y)).join(" ");
  return <FMStory key={model} title={d.title} notes={d} activity={fmFlightStagesLabs[model]} values={values} change={change}
    label={n=>"Global time = "+f(d.at(n).t)+" s"}
    steps={[["Start",0],["Midpoint",8],["Last instant",16]]}
    extra={<button type="button" aria-pressed={traces} onClick={()=>setTraces(!traces)}>{traces?"Hide paths":"Show paths"}</button>}
    draw={n=>{
      const {p,t,other}=d.at(n);
      return <>
        <text x="220" y="49">{d.two?(other?"B time = "+f(t-d.delay)+" s":"B has not launched"):t<d.first?"Approaching impact":"Since impact = "+f(t-d.first)+" s"}</text>
        <path className={s.axis} d="M28 223H412"/>
        {!d.two&&d.wall&&<path d={"M"+X(d.contact.x)+" 71V223"} stroke="currentColor" strokeWidth="3"/>}
        {!d.two&&d.ramp&&<path d={"M"+X(0)+" 223L"+X(right)+" "+Y(right/2)} stroke="currentColor" strokeWidth="3"/>}
        {traces&&<g data-paths="on" fill="none" strokeWidth="3">
          <polyline points={path(first)} stroke={jade}/>
          <polyline points={path(second)} stroke={copper} strokeDasharray="6 3"/>
        </g>}
        {!d.two&&<circle cx={X(d.contact.x)} cy={Y(d.contact.y)} r="10" fill="none" stroke={copper} strokeWidth="2.5"/>}
        <circle cx={X(p.x)} cy={Y(p.y)} r="7" fill={paper} stroke="currentColor" strokeWidth="3"/>
        {other&&<circle cx={X(other.x)} cy={Y(other.y)} r="4.5" fill={copper}/>}
        <text x="220" y="268">{d.two?"A":"Position"} ({f(p.x)}, {f(p.y)}) m</text>
        <text x="220" y="301">{d.two?(other?"B ("+f(other.x)+", "+f(other.y)+") m":"Waiting at x = "+d.D+" m"):"Velocity ("+f(p.vx)+", "+f(p.vy)+") m/s"}</text>
      </>;
    }}/>;
}
