import type {ActivityProps} from "@/lib/public-activities";
import {elasticOrbit,fmElasticOrbitLabs,type FMElasticOrbitModel} from "@/lib/public-fm-elastic-circular-motion-tools";
import {FMStory} from "./fm-story";
import {useState} from "react";
import {motionValue as f} from "@/lib/public-m1-motion";
import {orbitView} from "@/lib/public-fm-orbit-view";
import {VectorMark} from "./fm-wheel";
import {jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function FMElasticOrbitLab({model,values,change}:ActivityProps<FMElasticOrbitModel>){
  const d=elasticOrbit(model,values);
  const [side,setSide]=useState(false),[yaw,setYaw]=useState(0);
  const scale=Math.min(124/d.r,117/(d.h+d.r*.35));
  const mid=d.cone?d.h/2:d.ring?-d.h/2:0;
  const options=<>
    <button type="button" aria-pressed={side} onClick={()=>setSide(!side)}>{side?"Orbit view":"Axial section"}</button>
    <button type="button" disabled={side} onClick={()=>setYaw((yaw+45)%360)}>Rotate 45°</button>
  </>;
  return <FMStory key={model} title={d.title} notes={d} activity={fmElasticOrbitLabs[model]} values={values} change={change}
    steps={[["Start position",0],["Quarter turn",4],["Half turn",8]]} extra={options}
    label={n=>"Time = "+f(d.at(n).time)+" s"}
    draw={n=>{
      const p=d.at(n),camera=orbitView(side?p.angle*180/Math.PI:yaw,side?0:19,scale,157);
      const O=camera.xy([0,-mid,0]),A=camera.xy([0,mid,0]),B=camera.xy([p.x,-mid,p.z]);
      const [x,y]=B,q=Math.min(52,d.r*scale*.65)/(scale*d.r);
      return <>
        <text x="220" y="48">{side?"Axial section":"3D view · turn "+yaw+"°"}</text>
        <g data-camera={side?"section":yaw}>
          {!d.cone&&[.5,1.14].map(r=><polygon key={r} points={camera.rim(d.r*r,-mid).join(" ")}
            stroke={jade} strokeWidth="1.4" fill={jade} fillOpacity=".07"/>)}
          <polyline points={camera.rim(d.r,-mid).join(" ")} fill="none" stroke={jade} strokeWidth="3"/>
          <path className={s.guide} d={"M"+A+"L"+O+"L"+B}/>
          <path d={"M"+A+(d.ring?"L"+O:"")+"L"+B} stroke="currentColor" strokeWidth="2.5" fill="none"/>
          {d.ring?<rect x={A[0]-9} y={A[1]-9} width="18" height="18" fill={copper}/>:<circle cx={A[0]} cy={A[1]} r="5" fill="currentColor"/>}
          <circle cx={O[0]} cy={O[1]} r="4" fill="currentColor"/>
          <VectorMark x={x} y={y} dx={(O[0]-x)*q} dy={(O[1]-y)*q} colour={copper}/>
          <circle cx={x} cy={y} r="6" fill={paper} stroke="currentColor" strokeWidth="3"/>
        </g>
        <text x="220" y="268">Radius = {f(d.r)} m · L = {f(d.L)} m</text>
        <text x="220" y="294">{d.rough?"Inward friction = "+f(d.friction)+" N":d.ring?"Hanging length = "+f(d.h)+" m":d.cone?"Drop = "+f(d.h)+" m":"Speed = "+f(d.r*d.w)+" m/s"}</text>
        <text x="220" y="320">Inward resultant = {f(d.radial)} N</text>
      </>;
    }}/>;
}
