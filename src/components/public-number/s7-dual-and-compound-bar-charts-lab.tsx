import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {readBars,type PairedChartsModel} from "@/lib/public-s7-dual-and-compound-bar-charts-tools";
import s from "./curve-plane.module.css";

export default function PairedChartsLab({values:v,change}:ActivityProps<PairedChartsModel>){
  const {source,compound,pairs,tick}=readBars(v),id=useId(),u=35/tick;
  const [first,second]=source.keys,kind=compound?"Compound":"Dual";
  return <div className={s.lab}>
    <p>{kind} · {source.unit}</p>
    <p>Solid · {first} · Striped · {second}</p>
    <svg viewBox="0 0 360 278" role="img" aria-label={kind+" bar chart. "+source.unit+". "+first+" then "+second+". "+pairs.map((p,i)=>"ABC"[i]+" "+p.join(" and ")).join(". ")}>
      <defs><pattern id={id} patternUnits="userSpaceOnUse" width="8" height="8">
        <rect width="8" height="8" fill="var(--copper)"/>
        <path d="M0 0L8 8" stroke="var(--page)" strokeWidth="2.5"/>
      </pattern></defs>
      {Array.from({length:7},(_,i)=><g key={i}>
        <text x="40" y={240-35*i} textAnchor="end">{i*tick}</text>
        <circle cx="48" cy={235-35*i} r="2" fill="currentColor"/>
        <path d={"M48 "+(235-35*i)+"h302"} className={i?s.grid:s.axis}/>
      </g>)}
      {pairs.map(([a,b],i)=>{
        const x=98+100*i;
        return <g key={i}>
          <rect x={x-(compound?28:34)} y={235-a*u} width={compound?56:32} height={a*u} fill="var(--jade)"/>
          <rect x={x+(compound?-28:2)} y={235-(compound?a+b:b)*u} width={compound?56:32} height={b*u} fill={"url(#"+id+")"}/>
          <text x={x} y="259" textAnchor="middle">{"ABC"[i]}</text>
          {v[2]===i+1&&<line x1={x-18} x2={x+18} y1="266" y2="266" className={s.axis}/>}
        </g>;
      })}
    </svg>
    {source.compare?<p>Temperature readings stay side by side.</p>:
      <button type="button" onClick={()=>change(1,compound?0:1)}>{compound?"Show pairs":"Stack parts"}</button>}
    <button type="button" onClick={()=>change(2,1+v[2]%3)}>Next group</button>
    <button type="button" onClick={()=>change(4,1-v[4])}>{v[4]?"Hide table":"Show table"}</button>
    {v[4]===1&&<table><caption>{source.unit}</caption>
      <thead><tr><th scope="col">Set</th><th scope="col">{first}</th><th scope="col">{second}</th><th scope="col">{source.compare?"Gap":"Total"}</th></tr></thead>
      <tbody>{pairs.map(([a,b],i)=><tr key={i}><th scope="row">{"ABC"[i]}</th><td>{a}</td><td>{b}</td><td>{source.compare?Math.abs(a-b):a+b}</td></tr>)}</tbody>
    </table>}
  </div>;
}
