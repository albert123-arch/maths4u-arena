import {forceValue} from "@/lib/public-m1-static-friction";
import {copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export function FrictionScale({limit,required}:{limit:number;required:number}){
  const scale=150/Math.max(1,Math.abs(required),limit),half=scale*limit;
  const x=220+required*scale;
  return <g data-friction-band={Math.abs(required)<=limit+1e-9?"inside":"outside"}>
    <path className={s.grid} d="M44 278H396"/>
    <path stroke={jade} strokeWidth="8" d={"M"+(220-half)+" 278h"+(2*half)}/>
    {[-1,1].map(sign=><g key={sign}>
      <path className={s.axis} d={"M"+(220+sign*half)+" 266v24"}/>
      {half>44&&<text x={220+sign*half} y="313">{forceValue(sign*limit)} N</text>}
    </g>)}
    <path className={s.axis} d="M220 270v16"/>
    <path fill={copper} d={"M"+x+" 276l-9 -15h18Z"}/>
    {half<=44&&<text x="220" y="313">Limit ±{forceValue(limit)} N</text>}
  </g>;
}
