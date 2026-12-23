import type {ActivityProps} from "@/lib/public-activities";
import {digitRule,digitSum} from "@/lib/public-prime-tools";
import {divisionRecord,slotNumber,type DigitRulesModel} from "@/lib/public-s7-digit-rules-tools";
import s from "./curve-plane.module.css";

export default function DigitRulesLab({model,values:v,change}:ActivityProps<DigitRulesModel>){
  if(model==="s7Slot"){
    const n=slotNumber(v),slot=v[3],labels=["Hundreds","Tens","Ones"],d=v[4];
    return <div className={s.lab}>
      <p>Test divisibility by {d}</p>
      <svg viewBox="0 0 360 144" role="img" aria-label={n+". Change the "+labels[slot].toLowerCase()+" digit. Digit sum "+digitSum(n)}>
        {labels.map((label,i)=>{
          const x=64+i*116;
          return <g key={i}>
            <text x={x} y="22" textAnchor="middle">{label}</text>
            <rect x={x-45} y="37" width="90" height="82" rx="8" className={slot===i?s.line:s.axis}/>
            <text x={x} y="93" textAnchor="middle" style={{fontSize:45}}>{v[i]}</text>
            {slot===i&&<path d={"M"+x+" 124l-12 15h24Z"} fill="var(--jade)"/>}
          </g>;
        })}
      </svg>
      <p aria-live="polite">{labels[slot]} · {digitRule(n,d)}</p>
      <div>{Array.from({length:10},(_,i)=><button type="button" key={i} disabled={i===0&&slot===0} aria-label={"Try digit "+i} aria-pressed={i===v[slot]} onClick={()=>change(slot,i)}>{i}</button>)}</div>
      <button type="button" onClick={()=>change(3,(slot+1)%3)}>Next column</button>
    </div>;
  }
  const [n,a,b,show]=v,rows=[a,b].map(d=>divisionRecord(n,d));
  const facts=rows.map(({q,d,r})=>n+" = "+d+" × "+(show?q:"?")+" + "+(show?r:"?"));
  return <div className={s.lab}>
    <p>Test {a} · {digitRule(n,a)}</p>
    <p>Test {b} · {digitRule(n,b)}</p>
    <svg viewBox="0 0 360 174" role="img" aria-label={"Number, divisor, quotient and remainder. "+facts.join(". ")}>
      {rows.map(({r},i)=>{
        const y=10+82*i;
        return <g key={i}>
          <rect x="8" y={y} width="344" height="68" rx="8" className={show?r?s.other:s.line:s.axis}/>
          <text x="180" y={y+29} textAnchor="middle" style={{fontSize:21}}>{facts[i]}</text>
          <text x="180" y={y+54} textAnchor="middle">{show?r?"Remainder "+r:"Exact":"Predict the remainder"}</text>
        </g>;
      })}
    </svg>
    <button type="button" onClick={()=>change(3,show?0:1)}>{show?"Cover divisions":"Reveal divisions"}</button>
    <button type="button" disabled={n>=9999} onClick={()=>change(0,n+1)}>Add one</button>
    <button type="button" disabled={n<=101} onClick={()=>change(0,n-1)}>Subtract one</button>
  </div>;
}
