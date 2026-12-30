import {useId} from "react";
import type {TangentPlot,Point} from "@/lib/public-fp2-tangents";
import {Grid,X,Y} from "./am-vector-plane";
import s from "./curve-plane.module.css";

const path=(points:Point[])=>points.map(([x,y])=>X(x).toFixed(2)+","+Y(y).toFixed(2)).join(" ");
export function TangentGraph({p}:{p:TangentPlot}){
  const id="tangent"+useId().replace(/[^a-zA-Z0-9]/g,"");
  const [x,y]=p.point;
  return <>
    <Grid/>
    <defs><clipPath id={id}><rect x="100" y="58" width="240" height="240"/></clipPath></defs>
    <g clipPath={"url(#"+id+")"}>
      {p.paths.map((points,i)=><polyline key={i} data-locus={i} points={path(points)} className={s.line}/>)}
      {p.local&&<polyline data-local-parabola points={path(p.local)} className={s.guide}/>}
      {p.normal&&<polyline data-normal points={path(p.normal)} className={s.guide}/>}
      <polyline data-tangent points={path(p.tangent)} className={s.other}/>
    </g>
    <circle data-contact cx={X(x)} cy={Y(y)} r="6" className={s.partner}/>
  </>;
}
