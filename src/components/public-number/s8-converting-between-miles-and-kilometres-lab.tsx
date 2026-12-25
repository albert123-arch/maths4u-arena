import type {ActivityProps} from "@/lib/public-activities";
import {distancePair8,ride8,trips8,type DistanceUnits8Model} from "@/lib/public-s8-converting-between-miles-and-kilometres-tools";
import s from "./curve-plane.module.css";

export default function DistanceUnits8Lab({model,values:v,change}:ActivityProps<DistanceUnits8Model>){
  const [a,b,c]=v;
  if(model==="s8MetricStrip"){
    const step=a<=100?10:a<=500?50:200,limit=step*10;
    return <div className={s.lab}>
      <svg role="img" viewBox="0 0 440 166" aria-label={a+" millimetres on a scale ending at "+limit+" millimetres"}>
        <text x="220" y="26" textAnchor="middle">{a} mm</text>
        <rect x="27" y="46" width={380*a/limit} height="32" fill="var(--jade)"/>
        <path d="M27 78h380" className={s.axis}/>
        {Array.from({length:11},(_,i)=><g key={i} transform={"translate("+(27+i*38)+" 78)"}>
          <path d="M0 0v10" className={s.axis}/>
          {i%2===0&&<text y="33" textAnchor="middle">{i*step/(b?10:1)}</text>}
        </g>)}
        <text x="220" y="147" textAnchor="middle">{b?"Centimetres":"Millimetres"}</text>
      </svg>
      <button type="button" aria-pressed={!!b} onClick={()=>change(1,1-b)}>Centimetres</button>
    </div>;
  }
  if(model==="s8JourneyTime"){
    const {kmh,km}=ride8(v),x=62+b*1.4,y=210-169*b/240;
    return <div className={s.lab}>
      <svg role="img" viewBox="0 0 440 285" aria-label={"Travel at "+a+(c?" km/h":" mph")+" for "+b+" minutes. About "+Number(km.toFixed(3))+" kilometres."}>
        <path d="M62 35V210H403" className={s.axis}/>
        <text x="31" y="20">km</text>
        {[0,1,2,3,4].map(i=><g key={i}>
          <text x={62+84*i} y="235" textAnchor="middle">{i*60}</text>
          <text x="56" y={216-42.25*i} textAnchor="end">{Number((i*kmh).toFixed(2))}</text>
        </g>)}
        <path d="M62 210L398 41" className={s.line}/>
        <path d={"M62 "+y+"H"+x+"V210"} className={s.guide}/>
        <circle cx={x} cy={y} r="6" className={s.point}/>
        <text x="225" y="269" textAnchor="middle">Minutes</text>
      </svg>
      {[30,60,90].map(n=><button type="button" key={n} onClick={()=>change(1,n)}>{n} min</button>)}
    </div>;
  }
  if(model==="s8TwoTrips"){
    const {first}=trips8(v),unit=365/Math.max(first,b);
    return <div className={s.lab}>
      <svg role="img" viewBox="0 0 440 190" aria-label={"A "+a+" miles and B "+b+" kilometres with a common distance scale"}>
        <text x="23" y="26">A · {a} miles{c?" ≈ "+first+" km":""}</text>
        <rect x="23" y="40" width={first*unit} height="27" fill="var(--jade)"/>
        <text x="23" y="115">B · {b} km</text>
        <rect x="23" y="129" width={b*unit} height="27" fill="var(--copper)"/>
        <path d={"M"+(23+first*unit)+" 35V168"} className={s.guide}/>
      </svg>
      <button type="button" aria-pressed={!!c} onClick={()=>change(2,1-c)}>Convert A</button>
    </div>;
  }
  const {miles,km}=distancePair8(v),step=[.125,.25,.5,1,2,5,10,20,50,100,200].find(n=>n*4>=miles)??200,x=46+348*miles/(step*4);
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 440 219" aria-label={"Aligned scales for "+a+(b?" kilometres":" miles")+" using five miles for eight kilometres."}>
      <text x="220" y="22" textAnchor="middle">Miles</text>
      <path d="M46 69H394M46 139H394" className={s.axis}/>
      {[0,1,2,3,4].map(i=><g key={i} transform={"translate("+(46+i*87)+" 0)"}>
        <path d="M0 59V149" className={s.grid}/>
        <text y="53" textAnchor="middle">{step*i}</text>
        <text y="171" textAnchor="middle">{Number((step*i*1.6).toFixed(3))}</text>
      </g>)}
      <line x1={x} x2={x} y1="69" y2="139" className={s.span}/>
      {[69,139].map(h=><circle key={h} cx={x} cy={h} r="6" className={s.point}/>)}
      <text x="220" y="205" textAnchor="middle">Kilometres</text>
    </svg>
    <p>{c?miles+" miles ≈ "+km+" km":a+(b?" km":" miles")}</p>
    <button type="button" onClick={()=>change(1,1-b)}>Swap starting unit</button>
    <button type="button" aria-pressed={!!c} onClick={()=>change(2,1-c)}>Matching length</button>
  </div>;
}
