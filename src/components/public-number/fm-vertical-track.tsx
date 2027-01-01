import type {ArcPoint} from "@/lib/public-fm-vertical-arc";
import {VectorMark} from "./fm-wheel";
import {jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export function VerticalTrack({p,from,weight=false,showLine=false}:{
  p:ArcPoint;from:number;weight?:boolean;showLine?:boolean;
}){
  const cx=220,cy=161,R=69;
  const x=cx+R*p.si,y=cy+R*p.co;
  const path=Array.from({length:49},(_,i)=>{
    const a=from+(p.angle-from)*i/48;
    return [cx+R*Math.sin(a),cy+R*Math.cos(a)].join(",");
  });
  const force=Math.abs(p.Q)<1e-7?0:p.Q<0?-25:48;
  return <g data-radial={force===0?"zero":force<0?"outward":"inward"}>
    <circle cx={cx} cy={cy} r={R} className={s.axis}/>
    <polyline points={path.join(" ")} stroke={jade} strokeWidth="4" fill="none"/>
    <path d={"M"+cx+" "+(cy+R)+"V"+cy+"L"+x+" "+y} className={s.guide}/>
    {showLine&&<path d={"M"+cx+" "+cy+"L"+x+" "+y} stroke="currentColor" strokeWidth="2"/>}
    <circle cx={cx} cy={cy} r="4" fill="currentColor"/>
    {p.v>1e-6&&<VectorMark x={x} y={y} dx={42*p.vx/p.v} dy={-42*p.vy/p.v}/>}
    {weight?<VectorMark x={x} y={y} dx={0} dy={30} colour="currentColor"/>:
      <VectorMark x={x} y={y} dx={-force*p.si} dy={-force*p.co} colour={copper}/>}
    <circle cx={x} cy={y} r="6" fill={paper} stroke="currentColor" strokeWidth="3"/>
  </g>;
}
