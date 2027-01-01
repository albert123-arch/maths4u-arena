import type {ReactNode} from "react";
import {jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export function VectorMark({x=0,y=0,dx,dy,colour=jade}:{x?:number;y?:number;dx:number;dy:number;colour?:string}){
  const len=Math.hypot(dx,dy);
  if(len<1e-7)return null;
  const tip=Math.min(len*.5,10);
  return <g transform={"translate("+x+" "+y+") rotate("+Math.atan2(dy,dx)*180/Math.PI+")"}>
    <path stroke={colour} strokeWidth="3.5" d={"M0 0H"+(len-tip/2)}/>
    <path fill={colour} d={"M"+len+" 0l-"+tip+" "+tip*.55+"v-"+tip*1.1+"Z"}/>
  </g>;
}

type Props={angle:number;radius:number;tangent?:number;inward?:number;children?:ReactNode};
export function Wheel({angle,radius,tangent=0,inward=0,children}:Props){
  return <g transform="translate(220 166)" data-bearing={angle}>
    <circle r={radius} className={s.axis}/>
    <circle r="3" fill="currentColor"/>
    <g transform={"rotate("+(-angle*180/Math.PI)+")"}>
      <path d={"M0 0H"+radius} className={s.guide}/>
      {children}
      <VectorMark x={radius} dx={0} dy={-tangent}/>
      <VectorMark x={radius} dx={-inward} dy={0} colour={copper}/>
      <circle cx={radius} r="6" fill={paper} stroke="currentColor" strokeWidth="3"/>
    </g>
  </g>;
}
