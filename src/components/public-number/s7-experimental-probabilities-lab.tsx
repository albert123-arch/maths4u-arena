import type {ActivityProps} from "@/lib/public-activities";
import {digitLog,mysteryBag,type TrialRecordsModel} from "@/lib/public-s7-experimental-probabilities-tools";
import {value} from "@/lib/public-fractions-tools";
import s from "./curve-plane.module.css";

export default function TrialRecordsLab({model,values:v,change}:ActivityProps<TrialRecordsModel>){
  const [a,b,c,d,e]=v;
  if(model==="s7MysteryBag"){
    const {counts,rates,record,sizes}=mysteryBag(v);
    return <div className={s.lab}>
      <p>Bag {a} · run {b} · {c} {c===1?"draw":"draws"}</p>
      <svg viewBox="0 0 360 180" role="img" aria-label={"Observed counts A, B and C: "+counts.join(", ")+(d?". Bag contents: "+sizes.join(", "):"")}>
        {counts.map((x,i)=><g key={i} transform={"translate(34 "+(9+46*i)+")"}>
          <text x="-24" y="24">{"ABC"[i]}</text>
          <rect width="300" height="34" className={s.grid}/>
          <rect width={300*x/c} height="34" fill="var(--jade)"/>
          {d===1&&<path d={"M"+30*sizes[i]+" -4v42"} className={s.other}/>}
        </g>)}
        <text x="34" y="166">0</text><text x="184" y="166" textAnchor="middle">0.5</text><text x="334" y="166" textAnchor="end">1</text>
      </svg>
      <table><caption>Draws with replacement</caption><thead><tr><th>Type</th><th>Count</th><th>Estimate</th><th>In bag</th></tr></thead>
        <tbody>{counts.map((x,i)=><tr key={i}><th scope="row">{"ABC"[i]}</th><td>{x}</td><td>{rates[i]}</td><td>{d?sizes[i]+" of 10":"?"}</td></tr>)}</tbody>
      </table>
      <p>Last {Math.min(c,10)} · {record.slice(-10).map(i=>"ABC"[i]).join(" ")}</p>
      {d===1&&<p>Dashed marks show the exact chances.</p>}
      <button type="button" disabled={c===500} onClick={()=>change(2,c+1)}>Draw one</button>
      <button type="button" onClick={()=>change(2,10)}>First 10</button>
      <button type="button" onClick={()=>change(2,100)}>First 100</button>
      <button type="button" onClick={()=>change(3,1-d)}>{d?"Hide contents":"Open bag"}</button>
      <button type="button" onClick={()=>change(1,b%100+1)}>New run</button>
    </div>;
  }
  const {digits,totals,hits,rate}=digitLog(v);
  const x=(i:number)=>38+i*294/Math.max(1,b-1),y=(i:number)=>162-140*totals[i]/(i+1);
  return <div className={s.lab}>
    <p>{d?"Pi after the decimal point":"Simulated run "+c} · digit {a}</p>
    <svg viewBox="0 0 360 225" role="img" aria-label={"Running fraction for "+a+". "+hits+" hits in "+b+" positions. Final value "+rate}>
      {[0,.5,1].map(t=><g key={t} transform={"translate(38 "+(162-140*t)+")"}>
        <text x="-5" y="5" textAnchor="end">{t}</text><path d="M0 0H294" className={s.grid}/>
      </g>)}
      <path d="M38 22V162H332" className={s.axis}/>
      {e===1&&<path d="M38 148H332" className={s.other}/>}
      <polyline points={totals.map((_,i)=>x(i)+","+y(i)).join(" ")} className={s.line}/>
      <circle cx={x(b-1)} cy={y(b-1)} r="5" className={s.point}/>
      <text x="38" y="185" textAnchor="middle">1</text>
      {b>1&&<text x="332" y="185" textAnchor="middle">{b}</text>}
      <text x="185" y="214" textAnchor="middle">Position</text>
    </svg>
    <p>{hits} of {b} · {rate}{e?" · dashed line at 0.1":""}</p>
    <p>{digits.map((x,i)=><span key={i}>{i>0&&i%10===0?" ":""}{x===a?<strong><u>{x}</u></strong>:x}</span>)}</p>
    {b>1&&<p>Previous fraction · {value(totals[b-2],b-1)}</p>}
    <button type="button" disabled={b===100} onClick={()=>change(1,b+1)}>Next digit</button>
    <button type="button" onClick={()=>change(1,100)}>All 100</button>
    <button type="button" onClick={()=>change(3,1-d)}>{d?"Use simulation":"Use pi"}</button>
    <button type="button" onClick={()=>change(4,1-e)}>{e?"Hide reference":"Compare with 0.1"}</button>
  </div>;
}
