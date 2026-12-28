import {useId,type ReactNode} from "react";
import {X,Y} from "./am-vector-plane";
import s from "./curve-plane.module.css";

const steps=Array.from({length:11},(_,n)=>n-5);
export function ArgandPlane({children}:{children:ReactNode}){
  const id=useId();
  return <>
    <defs><clipPath id={id}><rect x="100" y="58" width="240" height="240"/></clipPath></defs>
    {steps.map(t=><path className={t?s.grid:s.axis} key={t} d={"M"+X(t)+" 58V298M100 "+Y(t)+"H340"}/>)}
    {[-5,-3,-1,0,1,3,5].map(t=><g key={t}>
      <text x={X(t)} y="320">{t}</text>
      <text x="84" y={Y(t)+6} textAnchor="end">{t}</text>
    </g>)}
    <text x="364" y="184">Re</text><text x="220" y="46">Im</text>
    <g clipPath={"url(#"+id+")"}>{children}</g>
  </>;
}
