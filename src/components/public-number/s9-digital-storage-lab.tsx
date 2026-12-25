import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {byteScale9,byteUnits9,fileBudget9,transfer9,type DigitalStorage9Model} from "@/lib/public-s9-digital-storage-tools";
import {power} from "@/lib/public-standard-tools";
import s from "./curve-plane.module.css";

export default function DigitalStorage9Lab({model,values:v,change}:ActivityProps<DigitalStorage9Model>){
  const [a,b,c,d,show]=v,id=useId();
  if(model==="s9ByteScale"){
    const r=byteScale9(v);
    return <div className={s.lab}>
      <p>{r.original} {byteUnits9[c-1]} in {byteUnits9[d-1]}</p>
      <svg viewBox="0 0 440 180" role="img" aria-label={"Decimal file scale. Convert "+byteUnits9[c-1]+" to "+byteUnits9[d-1]+" in steps of a thousand."}>
        <path d="M42 84H398" className={s.axis}/>
        <path d={"M"+(42+89*(c-1))+" 84H"+(42+89*(d-1))} className={s.span}/>
        {byteUnits9.map((u,i)=><g key={u} textAnchor="middle" transform={"translate("+(42+89*i)+" 84)"}>
          <text y="-21">{u}</text><circle r="6" fill="currentColor"/><text y="34">{power(3*i)} B</text>
          {c===i+1&&<text y="-61">From</text>}{d===i+1&&<text y="76">To</text>}
        </g>)}
      </svg>
      {byteUnits9.map((u,i)=><button key={u} type="button" aria-pressed={d===i+1} onClick={()=>change(3,i+1)}>To {u}</button>)}
      <button type="button" aria-pressed={!!show} onClick={()=>change(4,1-show)}>Show value</button>
      {!!show&&<p>{a} × {power(r.exponent)} {byteUnits9[d-1]} = {r.value} {byteUnits9[d-1]}</p>}
    </div>;
  }
  if(model==="s9FileBudget"){
    const r=fileBudget9(v),size=360/a;
    return <div className={s.lab}>
      <p>{d} files of {c} MB · {a} MB device</p>
      <svg viewBox="0 0 408 183" role="img" aria-label={r.used+" MB reserved. "+r.free+" MB available. "+(r.spare<0?"Files exceed available space.":"Files fit.")}>
        <defs><pattern id={id} width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 0L8 8" stroke="currentColor" strokeWidth="2"/></pattern></defs>
        <text textAnchor="middle" x="204" y="32">{r.used} MB reserved · {r.free} MB free</text>
        <rect x="24" y="61" width={r.used*size} height="56" fill={"url(#"+id+")"}/>
        <rect x={24+r.used*size} y="61" width={Math.min(r.free,c*d)*size} height="56" fill="var(--jade)" fillOpacity=".6"/>
        {d<=24&&Array.from({length:Math.min(d,r.fit)},(_,i)=><path key={i} d={"M"+(24+(r.used+c*(i+1))*size)+" 61v56"} stroke="currentColor"/>)}
        <rect x="24" y="61" width="360" height="56" fill="none" stroke="currentColor" strokeWidth="2"/>
        <text x="204" y="157" textAnchor="middle">{r.spare<0?"Short by "+(-r.spare)+" MB":"Fits · "+r.spare+" MB unused"}</text>
      </svg>
      <button type="button" disabled={d===2000} onClick={()=>change(3,d+1)}>Try one more</button>
      <button type="button" disabled={d===0} onClick={()=>change(3,d-1)}>Remove one</button>
      <button type="button" aria-pressed={!!show} onClick={()=>change(4,1-show)}>Show limit</button>
      {!!show&&<p>Limit {r.fit} files · {r.remaining} MB unused at the limit</p>}
    </div>;
  }
  const r=transfer9(v);
  return <div className={s.lab}>
    <p>{a} MB file · {b} {c?"Mb":"MB"}/s · {d} seconds</p>
    <svg viewBox="0 0 410 165" role="img" aria-label={r.done+" MB transferred after "+d+" seconds at "+r.rate+" MB per second"}>
      <text x="205" y="26" textAnchor="middle">Effective rate {r.rate} MB/s</text>
      <rect x="25" y="56" height="48" width={360*r.done/a} fill="var(--jade)" fillOpacity=".6"/>
      <rect x="25" y="56" height="48" width="360" fill="none" stroke="currentColor" strokeWidth="2"/>
      <text x="205" y="143" textAnchor="middle">{r.done} of {a} MB</text>
    </svg>
    <button type="button" aria-pressed={!!c} onClick={()=>change(2,1-c)}>Rate in bits</button>
    <button type="button" disabled={d===600} onClick={()=>change(3,d+1)}>Step one second</button>
    <button type="button" aria-pressed={!!show} onClick={()=>change(4,1-show)}>Show time</button>
    {!!show&&<p>First complete at a whole second · {r.whole} s</p>}
  </div>;
}
