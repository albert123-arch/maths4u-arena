import {useState} from "react";
import type {Activity,ActivityProps} from "@/lib/public-activities";
import {motionValue as f} from "@/lib/public-m1-motion";
import type {MotionTrace} from "@/lib/public-fm-motion-trace";
import {FMStory} from "./fm-story";
import {jade,copper,paper} from "./am-vector-plane";
import {VectorMark} from "./fm-wheel";
import s from "./curve-plane.module.css";

type Props={
  d:MotionTrace & {forceBefore?:number};activity:Activity;values:number[];change:ActivityProps["change"];
};
const labels={v:"Velocity (m/s)",F:"Resultant force (N)",x:"Position (m)"};
export function MotionPlot({d,activity,values,change}:Props){
  const [axis,setAxis]=useState<keyof typeof labels>("v"),[area,setArea]=useState(false);
  const options=<>
    {(["v","F","x"] as const).map((key,i)=><button key={key} type="button" aria-pressed={axis===key} onClick={()=>setAxis(key)}>{["Plot v","Plot force","Plot x"][i]}</button>)}
    <button type="button" disabled={axis==="x"} aria-pressed={area&&axis!=="x"} onClick={()=>setArea(!area)}>{area&&axis!=="x"?"Hide area":"Shade area"}</button>
  </>;
  const points=Array.from({length:129},(_,i)=>d.at(i/8));
  // At a switch, draw both one-sided force values at the same time.
  const jump=axis==="F"&&d.event!==undefined&&d.forceBefore!==undefined?{index:8*d.event,force:d.forceBefore}:null;
  if(jump){
    const i=jump.index;
    points.splice(i,0,{...points[i],F:jump.force});
  }
  const xs=points.map(p=>p.x),left=Math.min(0,...xs),right=Math.max(0,...xs);
  const ys=points.map(p=>p[axis]),lo=Math.min(0,...ys),hi=Math.max(0,...ys);
  const x=(z:number)=>71+298*(z-left)/(right-left||1);
  const T=(z:number)=>72+304*z/d.duration,Y=(z:number)=>231-96*(z-lo)/(hi-lo||1);
  const pt=(p:typeof points[number])=>T(p.t)+","+Y(p[axis]);
  const vmax=Math.max(...points.map(p=>Math.abs(p.v)),1e-6);
  const steps:[string,number][]=[["Start position",0],d.event===undefined?["Half time",8]:["Event",d.event],["End of interval",16]];
  return <FMStory title={d.title} notes={d} activity={activity} values={values} change={change}
    label={n=>"Time = "+f(d.at(n).t)+" s"} extra={options} steps={steps}
    draw={n=>{
      const p=d.at(n),cut=jump?points.filter(q=>q.t<=p.t):points.slice(0,Math.ceil(n*8));
      const shaded=area&&axis!=="x",amount=axis==="v"?p.x-points[0].x:d.mass*(p.v-points[0].v);
      return <g data-motion-axis={axis}>
        <text x="220" y="50">x = {f(p.x)} m · v = {f(p.v)} m/s</text>
        <path className={s.axis} d={"M53 77H387 M"+x(0)+" 66v22"}/>
        <VectorMark x={x(p.x)} y={77} dx={37*p.v/vmax} dy={0} colour={copper}/>
        <circle cx={x(p.x)} cy="77" r="6" fill={paper} stroke={jade} strokeWidth="3"/>
        <text x="220" y="112">{labels[axis]}</text>
        <path className={s.axis} d={"M72 129V237 M63 "+Y(0)+"H387"}/>
        <text x="35" y="142">{Number(hi.toFixed(1))}</text>
        <text x="35" y="236">{Number(lo.toFixed(1))}</text>
        <path className={s.guide} d={"M72 "+Y(p[axis])+"H"+T(p.t)+"V"+Y(0)}/>
        {shaded&&<polygon data-area={f(amount)} points={"72,"+Y(0)+" "+cut.map(pt).join(" ")+" "+pt(p)+" "+T(p.t)+","+Y(0)} fill={jade} opacity=".23"/>}
        <polyline data-force-jump={jump?d.event:undefined} points={points.map(pt).join(" ")} stroke={jade} fill="none" strokeWidth="3"/>
        <circle cx={T(p.t)} cy={Y(p[axis])} r="5" fill={copper}/>
        <text x="72" y="260">0</text>
        <text x="220" y="260">Time (s)</text>
        <text x="376" y="260">{f(d.duration)}</text>
        <text x="220" y="289">a = {f(p.a)} m/s² · F = {f(p.F)} N</text>
        <text x="220" y="317">{shaded?(axis==="v"?"Displacement = "+f(amount)+" m":"Impulse = "+f(amount)+" N s"):"Positive direction →"}</text>
      </g>;
    }}/>;
}
