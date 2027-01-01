import type {ActivityProps} from "@/lib/public-activities";
import {bankTrial,fmBankedLabs,type FMBankedModel} from "@/lib/public-fm-banked-roads-and-limiting-speeds-tools";
import {Investigation} from "./fm-investigation";
import {useState} from "react";
import {motionValue as f} from "@/lib/public-m1-motion";
import {orbitView} from "@/lib/public-fm-orbit-view";
import {VectorMark} from "./fm-wheel";
import {jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function FMBankedLab({model,values,change}:ActivityProps<FMBankedModel>){
  const d=bankTrial(model,values),[yaw,setYaw]=useState(0),[road,setRoad]=useState(false);
  const {c,s:sn,F,t}=d,{xy,rim}=orbitView(yaw,18,126);
  const A=rim(.76,-.24*t),B=rim(1.24,.24*t),P=xy([1,0,0]);
  const sign=d.direction==="Zero"?0:Math.sign(F),len=sign*(24+Math.min(Math.abs(F)*1.5,44));
  const options=<>
    <button type="button" aria-pressed={road} onClick={()=>setRoad(!road)}>{road?"Force section":"3D road"}</button>
    {road&&<button type="button" onClick={()=>setYaw((yaw+45)%360)}>Turn road</button>}
  </>;
  return <Investigation title="A banked curve" label={d.control} notes={d} activity={fmBankedLabs[model]} values={values} change={change} extra={options}>
    <text x="220" y="48">{road?"Higher outside · orbit dashed":"Centre left · outer edge right"}</text>
    {road?<g data-yaw={yaw}>
      <path d={"M"+B.join("L")+"Z M"+A.join("L")+"Z"} fillRule="evenodd" fill={jade} fillOpacity=".12" stroke={jade} strokeWidth="2"/>
      {A.map((a,i)=>i%2?null:<path key={i} d={"M"+a+"L"+B[i]} stroke={jade} opacity=".42"/>)}
      <polyline points={rim(1,0).join(" ")} className={s.guide}/>
      <path d={"M220 166L"+P} stroke={copper} strokeWidth="3"/>
      <circle cx={P[0]} cy={P[1]} r="7" fill={paper} stroke="currentColor" strokeWidth="3"/>
    </g>:<g transform="translate(220 164)" data-direction={d.direction}>
      <path d={"M"+(-112*c)+" "+(112*sn)+"L"+(112*c)+" "+(-112*sn)} stroke="currentColor" strokeWidth="2"/>
      <path d="M-147 0H147" className={s.guide}/>
      <VectorMark dx={0} dy={67} colour="currentColor"/>
      <VectorMark dx={-72*sn} dy={-72*c}/>
      <VectorMark dx={-len*c} dy={len*sn} colour={copper}/>
      <circle r="7" fill={paper} stroke="currentColor" strokeWidth="3"/>
    </g>}
    <text x="220" y="282">{d.direction} · F = {f(F)} N</text>
    <text x="220" y="311">Limit {f(d.cap)} N · {d.status}</text>
  </Investigation>;
}
