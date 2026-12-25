import type {ActivityProps} from "@/lib/public-activities";
import {durationFactor9,durations9,lengthScale9,lengthSteps9,lightTravel9,type Distances9Model} from "@/lib/public-s9-large-and-small-distances-tools";
import {notation,power} from "@/lib/public-standard-tools";
import s from "./curve-plane.module.css";

export default function Distances9Lab({model,values:v,change}:ActivityProps<Distances9Model>){
  const [a,b,c,d,show]=v;
  if(model==="s9LightTravel"){
    const r=lightTravel9(v),end=c?207:378,f=c?1-Math.abs(1-d/50):d/100;
    return <div className={s.lab}>
      <p>{a} × {durationFactor9[b-1]} s · 300 000 km/s</p>
      <svg role="img" viewBox="0 0 414 189" aria-label={"Light signal "+d+" percent through a "+(c?"return":"one-way")+" journey. Time "+r.seconds+" seconds."}>
        <text x="207" y="29" textAnchor="middle">{c?"Out and back":"One way"}</text>
        <path d="M36 90H378" className={s.grid}/>
        <path d={"M36 90H"+end} className={s.line}/>
        <circle cx="36" cy="90" r="10" fill="none" stroke="currentColor"/>
        <circle cx={end} cy="90" r="11" fill="none" stroke="currentColor"/>
        <circle cx={36+(end-36)*f} cy="90" r="7" fill="var(--copper)"/>
        <text x="36" y="129" textAnchor="middle">Start</text>
        <text x={end} y="129" textAnchor="middle">Target</text>
        <text x="207" y="170" textAnchor="middle">{d}% of elapsed time</text>
      </svg>
      {durations9.map((unit,i)=><button type="button" key={unit} aria-pressed={b===i+1} onClick={()=>change(1,i+1)}>{unit}</button>)}
      <button type="button" aria-pressed={!!c} onClick={()=>change(2,1-c)}>Return journey</button>
      <button type="button" onClick={()=>change(3,d===100?0:Math.min(100,d+25))}>Advance signal</button>
      <button type="button" aria-pressed={!!show} onClick={()=>change(4,1-show)}>Show distance</button>
      {!!show&&<p>Separation · {r.km} km · {r.form} km</p>}
    </div>;
  }
  const r=lengthSteps9(v);
  return <div className={s.lab}>
    <p>{notation(a,b)} {lengthScale9[c-1]} to {lengthScale9[d-1]}</p>
    <svg role="img" viewBox="0 0 440 213" aria-label={"Metric scale from nanometres to terametres. Start "+lengthScale9[c-1]+". Finish "+lengthScale9[d-1]}>
      <path d="M31 103H409" className={s.axis}/>
      <path d={"M"+(31+54*(c-1))+" 103H"+(31+54*(d-1))} className={s.span}/>
      {lengthScale9.map((u,i)=><g key={u} transform={"translate("+(31+54*i)+" 103)"} textAnchor="middle">
        <text y="-23">{u}</text><text y="38" style={{fontSize:16}}>{power(3*(i-3))}</text>
        <circle r="5" fill="currentColor"/>
        {c===i+1&&<path d="M0 -79v32m-7 -7 7 7 7-7" className={s.line}/>}
        {d===i+1&&<path d="M0 81V53m-7 7 7-7 7 7" className={s.span}/>}
      </g>)}
      <text x="220" y="208" textAnchor="middle">Unit size in metres</text>
    </svg>
    <button type="button" disabled={d===1} onClick={()=>change(3,d-1)}>Smaller unit</button>
    <button type="button" disabled={d===8} onClick={()=>change(3,d+1)}>Larger unit</button>
    <button type="button" aria-pressed={!!show} onClick={()=>change(4,1-show)}>Show conversion</button>
    {!!show&&<p>{r.standard} {lengthScale9[d-1]} · {r.ordinary} {lengthScale9[d-1]}</p>}
  </div>;
}
