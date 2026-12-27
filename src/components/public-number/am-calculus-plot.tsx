import {useId} from "react";
import s from "./curve-plane.module.css";

type Fn=(x:number)=>number;
type Line={value:Fn;style:"curve"|"tangent"|"chord"|"second"};
type Mark={x:number;y:number;guide?:boolean};
export function CalculusPlot({top,bottom,radius,limit,name,lines,points}:{
  top:number;bottom:number;radius:number;limit:number;name:string;lines:Line[];points:Mark[];
}){
  const id=useId(),mid=(top+bottom)/2;
  const x=(u:number)=>222+154*u/radius,y=(v:number)=>mid-(mid-top)*v/limit;
  const path=(fn:Fn)=>Array.from({length:161},(_,i)=>{
    const t=radius*(i-80)/80;
    return (i?"L":"M")+x(t).toFixed(2)+" "+y(fn(t)).toFixed(2);
  }).join("");
  return <g>
    <defs><clipPath id={id}><rect x="68" y={top} width="308" height={bottom-top}/></clipPath></defs>
    <path d={"M68 "+top+"H376V"+bottom+"H68Z"} className={s.grid}/>
    {Array.from({length:2*radius-1},(_,i)=>i-radius+1).map(n=>
      <path key={n} d={"M"+x(n)+" "+top+"V"+bottom} className={n?s.grid:s.axis}/>)}
    <path d={"M68 "+mid+"H376"} className={s.axis}/>
    <text x="59" y={top+6} textAnchor="end">{limit}</text>
    <text x="59" y={bottom+5} textAnchor="end">−{limit}</text>
    <text x="59" y={mid+5} textAnchor="end">0</text>
    <text x="68" textAnchor="start" y={bottom+20}>−{radius}</text><text x="376" textAnchor="end" y={bottom+20}>{radius}</text>
    <text x="398" y={mid+5}>x</text><text x="222" y={top-7}>{name}</text>
    <g clipPath={"url(#"+id+")"}>
      {lines.map(({value,style})=>
        <path key={style} data-plot={style} d={path(value)}
          className={style==="curve"?s.line:style==="chord"?s.other:style==="tangent"?s.guide:s.axis}/>)}
      {points.map(({x:u,y:v,guide},i)=><g key={i}>
        {guide&&<path d={"M"+x(u)+" "+mid+"V"+y(v)} className={s.guide}/>}
        <circle data-point={i} cx={x(u)} cy={y(v)} r={i===0?6:5} className={i?s.dot:s.point}/>
      </g>)}
    </g>
  </g>;
}
