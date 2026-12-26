import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {comparisons,inequalityData,type AmInequalityModel} from "@/lib/public-am-inequalities-tools";
import s from "./curve-plane.module.css";

export default function AmInequalitiesLab({model,values,change}:ActivityProps<AmInequalityModel>){
  const id=useId();
  const t=inequalityData(model,values);
  const discrete=model==="amIntegers";
  const {f,span,parts,include,roots,integers}=t;
  const extent=Math.max(roots.length<2?Math.abs(t.a)*2.25:1,Math.abs(f(t.h))*1.25);
  const X=(x:number)=>225+196*x/span,Y=(y:number)=>106-81*y/extent;
  const l=f(-span),r=f(span);
  const curve="M29 "+Y(l)+" Q225 "+Y(2*f(0)-(l+r)/2)+" 421 "+Y(r);
  const radius=!discrete&&roots.length===2?Math.min(4.7,(X(roots[1])-X(roots[0]))/2-2):4.7;
  const spot=(x:number,y:number,on:boolean)=><circle cx={X(x)} cy={y} r={radius} stroke="var(--copper)"
    strokeWidth="2.5" fill={on?"var(--copper)":"var(--page)"}/>;
  return <div className={s.lab}>
    <p><strong>{t.expression} {t.relation} 0</strong></p>
    <svg viewBox="0 0 450 285" role="img" aria-label={t.expression+" "+t.relation+" 0. "+t.report}>
      <defs><clipPath id={id}><rect x="29" y="20" width="392" height="172"/></clipPath></defs>
      <path className={s.axis} d="M25 106H426l-6 -5m6 5l-6 5"/>
      <text x="431" y="112">x</text><text x="6" y="48">+</text><text x="6" y="174">−</text>
      <g clipPath={"url(#"+id+")"}>
        <path className={s.line} d={curve}/>
        {!discrete&&<path className={s.other} d={"M"+X(values[5])+" 20V192"}/>}
      </g>
      {roots.map(x=><g key={x}>
        <path className={s.guide} opacity=".45" d={"M"+X(x)+" 107V225"}/>
        <circle cx={X(x)} cy="106" r="4.5" className={s.partner}/>
      </g>)}
      {!discrete&&Math.abs(f(values[5]))<=extent&&<circle cx={X(values[5])} cy={Y(f(values[5]))} className={s.point} r="5"/>}
      <path className={s.axis} opacity=".6" d="M29 231H421"/>
      {parts.map(({l,r,sign,allowed},i)=><g key={i}>
        <text x={X((l+r)/2)} y="211" textAnchor="middle">{sign}</text>
        {!discrete&&allowed&&<g stroke="var(--copper)" strokeWidth="4" fill="none">
          <path d={"M"+X(l)+" 231H"+X(r)}/>
          {l===-span&&<path d="M37 224L28 231L37 238"/>}
          {r===span&&<path d="M413 224L422 231L413 238"/>}
        </g>}
      </g>)}
      {discrete?integers.map(x=><g key={x} data-integer={x} data-allowed={t.accepts(x)}>
        {t.accepts(x)?spot(x,231,true):<path className={s.axis} d={"M"+X(x)+" 225v12"}/>}
        <text x={X(x)} y="259" textAnchor="middle">{x}</text>
      </g>):<>
        {roots.map(x=><g key={x} data-boundary={x} data-inclusive={include}>{spot(x,231,include)}</g>)}
        <text x="225" y="265" textAnchor="middle">{t.labels.length?"Boundary x = "+t.labels.join(" and "):"No real zeros"}</text>
      </>}
    </svg>
    <div>{comparisons.map((symbol,i)=><button type="button" key={symbol} aria-label={"Choose "+symbol}
      aria-pressed={i===values[4]} onClick={()=>change(4,i)}>{symbol}</button>)}
      <button type="button" onClick={()=>change(3,1-values[3])}>Turn over</button>
    </div>
    {model==="amShade"&&<div>{[-1,0,4].map(q=><button type="button" key={q} onClick={()=>change(1,q)}>Target {q}</button>)}</div>}
    {discrete?<p>Integer inputs from {integers[0]} to {integers.at(-1)} · filled dots satisfy the inequality</p>:
      <table><caption>Test an input · filled endpoints are included</caption>
        <thead><tr><th scope="col">x</th><th scope="col">f(x)</th><th scope="col">Included?</th></tr></thead>
        <tbody><tr><td>{values[5]}</td><td>{f(values[5])}</td><td>{t.accepts(values[5])?"Yes":"No"}</td></tr></tbody>
      </table>}
  </div>;
}
