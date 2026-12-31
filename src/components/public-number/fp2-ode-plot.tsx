import {useId} from "react";
import type {OdePanel} from "@/lib/public-fp2-ode";
import {copper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

const tick=(x:number)=>Number(x.toFixed(2));
export function OdeGraph({p}:{p:OdePanel}){
  const id="ode"+useId().replace(/[^a-zA-Z0-9]/g,"");
  const {lo,hi,bottom,top,curve,alternative,point:[x,y],slope}=p;
  const dx=312/(hi-lo),dy=218/(top-bottom);
  const X=(u:number)=>84+dx*(u-lo),Y=(v:number)=>281-dy*(v-bottom);
  const points=(v:OdePanel["curve"])=>v.map(([u,w])=>tick(X(u))+","+tick(Y(w))).join(" ");
  const segment=(u:number,v:number,m:number,size:number)=>{
    const h=size/Math.hypot(dx,dy*m);
    return "M"+tick(X(u-h))+" "+tick(Y(v-m*h))+"L"+tick(X(u+h))+" "+tick(Y(v+m*h));
  };
  return <>
    <defs><clipPath id={id}><rect x="84" y="63" width="312" height="218"/></clipPath></defs>
    {Array.from({length:5},(_,k)=><g key={k}>
      <path d={"M"+(84+78*k)+" 63v218M84 "+(63+54.5*k)+"h312"} className={s.grid}/>
      <text x={84+78*k} y="309">{tick(lo+k*(hi-lo)/4)}</text>
      <text x="74" textAnchor="end" y={69+54.5*k}>{tick(top-k*(top-bottom)/4)}</text>
    </g>)}
    <text x="421" y="309">x</text><text x="84" y="48">y</text>
    {lo<=0&&hi>=0&&<path d={"M"+X(0)+" 63v218"} className={s.axis}/>}
    {bottom<=0&&top>=0&&<path d={"M84 "+Y(0)+"h312"} className={s.axis}/>}
    <g clipPath={"url(#"+id+")"}>
      {p.field.length>0&&<path data-direction-field d={p.field.map(([u,v,m])=>segment(u,v,m,9)).join("")} stroke="currentColor" strokeWidth="1.6" opacity=".47"/>}
      <polyline data-other-solution points={points(alternative)} className={s.guide}/>
      <polyline data-solution points={points(curve)} className={s.line}/>
      <path data-slope d={segment(x,y,slope,38)} stroke={copper} strokeWidth="3"/>
    </g>
    <circle data-solution-point cx={X(x)} cy={Y(y)} r="6" className={s.point}/>
  </>;
}
