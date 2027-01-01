import type {ActivityProps} from "@/lib/public-activities";
import {positionTrial,fmPositionForcesLabs,type FMPositionForcesModel} from "@/lib/public-fm-position-dependent-forces-tools";
import {Investigation} from "./fm-investigation";
import {useState} from "react";
import {motionValue as f} from "@/lib/public-m1-motion";
import {jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function FMPositionForcesLab({model,values,change}:ActivityProps<FMPositionForcesModel>){
  const d=positionTrial(model,values),[force,setForce]=useState(false),p=d.p;
  const ps=Array.from({length:161},(_,i)=>d.read(i/10));
  const get=(z:typeof p)=>force?z.force:z.energy,hi=Math.ceil(Math.max(0,...ps.map(get))),lo=Math.floor(Math.min(0,...ps.map(get)));
  const X=(x:number)=>76+302*(x-d.start)/d.span,Y=(q:number)=>229-140*(q-lo)/(hi-lo);
  const mark=(z:typeof p)=>X(z.x)+","+Y(get(z));
  const boundary=d.turn===null?378:Math.min(378,X(d.turn));
  return <Investigation title={d.title} notes={d} activity={fmPositionForcesLabs[model]} values={values} change={change}
    label={"Test coordinate = "+f(p.x)+" m"} ticks={n=>f(d.read(n).x)+" m"}
    extra={<button type="button" aria-pressed={force} onClick={()=>setForce(!force)}>{force?"Energy graph":"Force graph"}</button>}>
    <text x="220" y="51">{force?"Force (N)":"Initial K + work (J)"}</text>
    <g data-reachable={String(p.possible)} data-graph={force?"force":"energy"}>
      <rect x={boundary} y="86" width={378-boundary} height="145" fill={copper} opacity=".14"/>
      <path className={s.axis} d={"M76 79V235M66 "+Y(0)+"H390"}/>
      <text x="38" y="94">{hi}</text>
      <text x="38" y="234">{lo}</text>
      {force&&<polygon points={"76,"+Y(0)+" "+ps.slice(0,values[0]*10+1).map(mark).join(" ")+" "+X(p.x)+","+Y(0)} fill={jade} opacity=".18"/>}
      <polyline points={ps.map(mark).join(" ")} stroke={jade} strokeWidth="3" fill="none"/>
      <path className={s.guide} d={"M76 "+Y(get(p))+"H"+X(p.x)+"V"+Y(0)}/>
      <circle cx={X(p.x)} cy={Y(get(p))} r="6" fill={paper} stroke={copper} strokeWidth="3"/>
    </g>
    <text x="76" y="257">{d.start}</text>
    <text x="220" y="257">Position (m)</text>
    <text x="378" y="257">{d.start+d.span}</text>
    <text x="220" y="286">Work integral = {f(p.work)} J</text>
    <text x="220" y="315">{p.velocity===null?"Beyond first turn":"Velocity = "+f(p.velocity)+" m/s"}</text>
  </Investigation>;
}
