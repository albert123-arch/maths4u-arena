import {useId,type ReactNode} from "react";
import type {Point} from "@/lib/public-simple-plane-transformations-tools";
import s from "./curve-plane.module.css";

type MapPoint=(p:Point)=>Point;

// Preserve right angles and lengths with a single scale for both axes.
export function CoordinateGrid({points,label,children}:{points:Point[];label:string;children:(map:MapPoint,unit:number)=>ReactNode}){
  const clip="grid"+useId().replace(/[^a-z0-9]/gi,"");
  const min=(i:number)=>Math.min(0,...points.map(p=>p[i])),max=(i:number)=>Math.max(0,...points.map(p=>p[i]));
  const range=Math.max(8,max(0)-min(0)+2,max(1)-min(1)+2);
  const step=range<=18?1:range<=36?2:range<=90?5:10,span=Math.ceil(range/(2*step))*2*step;
  const lower=(i:number)=>Math.round(((max(i)+min(i))-span)/(2*step))*step;
  const left=lower(0),bottom=lower(1),unit=340/span;
  const X=(x:number)=>52+(x-left)*unit,Y=(y:number)=>366-(y-bottom)*unit,map:MapPoint=([x,y])=>[X(x),Y(y)];
  const indexes=Array.from({length:span/step+1},(_,i)=>i*step);
  const labelEvery=step*Math.ceil(42/(step*unit));
  return <svg viewBox="0 0 420 404" role="img" aria-label={label}>
    <defs><clipPath id={clip}><rect x="44" y="18" width="356" height="356"/></clipPath></defs>
    {indexes.map(i=><g key={i}>
      <path d={`M${X(left+i)} 26V366`} className={left+i?s.grid:s.axis}/>
      <path d={`M52 ${Y(bottom+i)}H392`} className={bottom+i?s.grid:s.axis}/>
      {(left+i)%labelEvery===0&&<text x={X(left+i)} y="391" textAnchor="middle">{left+i}</text>}
      {(bottom+i)%labelEvery===0&&<text x="42" y={Y(bottom+i)+5} textAnchor="end">{bottom+i}</text>}
    </g>)}
    <text x="404" y={Y(0)+6}>x</text><text x={X(0)} y="16" textAnchor="middle">y</text>
    <g clipPath={"url(#"+clip+")"}>{children(map,unit)}</g>
  </svg>;
}
