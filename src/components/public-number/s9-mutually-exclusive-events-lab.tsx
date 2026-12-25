import type {ActivityProps} from "@/lib/public-activities";
import {bands9,partition9,rounded9,compatible9,type Exclusive9Model} from "@/lib/public-s9-mutually-exclusive-events-tools";
import s from "./curve-plane.module.css";
const names=["A","B","C"];
export default function Exclusive9Lab({model,values:v,change}:ActivityProps<Exclusive9Model>){
  const [a,b,c,d,e]=v;
  if(model==="s9ShareTable"){
    const p=partition9(v),k=424/Math.max(p.total,100);
    return <div className={s.lab}>
      <p>{["Free percentages","A = x · B = 3x · C = x + 10%","A = x · B = 2x · C = 2x + 15%"][d]}</p>
      <svg role="img" aria-label={"Three shares "+p.given.join(", ")+" percent against a 100 percent boundary"} viewBox="0 0 500 148">
        <path className={s.axis} d={"M38 47h"+k*100+"v48H38Z"}/>
        {p.given.map((w,i)=><rect key={i} x={38+k*p.given.slice(0,i).reduce((s,x)=>s+x,0)} y="47" width={k*w} height="48" stroke="currentColor" fill={i===1?"var(--copper)":"var(--jade)"} fillOpacity={i===2?.23:.58}/>)}
        <path className={s.span} d={"M"+(38+k*100)+" 32v74"}/>
        <text x={38+k*100} y="24" textAnchor="middle">100%</text>
        {p.given.map((w,i)=><text key={i} x={88+158*i} y="137" textAnchor="middle">{names[i]} · {w}%</text>)}
      </svg>
      <button type="button" onClick={()=>change(3,(d+1)%3)}>Change rule</button>
      <button type="button" aria-pressed={!!e} onClick={()=>change(4,1-e)}>Audit total</button>
      {!!e&&<p>{p.total}% · {p.verdict}</p>}
    </div>;
  }
  if(model==="s9PrimeBands"){
    const p=bands9(v),rows=Math.ceil(a/10);
    return <div className={s.lab}>
      <p>{["One draw from all numbers","Separate draw in each band","One draw from all primes"][b]}</p>
      <svg role="img" viewBox={"0 0 464 "+(rows*102+42)} aria-label={"Three bands of "+a+" numbers."+(d?" Primes "+p.cells.filter(x=>x.prime).map(x=>x.m).join(", "):"")}>
        {p.cells.map(({m,prime,band})=>{
          const i=(m-1)%a;
          return <g key={m} transform={"translate("+(54+i%10*42)+" "+(19+band*(rows*34+13)+Math.floor(i/10)*34)+")"}>
            {!i&&<text x="-32" y="6" textAnchor="middle">{names[band]}</text>}
            <rect x="-18" y="-15" width="36" height="30" rx="4" stroke="currentColor" fill={prime&&d?"var(--jade)":"none"} fillOpacity=".37" strokeWidth={prime&&d?3:1}/>
            <text y="6" textAnchor="middle">{m}</text>
          </g>;
        })}
      </svg>
      <button type="button" onClick={()=>change(1,(b+1)%3)}>Switch sample</button>
      <button type="button" aria-pressed={!!d} onClick={()=>change(3,1-d)}>Mark primes</button>
      <button type="button" aria-pressed={!!e} onClick={()=>change(4,1-e)}>Reveal table</button>
      {!!e&&<>
        <table><caption>{b===1?"Chance of a prime within each band":"Chance of each band"}</caption>
          <thead><tr><th>Band</th><th>Count</th><th>Exact</th><th>Rounded</th></tr></thead>
          <tbody>{names.map((name,i)=><tr key={name}><th scope="row">{name}</th><td>{p.counts[i]}</td><td>{p.exact[i]}</td><td>{p.rounded[i]}</td></tr>)}</tbody>
        </table>
        <p>{b===1?"Three different samples":"Exact sum 1 · rounded sum "+p.sum}</p>
      </>}
    </div>;
  }
  const matches=compatible9(a,b),x=(n:number)=>36+404*n/a;
  const lower=Math.max(0,(b-.5)*a/100),upper=Math.min(a,(b+.5)*a/100);
  return <div className={s.lab}>
    <p>Target {(b/100).toFixed(2)} · {c>a?"Count exceeds sample":c+" / "+a+" rounds to "+(rounded9(c,a,2)/100).toFixed(2)}</p>
    <svg viewBox="0 0 476 146" role="img" aria-label={"Integer counts up to "+a+". Target interval from "+lower+" to "+upper+(d?". Matches "+(matches.join(", ")||"none"):"")}>
      <path d="M36 71H440" className={s.axis}/>
      <rect x={x(lower)} width={x(upper)-x(lower)} y="46" height="51" fill="var(--jade)" fillOpacity=".55"/>
      {Array.from({length:a+1},(_,i)=><path key={i} d={"M"+x(i)+" 66v10"} className={s.grid}/>)}
      {c<=a&&<><circle cx={x(c)} cy="71" r="7" className={s.point}/><text x={x(c)} y="32" textAnchor="middle">{c}</text></>}
      {!!d&&matches.map(i=><path key={i} d={"M"+x(i)+" 82v17"} className={s.line}/>)}
      <text x="36" y="128" textAnchor="middle">0</text><text x="440" y="128" textAnchor="middle">{a}</text>
    </svg>
    <button type="button" disabled={!c} onClick={()=>change(2,c-1)}>One fewer</button>
    <button type="button" disabled={c>=a} onClick={()=>change(2,c+1)}>One more</button>
    <button type="button" aria-pressed={!!d} onClick={()=>change(3,1-d)}>Find matches</button>
    {!!d&&<p>Matching counts · {matches.join(", ")||"none"}</p>}
  </div>;
}
