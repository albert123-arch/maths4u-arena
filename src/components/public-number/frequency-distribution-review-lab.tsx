import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {deadline,waits,type DistributionsReviewModel} from "@/lib/public-frequency-distribution-review-tools";
import {tidy} from "@/lib/public-histograms-tools";
import s from "./curve-plane.module.css";

function wedge(angle:number,r:number){
  const a=angle*Math.PI/180;
  if(angle===360)return "M210 "+(139-r)+"a"+r+" "+r+" 0 1 1 0 "+(2*r)+"a"+r+" "+r+" 0 1 1 0 "+(-2*r)+"Z";
  return "M210 139v"+(-r)+" A"+r+" "+r+" 0 "+(angle>180?1:0)+" 1 "+(210+r*Math.sin(a))+" "+(139-r*Math.cos(a))+"Z";
}
export default function DistributionsReviewLab({model,values:v,change}:ActivityProps<DistributionsReviewModel>){
  const [id,j,h]=v,{rows,edges,name,total}=waits(id),sector=model==="fdSector",band=model==="fdCut"?deadline(v):null;
  const selected=band?null:rows[j-1],on=!!v.at(-1),letters="ABCD";
  const x=(t:number)=>54+12*t,y=(f:number)=>337-118*f/total;
  const start=band?.a??selected!.a,end=band?.b??selected!.b;
  const lo=band?.lo??selected!.start,hi=band?.hi??selected!.end;
  function tap(e:PointerEvent<SVGSVGElement>){
    const m=e.currentTarget.getScreenCTM();
    if(!band||!m||!e.isPrimary)return;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());
    const t=Math.min(30,Math.max(0,Math.round((p.x-54)/3)/4));
    change(Math.abs(t-j)<=Math.abs(t-h)?1:2,t);
  }
  return <div className={s.lab}>
    <p>{name} · {total} people</p>
    {sector&&selected?<svg viewBox="0 0 430 280" role="img" aria-label={"Trial "+h+" degrees for "+selected.f+" of "+total}>
      <circle cx="210" cy="139" r="105" className={s.axis}/>
      <path d={wedge(h,105)} fill="var(--jade)" opacity=".4"/>
      <path d={wedge(h,105)} className={s.line}/>
      {on&&<path d={wedge(selected.angle,119)} className={s.other}/>}
      <text x="8" y="41">{h}°</text>
    </svg>:<svg viewBox="0 0 440 403" role="img" aria-label={"Histogram and cumulative polygon from "+start+" to "+end+" minutes"} onPointerDown={tap}>
      <text x="54" y="21">Frequency density</text>
      <text x="54" y="202">Cumulative frequency</text>
      {[0,2,4,6].map(d=><g key={d}>
        <text x="47" y={159-20*d} textAnchor="end">{d}</text>
        <path className={s.grid} d={"M54 "+(154-20*d)+"H414"}/>
      </g>)}
      {[0,total/2,total].map(f=><g key={f}>
        <text x="47" y={y(f)+5} textAnchor="end">{f}</text>
        <path className={s.grid} d={"M54 "+y(f)+"H414"}/>
      </g>)}
      {rows.map((r,i)=><g key={i}>
        <rect x={x(r.a)} y={154-20*r.d} width={12*r.width} height={20*r.d} stroke="currentColor" fill="var(--jade)" fillOpacity=".2"/>
        <text x={x(r.mid)} y="150" textAnchor="middle">{letters[i]}</text>
        <line className={s.line} x1={x(r.a)} y1={y(r.start)} x2={x(r.b)} y2={y(r.end)}/>
        <circle className={s.partner} cx={x(r.b)} cy={y(r.end)} r="5"/>
        <rect x={x(Math.max(start,r.a))} y={154-20*r.d} width={12*Math.max(0,Math.min(end,r.b)-Math.max(start,r.a))} height={20*r.d} fill="var(--copper)" opacity=".4"/>
      </g>)}
      <path className={s.axis} d="M54 34V154H414M54 219V337H414"/>
      {edges.map(t=><g key={t}><text x={x(t)} y="175" textAnchor="middle">{t}</text><text x={x(t)} y="361" textAnchor="middle">{t}</text></g>)}
      <path className={s.guide} d={"M54 "+y(lo)+"H"+x(start)+"V337"}/>
      <path className={s.other} d={"M54 "+y(hi)+"H"+x(end)+"V337"}/>
      <text x="230" y="392" textAnchor="middle">Waiting time (min)</text>
    </svg>}
    {band?<p>From {start} to below {end} min{on?" · "+tidy(lo)+" to "+tidy(hi)+" people":""}</p>:
      rows.map((r,i)=><button type="button" key={i} aria-pressed={r===selected} onClick={()=>change(1,i+1)}>{letters[i]}</button>)}
    <button type="button" aria-pressed={on} onClick={()=>change(v.length-1,on?0:1)}>{sector?"Overlay target":band?"Show readings":"Show counts"}</button>
    <table>
      <caption>{sector?"Waits and sector angles":"Waits and cumulative counts"}</caption>
      <thead><tr><th scope="col">Min</th><th scope="col">Count</th><th scope="col">{sector?"Angle":"Total"}</th></tr></thead>
      <tbody>{rows.map((r,i)=><tr key={i}>
        <th scope="row">{letters[i]} [{r.a}, {r.b})</th><td>{on||sector?r.f:"?"}</td>
        <td>{on?sector?r.angle+"°":r.end:"?"}</td>
      </tr>)}</tbody>
    </table>
  </div>;
}
