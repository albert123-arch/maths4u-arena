import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {lensRead9,type Lens9Model} from "@/lib/public-s9-approximate-solutions-tools";
import s from "./curve-plane.module.css";

export default function Lens9Lab({values:v,change}:ActivityProps<Lens9Model>){
  const id=useId(),{cx,cy,u,w,step,label,report,fmt}=lensRead9(v);
  const X=(x:number)=>250+36*(x-cx)/step,Y=(y:number)=>200-36*(y-cy)/step;
  const line=(m:number,b:number)=>[-5,5].map(i=>[X(cx+step*i),Y(m*(cx+step*i)+b)]).join(" ");
  return <div className={s.lab}>
    <p>{label}</p><p>One square = {step} on both axes</p>
    <svg role="img" aria-label={label+" around ("+fmt(cx)+", "+fmt(cy)+") with grid step "+step} viewBox="0 0 470 438">
      <defs><clipPath id={id}><rect x="70" y="20" width="360" height="360"/></clipPath></defs>
      {Array.from({length:11},(_,j)=>j-5).map(i=><g key={i}>
        <path d={"M"+(250+36*i)+" 20V380M70 "+(200-36*i)+"H430"} className={s.grid}/>
        {i%2===0&&<><text x={250+36*i} y="407" textAnchor="middle">{fmt(cx+i*step)}</text>
          <text x="65" y={206-36*i} textAnchor="end">{fmt(cy+i*step)}</text></>}
      </g>)}
      <text x="430" y="410">x</text><text x="46" y="25">y</text>
      <g clipPath={"url(#"+id+")"}>
        <polyline className={s.line} points={line(v[0],v[1])}/><polyline className={s.other} points={line(v[2],v[3])}/>
        <path className={s.guide} d={"M70 "+Y(w)+"H"+X(u)+"V380"}/>
        <circle className={s.point} cx={X(u)} cy={Y(w)} r="6"/>
      </g>
    </svg>
    {["Units","Tenths","Hundredths"].map((name,i)=><button type="button" key={i} aria-pressed={v[4]===i} onClick={()=>change(4,i)}>{name}</button>)}
    <button type="button" aria-pressed={!!v[7]} onClick={()=>change(7,1-v[7])}>Test marker</button>
    {!!v[7]&&<p>{report}</p>}
  </div>;
}
