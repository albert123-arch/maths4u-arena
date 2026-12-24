import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {priceTest,quotientRoute,type EquivalentDivisionsModel} from "@/lib/public-s8-dividing-by-decimals-tools";

export default function EquivalentDivisionsLab({model,values:v,change}:ActivityProps<EquivalentDivisionsModel>){
  const [,places,d,neg,dp,step]=v;
  if(model==="s8UnitRate"){
    const p=priceTest(v);
    return <div className={s.lab}>
      <p>{p.metres} m cost {p.cost} credits</p>
      <svg viewBox="0 0 344 153" role="img" aria-label={places+" tenths of a metre. Trial "+p.rate+" credits per metre."+(neg?" "+p.result:"")}>
        <rect x="17" y="14" width="310" height="46" fill="var(--jade)" fillOpacity=".22" stroke="currentColor"/>
        {Array.from({length:places-1},(_,j)=><path key={j} d={"M"+(17+310*(j+1)/places)+" 60v"+((j+1)%10?-17:-46)} className={(j+1)%10?s.grid:s.axis}/>)}
        <text x="172" y="91" textAnchor="middle">Try {p.rate} credits per metre</text>
        <text x="172" y="126" textAnchor="middle">{neg?p.charge+" credits · "+p.result:"Multiply to test the total"}</text>
      </svg>
      <button type="button" disabled={d===1} onClick={()=>change(2,d-1)}>One cent less</button>
      <button type="button" disabled={d===9999} onClick={()=>change(2,d+1)}>One cent more</button>
      <button type="button" onClick={()=>change(3,1-neg)}>{neg?"Hide test":"Test price"}</button>
    </div>;
  }
  const r=quotientRoute(v);
  return <div className={s.lab}>
    <svg viewBox="0 0 344 147" role="img" aria-label={r.start+" divided by "+r.divisor+(step?" becomes "+r.scaled+" divided by "+r.b:"")}>
      {[r.start,r.divisor].map((x,i)=><g key={i} transform={"translate("+(i?252:78)+" 0)"}>
        <text y="28" textAnchor="middle">{x}</text>
        <path d="M0 41v55m-7 -8l7 8l7 -8" className={s.line}/>
        <text x="9" y="74">× 10</text>
        <text y="125" textAnchor="middle">{step?(i?r.b:r.scaled):"?"}</text>
      </g>)}
      <text x="166" y="28" textAnchor="middle">÷</text><text x="166" y="125" textAnchor="middle">÷</text>
    </svg>
    <table><caption>Estimate with one figure per number</caption>
      <thead><tr><th scope="col">Calculation</th><th scope="col">Estimate</th><th scope="col">Answer</th></tr></thead>
      <tbody><tr><td>{r.start} ÷ {r.divisor}</td><td>{step?r.estimate:"?"}</td><td>{step===2?r.exact:"?"}</td></tr></tbody>
    </table>
    {!!step&&<p>Estimate · {r.a} ÷ {r.c} ≈ {r.estimate}</p>}
    {step===2&&<p>To {dp} d.p. · {r.answer}</p>}
    <button type="button" onClick={()=>change(5,(step+1)%3)}>{["Scale both","Reveal quotient","Cover values"][step]}</button>
    <button type="button" onClick={()=>change(3,1-neg)}>Change divisor sign</button>
  </div>;
}
