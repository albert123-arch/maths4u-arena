import type {ActivityProps} from "@/lib/public-activities";
import {equivalentPair,nearProduct,lineOrder,type DecimalStrategiesModel} from "@/lib/public-s7-decimal-strategies-tools";
import {hundredths} from "@/lib/public-s7-decimal-sums-tools";
import s from "./curve-plane.module.css";

export default function DecimalStrategiesLab({model,values:v,change}:ActivityProps<DecimalStrategiesModel>){
  const [a,b,k,div,small,large]=v;
  if(model==="s7KeepValue"){
    const {top,second}=equivalentPair(v);
    return <div className={s.lab}>
      <svg viewBox="0 0 380 210" role="img" aria-label={top+" and "+second+". The first number is "+(div?"divided":"multiplied")+" by "+k+" and the second divided by "+k}>
        <text x="190" y="35" textAnchor="middle" style={{fontSize:25}}>{top}</text>
        {[104,276].map((x,i)=><g key={x}>
          <path d={"M"+x+" 50v39m0 29v37l-6 -8m6 8 6-8"} className={s.line}/>
          <text x={x} y="109" textAnchor="middle">{i||div?"Divide":"Multiply"} by {k}</text>
        </g>)}
        <text x="190" y="195" textAnchor="middle" style={{fontSize:25}}>{second}</text>
      </svg>
      <button type="button" onClick={()=>change(3,1-div)}>{div?"Compare products":"Compare divisions"}</button>
    </div>;
  }
  if(model==="s7NearTen"){
    const {base,delta,large:approx,correction}=nearProduct(v);
    return <div className={s.lab}>
      <p>{hundredths(a)} × {b}</p>
      <svg viewBox="0 0 384 210" role="img" aria-label={base+" copies give "+hundredths(approx)+". Change the number of copies by "+delta+(k?". Correction "+hundredths(correction):"")}>
        {[base,b].map((n,i)=><g key={i} transform={"translate(0 "+(i*65+5)+")"}>
          <text x="16" y="19">{n} copies</text>
          <rect x="16" y="27" width={350*n/Math.max(base,b)} height="23" className={i?s.span:s.line}/>
        </g>)}
        <text x="192" y="161" textAnchor="middle">First product {hundredths(approx)}</text>
        <text x="192" y="194" textAnchor="middle">{delta<0?"Remove":"Add"} {Math.abs(delta)} copies · {k?hundredths(Math.abs(correction)):"?"}</text>
      </svg>
      <button type="button" onClick={()=>change(2,1-k)}>{k?"Hide correction":"Reveal correction"}</button>
    </div>;
  }
  const {covered,total,cost}=lineOrder(v),scale=Math.min(270/a,132/b),w=scale*a,h=scale*b;
  return <div className={s.lab}>
    <p>{div} areas · one plan below</p>
    <svg viewBox="0 0 390 284" role="img" aria-label={"Each rectangle "+hundredths(a)+" by "+hundredths(b)+" metres with a line across the width. Separate guide "+hundredths(k)+" m."}>
      <text x={19+w/2} y="23" textAnchor="middle">{hundredths(a)} m</text>
      <rect x="19" y="38" width={w} height={h} className={s.line}/>
      <path d={"M"+(19+w/2)+" 38v"+h} className={s.span}/>
      <text x={69+w} y={44+h/2} textAnchor="middle">{hundredths(b)} m</text>
      <path d={"M19 196h"+k*scale} className={s.other}/>
      <text x="19" y="224">Separate guide {hundredths(k)} m</text>
      <text x="195" y="267" textAnchor="middle">Order · {small} small + {large} large</text>
    </svg>
    <p>{hundredths(covered)} m available · {hundredths(total)} m needed · ${cost}</p>
    <button type="button" disabled={small===20} onClick={()=>change(4,small+1)}>Add small tin</button>
    <button type="button" disabled={large===15} onClick={()=>change(5,large+1)}>Add large tin</button>
  </div>;
}
