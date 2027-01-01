import type {ActivityProps} from "@/lib/public-activities";
import {pendulumTrial,fmConicalLabs,type FMConicalModel} from "@/lib/public-fm-conical-pendulums-and-smooth-surfaces-tools";
import {FMStory} from "./fm-story";
import {useState} from "react";
import {motionValue as f} from "@/lib/public-m1-motion";
import {orbitView} from "@/lib/public-fm-orbit-view";
import {jade,copper,paper} from "./am-vector-plane";
import {VectorMark} from "./fm-wheel";
import s from "./curve-plane.module.css";

export default function FMConicalLab({model,values,change}:ActivityProps<FMConicalModel>){
  const d=pendulumTrial(model,values),[section,setSection]=useState(false),[split,setSplit]=useState(false);
  const {cone,bowl,r,L}=d;
  const extent=bowl?L:cone?d.d*1.25:d.d;
  const scale=Math.min(115/L,113/extent);
  const mid=cone?extent/2:-extent/2,h=cone?d.d-mid:-d.d-mid;
  const options=<>
    <button type="button" aria-pressed={section} onClick={()=>setSection(!section)}>{section?"Orbit view":"Axial section"}</button>
    <button type="button" aria-pressed={split} onClick={()=>setSplit(!split)}>{split?"Single force":"Show components"}</button>
  </>;
  return <FMStory key={model} notes={d} title={cone?"Inside a smooth cone":bowl?"Inside a spherical bowl":"Conical pendulum"}
    activity={fmConicalLabs[model]} values={values} change={change} extra={options}
    steps={[["Start",0],["Quarter turn",4],["Half turn",8]]} label={frame=>"Time = "+f(d.at(frame).time)+" s"}
    draw={frame=>{
      const p=d.at(frame);
      const {xy,rim}=orbitView(section?p.angle*180/Math.PI:0,section?0:17,scale,cone?167:148);
      const pivot=xy([0,-mid,0]),C=xy([0,h,0]),B=xy([p.x,h,p.y]);
      const [x,y]=B;
      const length=56/d.magnitude;
      const dx=(C[0]-x)/scale/r*d.inward*length,dy=(C[1]-y)/scale/r*d.inward*length;
      const up=-d.up*length*Math.cos(section?0:17*Math.PI/180);
      const edge=(t:number)=>cone?rim(r*1.25*t,extent*t-mid):rim(L*Math.cos(t*Math.PI/2),-mid-L*Math.sin(t*Math.PI/2));
      const mesh=bowl||cone?Array.from({length:10},(_,idx)=>edge(idx/9)):[];
      return <>
        <text x="220" y="47">{section?"Axial section · follows bead":"3D orbit · horizontal ring"}</text>
        <g data-section={section?"yes":"no"} data-split={split?"yes":"no"}>
          {(bowl||cone)&&<g stroke={jade} opacity=".5" fill="none">
            {mesh.map((ring,n)=><polyline key={n} points={ring.join(" ")} strokeWidth={(cone?n===9:n===0)?3:1}/>)}
            {mesh[0].map((_,n)=>n%4?null:<polyline key={n} points={mesh.map(z=>z[n]).join(" ")}/>)}
          </g>}
          <path d={"M"+pivot+"L"+C+"L"+B} className={s.guide}/>
          <polyline points={rim(r,h).join(" ")} stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d={"M"+pivot+"L"+B} stroke="currentColor" strokeWidth="2" strokeDasharray={bowl?"4 4":undefined}/>
          <circle cx={pivot[0]} cy={pivot[1]} r="4" fill="currentColor"/>
          <VectorMark x={x} y={y} dx={0} dy={-up} colour="currentColor"/>
          {split?<><VectorMark x={x} y={y} dx={dx} dy={dy} colour={copper}/>
            <VectorMark x={x} y={y} dx={0} dy={up}/></>:<VectorMark x={x} y={y} dx={dx} dy={dy+up} colour={copper}/>}
          <circle cx={x} cy={y} r="6" fill={paper} stroke="currentColor" strokeWidth="3"/>
        </g>
        <text x="220" y="287">Radius = {f(r)} m · {cone?"rise":"drop"} = {f(d.d)} m</text>
        <text x="220" y="315">{split?"Up "+f(d.up)+" N · inward "+f(d.inward)+" N":
          (bowl||cone?"Normal":"Tension")+" = "+f(d.magnitude)+" N"}</text>
      </>;
    }}/>;
}
