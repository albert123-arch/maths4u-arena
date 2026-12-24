import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {cardValues,commonUnits,decimalRun,swimTimes,type CompareQuantitiesModel} from "@/lib/public-s8-ordering-decimals-tools";
import {decimalString} from "@/lib/public-rounding-tools";

export default function CompareQuantitiesLab({model,values:v,change}:ActivityProps<CompareQuantitiesModel>){
  const [a,b,c,d,e,f]=v;
  if(model==="s8SignedCards"){
    const p=cardValues(v),centre=(p.a+p.b)/2,r=Math.abs(p.a-p.b)||1;
    const x=(n:number)=>174+240*(n-centre)/r;
    return <div className={s.lab}>
      <p>A · {a}/{b} ·  B · {decimalString(c,d)}</p>
      <svg viewBox="0 0 348 150" role="img" aria-label={e?p.rule:"A and B on a zoomed number line increasing to the right"}>
        <path d="M12 70H336l-10 -7m10 7l-10 7" className={s.axis}/>
        <path d={"M"+x(p.a)+" 38v31"} className={s.line}/>
        <circle cx={x(p.a)} cy="70" r="6" fill="var(--jade)" stroke="currentColor"/>
        <text x={x(p.a)} y="29" textAnchor="middle">A</text>
        <path d="M54 64v12m120 -12v12m120 -12v12" className={s.axis}/>
        <text x="174" y="56" textAnchor="middle">{p.left===p.right?"":"≈ "+Number(centre.toPrecision(5))}</text>
        <path d={"M"+x(p.b)+" 74v31"} className={s.span}/>
        <text x={x(p.b)} y="128" textAnchor="middle">B</text>
      </svg>
      {!!e&&<p aria-live="polite">With denominator {b*10**d}, compare {p.left} {p.relation} {p.right}.</p>}
      <button type="button" onClick={()=>change(4,1-e)}>{e?"Hide comparison":"Compare numerators"}</button>
      <button type="button" onClick={()=>change(0,-a)} disabled={a===0}>Flip A</button>
    </div>;
  }
  if(model==="s8UnitMatch"){
    const p=commonUnits(v),scale=290/Math.max(.0001,p.smallA,p.smallB);
    return <div className={s.lab}>
      <p>One large unit = {10**e} small units</p>
      <svg viewBox="0 0 336 178" role="img" aria-label={p.a+" large units and "+p.b+" small units"+(f?". Gap "+p.gap+" small units":"")}>
        {[p.smallA,p.smallB].map((x,i)=><g key={i} transform={"translate(20 "+(i*77+26)+")"}>
          <text>{i===0&&!f?p.a+" large units":x+" small units"}</text>
          {f?<rect y="13" width={scale*x} height="29" fill={i?"var(--jade)":"var(--copper)"} fillOpacity=".52" stroke="currentColor"/>:<path d="M0 28h290" className={s.guide}/>}
        </g>)}
      </svg>
      <button type="button" onClick={()=>change(5,1-f)}>{f?"Return to original units":"Convert both"}</button>
    </div>;
  }
  if(model==="s8SwimClock"){
    const t=swimTimes(v);
    return <div className={s.lab}>
      <svg viewBox="0 0 345 207" role="img" aria-label={"Times in seconds "+v.slice(0,3).map(n=>decimalString(n,2)).join(", ")}>
        {v.slice(0,3).map((n,i)=><g key={i} transform={"translate(18 "+(22+i*57)+")"}>
          <text>Lane {i+1} · {decimalString(n,2)} s</text>
          <path d="M0 18h309" className={s.axis}/>
          {!!d&&<circle cx={309*(n-t.best)/Math.max(1,t.worst-t.best)} cy="18" r="7" className={s.point}/>}
        </g>)}
        <text x="18" y="193">Earlier</text><text x="327" y="193" textAnchor="end">Later</text>
      </svg>
      <button type="button" onClick={()=>change(3,1-d)}>{d?"Hide marks":"Reveal finish"}</button>
      <button type="button" disabled={a<=1000} onClick={()=>change(0,a-1)}>Lane 1 faster by 0.01 s</button>
    </div>;
  }
  const t=decimalRun(v);
  return <div className={s.lab}>
    <p>Step A · {decimalString(b,2)} · Step B · {decimalString(d,2)}</p>
    <svg viewBox="0 0 346 149" role="img" aria-label={"Term "+e+". A "+t.left+". B "+t.right+". A has circles and B has squares."}>
      <path d="M20 12v111h313" className={s.axis}/>
      {[t.first,t.second].map((terms,i)=>{
        const all=[...t.first,...t.second].map(Number),lo=Math.min(...all),hi=Math.max(...all);
        const points=terms.slice(0,e).map((n,j)=>[37+j*70,110-90*(+n-lo)/(hi-lo||1)]);
        return <g key={i}>
          {e>1&&<polyline points={points.map(p=>p.join(",")).join(" ")} className={i?s.other:s.line}/>}
          {points.map(([x,y],j)=>i?<rect key={j} x={x-6} y={y-6} width="12" height="12" fill="none" stroke="var(--copper)" strokeWidth="2"/>:<circle key={j} cx={x} cy={y} r="4" fill="var(--jade)"/>)}
        </g>;
      })}
      {t.first.map((_,i)=><text key={i} x={37+70*i} y="143" textAnchor="middle">{i+1}</text>)}
    </svg>
    <table>
      <caption>Terms · A circles, B squares</caption>
      <thead><tr><th scope="col">Term</th><th scope="col">A</th><th scope="col">B</th></tr></thead>
      <tbody>{t.first.map((x,i)=><tr key={i}><th scope="row">{i+1}</th><td>{i<e?x:"?"}</td><td>{i<e?t.second[i]:"?"}</td></tr>)}</tbody>
    </table>
    {!!f&&<p aria-live="polite">{t.rule}</p>}
    <button type="button" onClick={()=>change(4,e===5?1:e+1)}>{e===5?"Return to first":"Reveal next term"}</button>
    <button type="button" onClick={()=>change(5,1-f)}>{f?"Hide order":"Show order"}</button>
  </div>;
}
