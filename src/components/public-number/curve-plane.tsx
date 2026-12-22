import {useId,type ReactNode} from "react";
import s from "./curve-plane.module.css";

export function ticks(lo:number,hi:number,divisions=6){
  const raw=(hi-lo)/divisions,power=10**Math.floor(Math.log10(raw));
  const step=power*([1,2,2.5,5,10].find(n=>n*power>=raw)??10);
  const first=Math.floor(lo/step),last=Math.ceil(hi/step);
  return Array.from({length:last-first+1},(_,i)=>Number(((first+i)*step).toPrecision(10)));
}
type Axis={x:(n:number)=>number;y:(n:number)=>number;lo:number;hi:number};
type Props={xs:number[];ys:number[];label:string;children:(axis:Axis)=>ReactNode;horizontal?:string;vertical?:string};
export function CurvePlane({xs,ys,label,children,horizontal="x",vertical="y"}:Props){
  const id="curve"+useId().replace(/[^a-z0-9]/gi,"");
  const lo=xs[0],hi=xs.at(-1)!,bottom=ys[0],top=ys.at(-1)!;
  const x=(v:number)=>60+344*(v-lo)/(hi-lo),y=(v:number)=>296-270*(v-bottom)/(top-bottom);
  return <svg viewBox="0 0 438 338" role="img" aria-label={label}>
    <defs><clipPath id={id}><rect x="57" y="23" width="350" height="276"/></clipPath></defs>
    {xs.map(t=><g key={t}>
      <line x1={x(t)} x2={x(t)} y1="26" y2="296" className={t?s.grid:s.axis}/>
      <text x={x(t)} y="320" textAnchor="middle">{t}</text>
    </g>)}
    {ys.map(t=><g key={t}>
      <line x1="60" x2="404" y1={y(t)} y2={y(t)} className={t?s.grid:s.axis}/>
      <text x="51" y={y(t)+6} textAnchor="end">{t}</text>
    </g>)}
    <text x="427" y={y(Math.max(bottom,Math.min(top,0)))+6} textAnchor="middle">{horizontal}</text>
    <text x={x(Math.max(lo,Math.min(hi,0)))} y="17" textAnchor="middle">{vertical}</text>
    <g clipPath={"url(#"+id+")"}>{children({x,y,lo,hi})}</g>
  </svg>;
}
export function tracePath(lo:number,hi:number,x:Axis["x"],y:Axis["y"],at:(x:number)=>number){
  return Array.from({length:201},(_,i)=>{
    const t=lo+(hi-lo)*i/200;
    return (i?"L":"M")+x(t).toFixed(2)+" "+y(at(t)).toFixed(2);
  }).join("");
}
