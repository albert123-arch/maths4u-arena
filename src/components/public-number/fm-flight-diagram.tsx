import type {ReactNode} from "react";
import {flightScale,type Flight} from "@/lib/public-fm-projectile";
import {VectorMark} from "./fm-wheel";
import {jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export function FlightDiagram({d,frame,parts=false,arrows=true,children}:{
  d:Flight;frame:number;parts?:boolean;arrows?:boolean;children?:ReactNode;
}){
  const {X,Y,curve}=flightScale(d);
  const p=d.at(frame),x=X(p.x),y=Y(p.y),scale=38/d.end.speed;
  const dx=p.vx*scale,dy=-p.vy*scale;
  return <g data-flight={parts?"components":"velocity"}>
    <path d={"M"+X(0)+" 72V216M30 216H411"} className={s.axis}/>
    <polyline points={curve(d.duration)} fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="5 4"/>
    <polyline points={curve(p.t)} fill="none" stroke={jade} strokeWidth="3.5"/>
    {[0,4,8,12,16].map(n=>{
      const a=d.at(n);
      return <circle key={n} cx={X(a.x)} cy={Y(a.y)} r="3.5" fill="currentColor"/>;
    })}
    {children}
    {arrows&&(parts?<><VectorMark x={x} y={y} dx={dx} dy={0} colour={copper}/>
      <VectorMark x={x+dx} y={y} dx={0} dy={dy} colour={copper}/></>:
      <VectorMark x={x} y={y} dx={dx} dy={dy} colour={copper}/>)}
    <circle cx={x} cy={y} r="5.5" fill={paper} stroke="currentColor" strokeWidth="3"/>
  </g>;
}
