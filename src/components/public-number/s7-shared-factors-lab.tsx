import type {ActivityProps} from "@/lib/public-activities";
import {pairList,sharedSoFar,type SharedFactorsModel} from "@/lib/public-s7-shared-factors-tools";
import s from "./curve-plane.module.css";

export default function SharedFactorsLab({values:[a,b,k],change}:ActivityProps<SharedFactorsModel>){
  const columns=[a,b].map(n=>pairList(n,k)),matches=sharedSoFar(a,b,k);
  const rows=Math.max(...columns.map(pairs=>pairs.length));
  const alt=columns.map((pairs,i)=>"Pairs for "+[a,b][i]+". "+pairs.map(p=>p.join(" times ")).join(", ")).join(". ");
  return <div className={s.lab}>
    <p>Test smaller factors from 1 to {k}</p>
    <svg viewBox={"0 0 360 "+(54+44*rows)} role="img" aria-label={alt+". Common so far "+matches.join(", ")}>
      <line x1="180" x2="180" y1="12" y2={44+44*rows} className={s.grid}/>
      {columns.map((pairs,i)=>{
        const mid=90+i*180;
        return <g key={i}>
          <text x={mid} y="29" textAnchor="middle">{"AB"[i]} = {[a,b][i]}</text>
          {pairs.map((pair,j)=>{
            const y=67+44*j;
            return <g key={j}>
              <text x={mid} y={y+6} textAnchor="middle">×</text>
              {pair.map((n,r)=>{
                const x=mid+(r?45:-45);
                return <g key={r}>
                  {matches.includes(n)&&<rect x={x-24} y={y-17} width="48" height="34" rx="5" className={s.line}/>}
                  <text x={x} y={y+7} textAnchor="middle" style={{fontSize:21}}>{n}</text>
                </g>;
              })}
            </g>;
          })}
        </g>;
      })}
    </svg>
    <p aria-live="polite">{(k+1)**2>Math.max(a,b)?"All shared factors":"Shared so far"} · {matches.join(", ")}</p>
    <button type="button" onClick={()=>change(2,1)}>Start at 1</button>
    <button type="button" onClick={()=>change(2,k+1)} disabled={k===9}>Try next</button>
    <button type="button" onClick={()=>change(2,9)}>All pairs</button>
  </div>;
}
