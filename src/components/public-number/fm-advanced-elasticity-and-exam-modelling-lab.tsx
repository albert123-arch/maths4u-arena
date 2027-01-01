import type {ActivityProps} from "@/lib/public-activities";
import {examTrial,fmElasticExamLabs,type FMElasticExamModel} from "@/lib/public-fm-advanced-elasticity-and-exam-modelling-tools";
import {Investigation} from "./fm-investigation";
import {useState} from "react";
import {motionValue as f} from "@/lib/public-m1-motion";
import {jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function FMElasticExamLab({model,values,change}:ActivityProps<FMElasticExamModel>){
  const d=examTrial(model,values),[show,setShow]=useState(false);
  const points=Array.from({length:97},(_,n)=>d.measure(n/6));
  const val=(p:typeof d.p)=>show?p.stored:p.K;
  const max=Math.max(...points.map(val)),X=(s:number)=>62+316*s/d.stop,Y=(z:number)=>226-137*z/max;
  const point=(p:typeof d.p)=>X(p.s)+","+Y(val(p));
  return <Investigation notes={d} title={d.title} activity={fmElasticExamLabs[model]} values={values} change={change}
    label={"Travel = "+f(d.p.s)+" m"} ticks={n=>f(d.measure(n).s)+" m"}
    extra={<button type="button" aria-pressed={show} onClick={()=>setShow(!show)}>{show?"Kinetic graph":"Elastic graph"}</button>}>
    <text x="220" y="49">{show?"Elastic":"Kinetic"} energy (J)</text>
    <g data-energy={show?"stored":"kinetic"}>
      <path className={s.axis} d="M62 78V226H389"/>
      <path className={s.guide} d={"M62 "+Y(val(d.p))+"H"+X(d.p.s)+"V226"}/>
      <polyline points={points.map(point).join(" ")} stroke={jade} strokeWidth="3" fill="none"/>
      {d.clear&&<path className={s.guide} d={"M"+X(1)+" 78V226"}/>}
      {d.blocked&&<path d="M378 80V226" stroke={copper} strokeWidth="4"/>}
      <text x="62" y="69">{f(max)}</text>
      <circle cx={X(d.p.s)} cy={Y(val(d.p))} r="6" fill={paper} stroke={copper} strokeWidth="3"/>
    </g>
    <text x="62" y="253">0</text>
    <text x="220" y="253">Travel (m)</text>
    <text x="378" y="253">{f(d.stop)}</text>
    <text x="220" y="283">Length = {f(d.p.length)} m</text>
    <text x="220" y="314">E = {f(d.p.stored)} J · K = {f(d.p.K)} J</text>
  </Investigation>;
}
