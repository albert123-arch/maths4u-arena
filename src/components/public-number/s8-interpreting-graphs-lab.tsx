import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {series8,readings8,type InterpretGraphs8Model} from "@/lib/public-s8-interpreting-graphs-tools";

export default function InterpretGraphs8Lab({model,values:v,change}:ActivityProps<InterpretGraphs8Model>){
  const {first,second,step,tick,horizontal,vertical}=series8(model,v),{A,B}=readings8(model,v);
  const now=v[0],last=v.length-1,X=(t:number)=>62+t*56/step,Y=(h:number)=>267-h*36/tick;
  const path=(list:number[])=>list.map((h,i)=>X(i*step)+","+Y(h)).join(" ");
  const description=vertical+" at "+now+" "+horizontal.toLowerCase()+". A "+A+", B "+B;
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 442 353" aria-label={description}>
      <text x="223" y="25" textAnchor="middle">{vertical}</text>
      {first.map((_,i)=><g key={i}>
        <path d={"M62 "+Y(i*tick)+"H398M"+X(i*step)+" 51V267"} className={s.grid}/>
        <text x="52" y={Y(i*tick)+6} textAnchor="end">{i*tick}</text>
        <text x={X(i*step)} y="292" textAnchor="middle">{i*step}</text>
      </g>)}
      <path d="M62 41V267H414" className={s.axis}/>
      <polyline points={path(first)} className={s.line}/>
      <polyline points={path(second)} className={s.other}/>
      <path d={"M"+X(now)+" 40V267"} className={s.guide}/>
      <circle cx={X(now)} cy={Y(A)} r="6" className={s.partner}/>
      <rect x={X(now)-8} y={Y(B)-8} width="16" height="16" className={s.span}/>
      <text x="225" y="318" textAnchor="middle">{horizontal} · {now}</text>
      <text x="225" y="345" textAnchor="middle">A (solid) · {A}    B (dashed) · {B}</text>
    </svg>
    <button type="button" onClick={()=>change(0,Math.max(0,now-step/2))} disabled={now<=0}>Back half an interval</button>
    <button type="button" onClick={()=>change(0,Math.min(6*step,now+step/2))} disabled={now>=step*6}>Forward half an interval</button>
    <button type="button" aria-pressed={!!v[last]} onClick={()=>change(last,1-v[last])}>Data table</button>
    {model==="s8StoryPair"&&<div>{["Water","Temperature","Charge"].map((name,i)=><button key={name} type="button" aria-pressed={v[1]===i+1} onClick={()=>change(1,i+1)}>{name}</button>)}</div>}
    {v[last]===1&&<table>
      <caption>{vertical}</caption>
      <thead><tr><th scope="col">{horizontal}</th><th scope="col">A</th><th scope="col">B</th></tr></thead>
      <tbody>{first.map((h,i)=><tr key={i}><th scope="row">{step*i}</th><td>{h}</td><td>{second[i]}</td></tr>)}</tbody>
    </table>}
  </div>;
}
