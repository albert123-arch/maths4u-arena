import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {baseData,bases,names,shiftData,slopeData,steps,type AmExponentialModel} from "@/lib/public-am-exponential-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

function trace(extent:number,Y:(y:number)=>number,f:(x:number)=>number){
  return Array.from({length:241},(_,i)=>{
    const x=(i-120)/120;
    return (i?"L":"M")+(225+180*x)+" "+Y(f(x*extent)).toFixed(3);
  }).join("");
}

export default function AmExponentialLab({model,values,change}:ActivityProps<AmExponentialModel>){
  const id=useId(),clip="url(#"+id+")";
  const bounds=<defs><clipPath id={id}><rect x="45" y="15" width="360" height="226"/></clipPath></defs>;
  const choose=<div>{names.map((name,i)=><button type="button" key={name}
    aria-pressed={values[0]===i} onClick={()=>change(0,i)}>Base {name}</button>)}</div>;
  if(model==="amBaseCurves"){
    const {b,x,compare,readings,formula,report}=baseData(values);
    const X=(v:number)=>225+90*v,Y=(v:number)=>236-23*v;
    return <div className={s.lab}>
      <p><LessonFormula tex={formula}/></p>
      <svg viewBox="0 0 450 272" role="img" aria-label={report}>
        {bounds}
        <path className={s.axis} d="M38 236H418M225 12V243"/>
        <text x="423" y="241">x</text><text x="207" y="20">y</text>
        {[1,4,8].map(v=><g key={v}>
          <path className={s.grid} d={"M45 "+Y(v)+"H405"}/>
          <text x="34" y={Y(v)+5} textAnchor="end">{v}</text>
        </g>)}
        {[-2,-1,0,1,2].map(v=><text key={v} x={X(v)} y="261" textAnchor="middle">{v}</text>)}
        <g clipPath={clip}>
          {compare===1&&bases.map(a=>a!==b&&<path key={a} className={s.guide} opacity=".55" data-base={a}
            d={trace(2,Y,t=>a**t)}/>)}
          <path className={s.line} data-base={b} d={trace(2,Y,t=>b**t)}/>
          <path className={s.other} d={"M"+X(x)+" 236V"+Y(readings[values[0]])}/>
        </g>
        <circle className={s.point} cx={X(x)} cy={Y(readings[values[0]])} r="6"/>
      </svg>
      {choose}
      <button type="button" onClick={()=>change(2,1-compare)}>{compare?"One curve":"Compare all"}</button>
      <table><caption>At x = {x} · up to 5 decimal places</caption>
        <thead><tr>{names.map(n=><th key={n} scope="col">{n}</th>)}</tr></thead>
        <tbody><tr>{readings.map((v,i)=><td key={i}>{i===values[0]?<strong>{Number(v.toFixed(5))}</strong>:Number(v.toFixed(5))}</td>)}</tr></tbody>
      </table>
    </div>;
  }
  if(model==="amSecant"){
    const {b,h,left,right,gradient,report}=slopeData(values);
    const Y=(y:number)=>128-66*(y-1)/h;
    return <div className={s.lab}>
      <p>Solid chord and dashed line <LessonFormula tex="y=1+x"/></p>
      <svg viewBox="0 0 450 272" role="img" aria-label={report}>
        {bounds}
        <path className={s.grid} d="M45 128H405M225 15V241"/>
        <text x="32" y="134" textAnchor="end">1</text>
        <g clipPath={clip}>
          <path className={s.line} d={trace(1.5*h,Y,x=>b**x)}/>
          <path className={s.guide} d="M45 227L405 29"/>
          <path className={s.span} d={"M105 "+Y(left)+"L345 "+Y(right)}/>
          <path className={s.grid} d={"M105 "+Y(left)+"V241M345 "+Y(right)+"V241"}/>
        </g>
        <circle cx="225" cy="128" r="4" className={s.partner}/>
        <circle cx="105" cy={Y(left)} r="6" className={s.point}/>
        <circle cx="345" cy={Y(right)} r="6" className={s.point}/>
        <text x="105" y="260" textAnchor="middle">−{h}</text>
        <text x="225" y="260" textAnchor="middle">0</text>
        <text x="345" y="260" textAnchor="middle">{h}</text>
        <text x="411" y="260">x</text>
      </svg>
      {choose}
      <div>{steps.map((v,i)=><button key={v} type="button" aria-pressed={values[1]===i}
        onClick={()=>change(1,i)}>h = {v}</button>)}</div>
      <table><caption>Chord over width {2*h} · 6 decimal places</caption>
        <thead><tr><th scope="col">y at −h</th><th scope="col">y at h</th><th scope="col">Gradient</th></tr></thead>
        <tbody><tr>{[left,right,gradient].map((v,i)=><td key={i}>{v.toFixed(6)}</td>)}</tr></tbody>
      </table>
    </div>;
  }
  const {k,a,c,y0,f,x,formula,report}=shiftData(values);
  const low=Math.min(-1,a,a+2*k,c)-1,high=Math.max(1,a,a+2*k,c)+1;
  const X=(v:number)=>225+60*v,Y=(y:number)=>241-226*(y-low)/(high-low);
  return <div className={s.lab}>
    <p><LessonFormula tex={formula}/></p>
    <svg viewBox="0 0 450 274" role="img" aria-label={report}>
      {bounds}
      <path className={s.axis} d={"M40 "+Y(0)+"H410M225 12V244"}/>
      <text x="206" y="20">y</text><text x="417" y="263">x</text>
      {[-2,-1,0,1,2].map(v=><g key={v}>
        {v!==0&&<path className={s.grid} d={"M"+X(v)+" 15V241"}/>}
        <text x={X(v)} y="263" textAnchor="middle">{v}</text>
      </g>)}
      <path className={s.guide} d={"M45 "+Y(a)+"H405"}/>
      <text x="413" y={Y(a)+5}>{a}</text>
      {c!==a&&<path className={s.other} d={"M45 "+Y(c)+"H405"}/>}
      <text x="36" y={Y(c)+5} textAnchor="end">{c}</text>
      <path className={s.line} clipPath={clip} d={trace(3,Y,f)}/>
      <circle cx="225" cy={Y(y0)} r="5.5" className={s.partner}/>
      {x!==null&&<circle cx={X(x)} cy={Y(c)} r="6" className={s.point} data-crossing={x}/>}
    </svg>
    <p>Test height {c} on the left · asymptote {a} on the right</p>
    <div>
      <button type="button" onClick={()=>change(1,1-values[1])}>Reverse k</button>
      <button type="button" onClick={()=>change(3,1-values[3])}>Reverse n</button>
      <button type="button" onClick={()=>change(5,a)}>Test asymptote</button>
      <button type="button" onClick={()=>change(5,0)}>Test zero</button>
    </div>
  </div>;
}
