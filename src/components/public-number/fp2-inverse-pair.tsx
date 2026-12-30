import {useId} from "react";
import type {InversePair} from "@/lib/public-fp2-hyperbolic";
import {curvePieces,sketch,type Point} from "@/lib/public-fp1-rational";
import {Grid,X,Y,copper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

// Use the same sampled points in both directions on a square grid.
// Reflecting the parameterisation keeps both branches separate at a pole.
export function InversePlot({p}:{p:InversePair}){
  const id="mirror"+useId().replace(/[^a-zA-Z0-9]/g,"");
  const {fn,input:a,output:b,bounds}=p;
  const parts=curvePieces(sketch(fn,{xStep:5/6,yStep:5/6,knots:[a]}),fn);
  const coords=([x,y]:Point)=>X(x).toFixed(2)+","+Y(y).toFixed(2);
  return <>
    <Grid/>
    <defs><clipPath id={id}><rect x="100" y="58" width="240" height="240"/></clipPath></defs>
    <g clipPath={"url(#"+id+")"}>
      <path d="M100 298L340 58" className={s.guide}/>
      {bounds.map(x=><path key={x} data-boundary={x} d={"M"+X(x)+" 58V298"} className={s.guide}/>)}
      {parts.map((part,h)=><g key={h}>
        <polyline data-forward points={part.map(coords).join(" ")} className={s.other}/>
        <polyline data-inverse points={part.map(([x,y])=>coords([y,x])).join(" ")} className={s.line}/>
      </g>)}
    </g>
    {b!==null&&<>
      <path d={"M"+coords([a,b])+"L"+coords([b,a])} className={s.guide}/>
      <rect data-original-point x={X(a)-8} y={Y(b)-8} width="16" height="16" stroke={copper} fill="none" strokeWidth="2"/>
      <circle data-reflected-point cx={X(b)} cy={Y(a)} r="5" className={s.partner}/>
    </>}
  </>;
}
