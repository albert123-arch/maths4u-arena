import type {ActivityProps} from "@/lib/public-activities";
import {gauge9,fieldLimits9,offsets9,type Limits9Model} from "@/lib/public-s9-upper-and-lower-limits-tools";
import s from "./curve-plane.module.css";
export default function Limits9Lab({model,values:v,change}:ActivityProps<Limits9Model>){
  const [a,b,c,d,e]=v;
  if(model==="s9BatchGauge"){
    const p=gauge9(v),letter="ABCDEFG",x=240+3.6*offsets9[c-1];
    return <div className={s.lab}>
      <p>Record {p.record} · nearest {p.u}</p>
      <svg role="img" aria-label={"Lower limit included. Upper limit excluded. Trial "+letter[c-1]+" at "+p.observed} viewBox="0 0 480 144">
        <path d="M18 72H462" className={s.axis}/>
        <path d="M60 72H420" className={s.line}/>
        <circle className={s.partner} cx="60" cy="72" r="8"/>
        <circle cx="420" cy="72" r="7" stroke="currentColor" fill="var(--page)" strokeWidth="3"/>
        <path d={"M"+x+" 29v32l-6 -9m6 9 6 -9"} className={s.span}/>
        <text x={x} y="22" textAnchor="middle">{letter[c-1]}</text>
        <text x="60" y="106" textAnchor="middle">Included</text>
        <text x="420" y="106" textAnchor="middle">Excluded</text>
        <text x="240" y="129" textAnchor="middle">Trial {p.observed}</text>
      </svg>
      <button type="button" onClick={()=>change(2,2)}>Try lower limit</button>
      <button type="button" onClick={()=>change(2,6)}>Try upper limit</button>
      <button type="button" aria-pressed={!!d} onClick={()=>change(3,1-d)}>Test batch</button>
      <table><caption>Exact sample readings</caption>
        <thead><tr><th>Item</th><th>Value</th><th>Decision</th></tr></thead>
        <tbody>{p.marks.map((x,i)=><tr key={i} aria-current={c===i+1?"true":undefined}>
          <th scope="row">{c===i+1?"→ ":""}{letter[i]}</th><td>{x}</td><td>{d?(gauge9([a,b,i+1]).accepted?"Pass":"Fail"):"?"}</td>
        </tr>)}</tbody>
      </table>
      {!!d&&<p>{letter[c-1]} · {p.accepted?"Accepted":"Rejected"}</p>}
    </div>;
  }
  const p=fieldLimits9(v),k=Math.min(338/(a+.5),176/(b+.5));
  return <div className={s.lab}>
    <p>Nearest metre · {a} m by {b} m</p>
    <svg role="img" viewBox="0 0 476 260" aria-label={"Trial sides "+p.x+" and "+p.y+" metres against a dashed outline of the records"}>
      <rect x="92" y={201-p.y*k} width={p.x*k} height={p.y*k} stroke="currentColor" fill="var(--jade)" fillOpacity=".24" strokeWidth="2"/>
      <rect x="92" y={201-b*k} width={a*k} height={b*k} className={s.other}/>
      <text x={92+p.x*k/2} y="233" textAnchor="middle">{p.x} m</text>
      <text transform={"translate(66 "+(201-p.y*k/2)+") rotate(-90)"} textAnchor="middle">{p.y} m</text>
    </svg>
    <button type="button" onClick={()=>change(2,-50)}>Shortest length</button>
    <button type="button" onClick={()=>change(3,-50)}>Shortest width</button>
    <button type="button" onClick={()=>change(2,50)}>Test upper length</button>
    <button type="button" aria-pressed={!!e} onClick={()=>change(4,1-e)}>Area limits</button>
    <p>Trial area {p.area} m² · {p.valid?"valid lengths":"excluded lengths"}</p>
    {!!e&&<p>{p.low} ≤ area &lt; {p.high} m²</p>}
  </div>;
}
