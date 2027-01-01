import type {ActivityProps} from "@/lib/public-activities";
import {flightTrial,fmFlightLabs,type FMFlightModel} from "@/lib/public-fm-circular-motion-and-subsequent-flight-tools";
import {FMStory} from "./fm-story";
import {useState} from "react";
import {motionValue as f} from "@/lib/public-m1-motion";
import {VectorMark} from "./fm-wheel";
import {jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function FMFlightLab({model,values,change}:ActivityProps<FMFlightModel>){
  const d=flightTrial(model,values),[parts,setParts]=useState(false);
  const {map,at}=d,[cx,cy]=map([0,0]),[a,b]=map([d.x0,d.y0]);
  const title={rim:"From an inside rim",string:"Free while the string is slack",dome:"Descent from a dome",cap:"From a finite cap",cut:"Horizontal release"}[d.kind];
  return <FMStory key={model} title={title} notes={d} activity={fmFlightLabs[model]} values={values} change={change}
    label={frame=>"Flight time = "+f(at(frame).t)+" s"}
    steps={[["Release",0],["Half time",8],["End",16]]}
    extra={<button type="button" aria-pressed={parts} onClick={()=>setParts(!parts)}>{parts?"Show velocity":"Show components"}</button>}
    draw={frame=>{
      const p=at(frame),[x,y]=map([p.x,p.y]),scale=27/Math.hypot(p.vx,p.vy);
      return <>
        <text x="220" y="48">{d.loose?(frame===0?"String loses tension":frame===16?"Length reached again":"Slack string"):"Dashed arc · solid flight"}</text>
        <polyline points={d.trace.map(map).join(" ")} stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray="5 4"/>
        {d.loose?<path d={"M"+cx+" "+cy+"L"+x+" "+y} className={s.guide}/>:
          <path d={"M30 "+map([0,d.base])[1]+"H410"} className={s.axis}/>}
        <path d={"M"+cx+" "+cy+"L"+a+" "+b} className={s.guide}/>
        <circle cx={cx} cy={cy} r="4" fill="currentColor"/>
        <polyline points={d.path.map(map).join(" ")} stroke={jade} strokeWidth="3" fill="none"/>
        <circle cx={a} cy={b} r="4" fill={jade}/>
        <g data-components={parts?"yes":"no"}>
          {parts?<><VectorMark x={x} y={y} dx={scale*p.vx} dy={0} colour={copper}/>
            <VectorMark x={x} y={y} dx={0} dy={-scale*p.vy} colour={copper}/></>:
            <VectorMark x={x} y={y} dx={scale*p.vx} dy={-scale*p.vy} colour={copper}/>}
          <circle cx={x} cy={y} r="6" fill={paper} stroke="currentColor" strokeWidth="3"/>
        </g>
        <text x="220" y="286">Position ({f(p.x)}, {f(p.y)}) m</text>
        <text x="220" y="313">Velocity ({f(p.vx)}, {f(p.vy)}) m/s</text>
      </>;
    }}/>;
}
