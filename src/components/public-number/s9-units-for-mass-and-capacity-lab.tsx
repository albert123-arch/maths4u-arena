import type {ActivityProps} from "@/lib/public-activities";
import {dispense9,measures9,portions9,prefixes9,volumeFill9,type MassCapacity9Model} from "@/lib/public-s9-units-for-mass-and-capacity-tools";
import {camera} from "@/lib/public-solid-view";
import {power} from "@/lib/public-standard-tools";
import {TurnStage} from "./solid-turn";
import s from "./curve-plane.module.css";

export default function MassCapacity9Lab({model,values:v,change}:ActivityProps<MassCapacity9Model>){
  const [a,b,c,d,e,turn,reveal]=v;
  if(model==="s9Measures"){
    const r=measures9(v),unit=e?"L":"g";
    return <div className={s.lab}>
      <p>{r.original} {r.source} to {r.target}</p>
      <svg role="img" viewBox="0 0 440 175" aria-label={"Metric units of "+(e?"capacity":"mass")+" from "+r.source+" to "+r.target}>
        <path d="M31 83H409" className={s.axis}/>
        <path d={"M"+(31+54*(c-1))+" 83H"+(31+54*(d-1))} className={s.span}/>
        {prefixes9.map((p,i)=><g key={p} textAnchor="middle" transform={"translate("+(31+54*i)+" 83)"}>
          <circle r="5" fill="currentColor"/><text y="-20">{p+unit}</text><text y="33" style={{fontSize:16}}>{power(3*(i-3))}</text>
          {c===i+1&&<path d="M0 -76v30m-7 -7 7 7 7-7" className={s.line}/>}
          {d===i+1&&<path d="M0 78V47m-7 7 7-7 7 7" className={s.span}/>}
        </g>)}
      </svg>
      <p>Each unit in {e?"litres":"grams"}</p>
      <button type="button" aria-pressed={!!e} onClick={()=>change(4,1-e)}>Capacity</button>
      <button type="button" onClick={()=>change(3,4)}>Base on {unit}</button>
      <button type="button" aria-pressed={!!turn} onClick={()=>change(5,1-turn)}>Show conversion</button>
      {!!turn&&<p>{r.original} × {power(r.places)} = {r.converted} {r.target}</p>}
    </div>;
  }
  if(model==="s9VolumeFill"){
    const r=volumeFill9(v),view=camera(turn,20),unit=e?"m":"cm";
    const scale=Math.min(420/Math.hypot(a,b),208/(c+Math.hypot(a,b)*.35));
    const ring=(level:number)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,z])=>{
      const [u,w]=view([x*a/2,level-c/2,z*b/2]);
      return (260+u*scale)+","+(132-w*scale);
    });
    const floor=ring(0),water=ring(r.depth),rim=ring(c);
    return <div className={s.lab}>
      <p>Inside {a} × {b} × {c} {unit} · depth {Number(r.depth.toFixed(2))} {unit}</p>
      <TurnStage turn={turn} rotate={n=>change(5,n)} label={"Rectangular tank "+a+" by "+b+" by "+c+" "+unit+", "+d+" percent full"}>
        <polygon points={floor.join(" ")} stroke="currentColor" fill="none" strokeWidth="2"/>
        {floor.map((p,i)=>{
          const j=(i+1)%4;
          return <g key={i}>
            {!!d&&<polygon points={[p,floor[j],water[j],water[i]].join(" ")} fill="var(--jade)" fillOpacity=".22"/>}
            <path d={"M"+p+" L"+rim[i]} stroke="currentColor" strokeWidth="2"/>
          </g>;
        })}
        {!!d&&<polygon points={water.join(" ")} fill="var(--jade)" fillOpacity=".55" stroke="var(--jade)" strokeWidth="2"/>}
        <polygon points={rim.join(" ")} stroke="currentColor" strokeWidth="2" fill="none"/>
        <text x="260" y="259" textAnchor="middle">{d}% full</text>
      </TurnStage>
      <button type="button" onClick={()=>change(3,25)}>Quarter full</button>
      <button type="button" onClick={()=>change(3,100)}>Fill tank</button>
      <button type="button" aria-pressed={!!e} onClick={()=>change(4,1-e)}>Use metres</button>
      <button type="button" aria-pressed={!!reveal} onClick={()=>change(6,1-reveal)}>Show capacity</button>
      {!!reveal&&<p>Full {r.litres} L · contents {r.filled} L</p>}
    </div>;
  }
  if(model==="s9Portions"){
    const r=portions9(v);
    return <div className={s.lab}>
      <p>{b} portions of {a} {r.small}</p>
      <svg role="img" viewBox="0 0 410 157" aria-label={r.whole+" whole "+r.large+" and "+r.rest+" "+r.small+" towards the next unit"}>
        <text x="205" y="27" textAnchor="middle">Whole {r.large} collected · {r.whole}</text>
        <rect x="35" y="57" height="42" width={.34*r.rest} fill="var(--jade)" fillOpacity=".52"/>
        <rect x="35" y="57" height="42" width="340" fill="none" stroke="currentColor" strokeWidth="2"/>
        {Array.from({length:11},(_,i)=><path key={i} d={"M"+(35+34*i)+" 99v-14"} stroke="currentColor"/>)}
        <text x="35" y="134">0</text><text x="205" y="134" textAnchor="middle">500 {r.small}</text><text x="375" y="134" textAnchor="end">1000 {r.small}</text>
      </svg>
      <button type="button" disabled={b===1000} onClick={()=>change(1,b+1)}>One more portion</button>
      <button type="button" onClick={()=>change(1,Math.ceil(1000/a))}>Reach one {r.large}</button>
      <button type="button" aria-pressed={!!d} onClick={()=>change(3,1-d)}>Show totals</button>
      {!!d&&<p>{r.total} {r.small} = {r.total/1000} {r.large}</p>}
    </div>;
  }
  const r=dispense9(v),level=128*r.rest/c;
  return <div className={s.lab}>
    <p>{a} mL/s for {b} s · {c} mL bottles</p>
    <svg role="img" viewBox="0 0 395 214" aria-label={r.count+" full bottles and "+r.rest+" millilitres into the next"}>
      <path d="M100 20H223v16" className={s.axis}/>
      <path d="M223 43v17" className={s.line}/>
      <rect x="165" y={190-level} width="116" height={level} fill="var(--jade)" fillOpacity=".46"/>
      <path d="M165 62V190H281V62" className={s.axis}/>
      <text x="81" y="105" textAnchor="middle">Full bottles</text><text x="81" y="137" textAnchor="middle">{r.count}</text>
      {[0,1,2,3,4].map(i=><g key={i}><path d={"M270 "+(190-i*32)+"h14"} stroke="currentColor"/>
        <text x="290" y={196-i*32}>{c*i/4} mL</text></g>)}
    </svg>
    <button type="button" disabled={b===300} onClick={()=>change(1,b+1)}>Add a second</button>
    <button type="button" onClick={()=>change(1,0)}>Empty bottles</button>
    <button type="button" aria-pressed={!!d} onClick={()=>change(3,1-d)}>Show amounts</button>
    {!!d&&<p>Delivered {r.total} mL · {r.rest} mL in the next bottle</p>}
  </div>;
}
