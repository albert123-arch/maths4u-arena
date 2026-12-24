import type {ActivityProps} from "@/lib/public-activities";
import {doubleValues,termAt,termLabel,type UsingNthTermModel} from "@/lib/public-s7-using-the-nth-term-tools";
import s from "./curve-plane.module.css";

export default function UsingNthTermLab({model,values:[a,b,c,d],change}:ActivityProps<UsingNthTermModel>){
  const doubled=model==="s7DoubleRule",hunt=model==="s7TermHunt";
  const index=doubled?0:hunt?3:2,n=doubled?a:hunt?d:c,max=doubled?10:hunt?150:120;
  const start=Math.max(1,Math.min(max-4,n-2)),positions=Array.from({length:5},(_,i)=>start+i);
  const rows=[positions,positions.map(j=>doubled?doubleValues(j).position:termAt(a,b,j))];
  if(doubled&&b)rows.push(positions.map(j=>doubleValues(j).previous));
  const labels=["n",doubled?"2 × n":"Term","Double"];
  return <div className={s.lab}>
    <p>{doubled?"A position or a previous term?":hunt||d?termLabel(a,b):"What connects each pair?"}</p>
    <svg viewBox={"0 0 400 "+(rows.length*54+12)} role="img" aria-label={rows.map((r,i)=>labels[i]+" "+r.join(", ")).join(". ")}>
      {rows.map((row,i)=><g key={i} transform={"translate(0 "+(8+54*i)+")"}>
        <text x="68" y="28" textAnchor="end">{labels[i]}</text>
        {row.map((v,j)=><g key={j} transform={"translate("+(78+63*j)+" 0)"}>
          <rect width="59" height="45" rx="6" className={positions[j]===n?s.span:s.grid}/>
          <text x="29" y="28" textAnchor="middle">{v}</text>
        </g>)}
      </g>)}
    </svg>
    {doubled?<p>Bottom row starts at 2 and doubles the last value when shown.</p>:hunt?<p>Target {c} · trial value {termAt(a,b,d)}</p>:null}
    <button type="button" disabled={n===1} onClick={()=>change(index,n-1)}>Previous position</button>
    <button type="button" disabled={n===max} onClick={()=>change(index,n+1)}>Next position</button>
    {doubled?<button type="button" onClick={()=>change(1,1-b)}>{b?"Hide second row":"Compare rules"}</button>:
      hunt?<button type="button" onClick={()=>change(3,1)}>Back to first</button>:
      <button type="button" onClick={()=>change(3,1-d)}>{d?"Hide rule":"Reveal rule"}</button>}
  </div>;
}
