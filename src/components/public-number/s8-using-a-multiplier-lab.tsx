import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {actionWords,applyPercent,compareOffers,traceChanges,tankReadings,type Multiplier8Model} from "@/lib/public-s8-using-a-multiplier-tools";

export default function Multiplier8Lab({model,values:v,change}:ActivityProps<Multiplier8Model>){
  const [a,p,b,q,mode,k]=v;
  if(model==="s8Multiplier"){
    const ops=actionWords.map((_,i)=>applyPercent([a,p,i]));
    const start=Math.min(ops[2].factor,0),unit=362/(ops[1].factor-start),zero=36-unit*start;
    return <div className={s.lab}>
      <svg viewBox="0 0 440 240" role="img" aria-label={"Original "+a+". "+ops.map(({amount},i)=>actionWords[i]+" gives "+amount).join(". ")}>
        <path d={"M"+zero+" 28V224"} className={s.axis}/>
        <path d={"M"+(zero+unit)+" 28V224"} className={s.guide}/>
        <text x={zero} y="21" textAnchor="middle">0</text>
        <text x={zero+unit} y="21" textAnchor="end">100%</text>
        {ops.map(({factor,amount},i)=><g key={i} transform={"translate(0 "+(36+65*i)+")"}>
          <rect width="418" x="10" height="58" rx="8" fill="var(--jade)" fillOpacity={i===b ? .14 : 0}/>
          <rect x={zero+Math.min(factor,0)*unit} y="29" width={Math.abs(factor)*unit} height="21" fill={i===b?"var(--jade)":"var(--copper)"}/>
          <text x="18" y="20">{actionWords[i]} · × {factor} → {amount}</text>
        </g>)}
      </svg>
      {actionWords.map((word,i)=><button key={word} type="button" aria-pressed={i===b} onClick={()=>change(2,i)}>{word}</button>)}
    </div>;
  }
  if(model==="s8ShopChoice"){
    const {A,B,best}=compareOffers(v),scale=370/Math.max(a,A,b,B);
    return <div className={s.lab}>
      <svg viewBox="0 0 440 198" role="img" aria-label={"A from "+a+" to "+A+". B from "+b+" to "+B+". Dashed outlines mark initial values."}>
        {[[a,A],[b,B]].map(([initial,final],i)=><g key={i} transform={"translate(18 "+(10+88*i)+")"}>
          <text x="6" y="19">{i?"B":"A"} · {initial} → {final}{best===(i?"B":"A")?" ✓":""}</text>
          <rect x="6" y="35" width={final*scale} height="29" fill={i?"var(--copper)":"var(--jade)"}/>
          <rect x="6" y="29" width={initial*scale} height="41" className={s.guide}/>
        </g>)}
      </svg>
      <p>Dashed outline · initial amount</p>
      <button type="button" aria-pressed={!mode} onClick={()=>change(4,0)}>Lower price</button>
      <button type="button" aria-pressed={!!mode} onClick={()=>change(4,1)}>More for the same price</button>
    </div>;
  }
  if(model==="s8FourChanges"){
    const list=v.slice(0,5),x=(i:number)=>44+88*i,y=(n:number)=>198-154*n/Math.max(...list);
    const {previous,now}=traceChanges(v);
    return <div className={s.lab}>
      <svg viewBox="0 0 440 235" role="img" aria-label={"Readings "+list.join(", ")+". Highlight from "+previous+" to "+now}>
        <path className={s.axis} d="M20 18V198H417"/>
        <polyline points={list.map((n,i)=>x(i)+","+y(n)).join(" ")} className={s.line}/>
        <line x1={x(k-1)} x2={x(k)} y1={y(previous)} y2={y(now)} className={s.span}/>
        {list.map((n,i)=><g key={i}>
          <circle cx={x(i)} cy={y(n)} r="6" className={i===k||i===k-1?s.point:s.partner}/>
          <text x={x(i)} y={y(n)-13} textAnchor="middle">{n}</text>
          <text x={x(i)} y="224" textAnchor="middle">{i||"Start"}</text>
        </g>)}
      </svg>
      <button type="button" onClick={()=>change(5,k%4+1)}>Next interval</button>
    </div>;
  }
  const {before,after}=tankReadings(v);
  return <div className={s.lab}>
    <svg viewBox="0 0 440 246" role="img" aria-label={"Capacity "+a+" litres. Earlier "+p+"%, later "+b+"%."}>
      {[p,b].map((level,i)=><g transform={"translate("+(44+224*i)+" 0)"} key={i}>
        <text x="64" y="22" textAnchor="middle">{i?"Later":"Earlier"}</text>
        <rect y={198-1.6*level} width="128" height={1.6*level} fill="var(--jade)" fillOpacity=".57"/>
        <rect width="128" height="160" y="38" className={s.axis}/>
        {Array.from({length:9},(_,j)=><path key={j} d={"M0 "+(54+16*j)+"h"+(j===4?25:12)} className={s.axis}/>)}
        <text x="64" y="226" textAnchor="middle">{q?(i?after:before)+" L":level+"%"}</text>
      </g>)}
      <path d={"M172 "+(198-1.6*p)+"H220V"+(198-1.6*b)+"H268"} className={s.other}/>
    </svg>
    <button type="button" onClick={()=>change(3,1-q)}>{q?"Show percentages":"Show litres"}</button>
  </div>;
}
