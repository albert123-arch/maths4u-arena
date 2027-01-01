import type {ActivityProps} from "@/lib/public-activities";
import {constraintTrial,fmConstraintsLabs,type FMConstraintsModel} from "@/lib/public-fm-multiple-strings-and-elastic-constraints-tools";
import {Investigation} from "./fm-investigation";
import {useState} from "react";
import {motionValue as f} from "@/lib/public-m1-motion";
import {orbitView} from "@/lib/public-fm-orbit-view";
import {VectorMark} from "./fm-wheel";
import {jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function FMConstraintsLab({model,values,change}:ActivityProps<FMConstraintsModel>){
  const d=constraintTrial(model,values),[section,setSection]=useState(false),[yaw,setYaw]=useState(0);
  const {h,k,r,pair,pendulum}=d,centre=(h-k)/2;
  const scale=!pair?(pendulum?23:27):Math.min(142/Math.max(h+k,1),110/Math.max(r,1),81/(Math.abs(centre)+.34*r));
  const {xy,rim}=orbitView(section?0:yaw,section?0:19,scale,157);
  const up=xy([0,h-centre,0]),down=xy([0,-k-centre,0]),axis=xy([0,-centre,0]),P=xy([r,-centre,0]);
  const cord=(end:number[],value:number,colour:string)=>{
    const dx=end[0]-P[0],dy=end[1]-P[1];
    return <>
      <path d={"M"+P+"L"+end} stroke={colour} strokeWidth="3" strokeDasharray={value<=0?"6 5":undefined}/>
      {value>0&&<VectorMark x={P[0]} y={P[1]} dx={dx*.65} dy={dy*.65} colour={colour}/>}
      <circle cx={end[0]} cy={end[1]} r="5" fill="currentColor"/>
    </>;
  };
  const options=<>
    <button type="button" aria-pressed={section} onClick={()=>setSection(!section)}>{section?"3D view":"Axial section"}</button>
    {!section&&<button type="button" onClick={()=>setYaw(yaw===0?45:yaw>0?-45:0)}>Rotate rig</button>}
  </>;
  return <Investigation title={pair?"Two fixed lengths":pendulum?"Elastic pendulum":"Elastic string on a table"}
    label={d.control} notes={d} activity={fmConstraintsLabs[model]} values={values} change={change} extra={options}>
    <text x="220" y="48">{section?"Section through the axis":"Trial geometry · radius "+f(r)+" m"}</text>
    <g data-yaw={yaw} data-section={section?"yes":"no"}>
      <path d={"M"+up+"L"+down+"M"+axis+"L"+P} className={s.guide}/>
      {r>0&&<polyline points={rim(r,-centre).join(" ")} fill={pair||pendulum?"none":jade} fillOpacity=".1" stroke="currentColor" strokeWidth="1.5"/>}
      {cord(up,d.upper,jade)}{pair&&cord(down,d.lower,copper)}
      <circle cx={P[0]} cy={P[1]} r="7" fill={paper} stroke="currentColor" strokeWidth="3"/>
    </g>
    <text x="220" y="262">{d.status}</text>
    <text x="220" y="288">{pair?"Upper "+f(d.upper)+" N · lower "+f(d.lower)+" N":"Tension = "+f(d.upper)+" N"}</text>
    <text x="220" y="314">{pair||d.u?"ω² = "+f(d.u)+" rad²/s²":"No non-zero orbit"}</text>
  </Investigation>;
}
