import type {ActivityProps} from "@/lib/public-activities";
import {distanceRule,flow,journey,showRate,speedUnits,type RatesModel} from "@/lib/public-rates-tools";
import s from "./curve-plane.module.css";

function Bands({portions,label,y}:{portions:number[];label:string;y:number}){
  const sum=portions.reduce((t,n)=>t+n,0);
  return <g>
    <text x="24" y={y}>{label}</text>
    {portions.map((n,i)=>n>0&&<rect key={i} x={24+370*portions.slice(0,i).reduce((t,k)=>t+k,0)/sum} y={y+12}
      width={370*n/sum} height="33" fill={["var(--jade)","currentColor","var(--copper)"][i]} fillOpacity={i===1?.28:.72} stroke="currentColor"/>)}
  </g>;
}
export default function RatesLab({model,values:v,change}:ActivityProps<RatesModel>){
  const [a,b,c,d,e]=v;
  const toggle=(i:number,name:string)=><button type="button" aria-pressed={!!v[i]} onClick={()=>change(i,1-v[i])}>{name}</button>;
  if(model==="rateTriangle"){
    const {distance,speed,minutes}=distanceRule(v),labels=["Distance","Speed","Time"];
    const value=(i:number,n:number,u:string)=>a===i&&!d?"?":showRate(n)+" "+u;
    return <div className={s.lab}>
      {labels.map((t,i)=><button type="button" key={t} aria-pressed={a===i+1} onClick={()=>change(0,i+1)}>Find {t.toLowerCase()}</button>)}
      <svg viewBox="0 0 420 231" role="img" aria-label={"Find "+labels[a-1]+". Distance above speed and time in hours"}>
        <path className={s.axis} d="M16 211L210 13L404 211ZM113 112H307M210 112V211"/>
        <g fill="var(--jade)" opacity=".25"><path d={["M210 13L113 112H307Z","M113 112H210V211H16Z","M210 112H307L404 211H210Z"][a-1]}/></g>
        <text x="210" y="87" textAnchor="middle">Distance</text>
        <text x="135" y="175" textAnchor="middle">Speed</text>
        <text x="282" y="175" textAnchor="middle">Time (h)</text>
        <text x="210" y="175" textAnchor="middle">×</text>
      </svg>
      <p>{a===1?"First speed (km/h) · second time (min)":a===2?"First distance (km) · second time (min)":"First distance (km) · second speed (km/h)"}</p>
      <p>{value(1,distance,"km")} · {value(2,speed,"km/h")} · {value(3,minutes,"min")}</p>
      {toggle(3,"Reveal answer")}
    </div>;
  }
  if(model==="rateJourney"){
    const r=journey(v);
    return <div className={s.lab}>
      <svg viewBox="0 0 420 184" role="img" aria-label={b+" minutes, stop "+c+" minutes, then "+e+" minutes"}>
        <Bands portions={[b,c,e]} label={"Minutes · "+b+" + "+c+" + "+e+" = "+r.total} y={34}/>
        <Bands portions={[a,0,d]} label={"Kilometres · "+a+" + "+d+" = "+r.distance} y={119}/>
      </svg>
      <p>Leg speeds · {showRate(r.first)} and {showRate(r.last)} km/h</p>
      <button type="button" onClick={()=>change(2,0)}>Remove stop</button>
      <button type="button" disabled={c>175} onClick={()=>change(2,c+5)}>Add 5 min</button>
    </div>;
  }
  if(model==="rateFlow"){
    const {net,final,dry}=flow(v),top=Math.max(1,d,final),span=Math.max(1,c);
    const x=(t:number)=>63+325*t/span,y=(n:number)=>208-160*n/top;
    return <div className={s.lab}>
      <svg viewBox="0 0 432 265" role="img" aria-label={"Water volume starts at "+d+" litres and ends at "+final+" litres after "+c+" minutes"}>
        <path className={s.axis} d="M63 41V208H398"/>
        <text x="63" y="25">Litres</text>
        <text x="57" y="53" textAnchor="end">{top}</text><text x="53" y="224">0</text>
        <path className={s.line} d={"M63 "+y(d)+" L"+x(Math.min(c,dry??c))+" "+y(final)+"H"+x(c)}/>
        <circle className={s.point} cx={x(c)} cy={y(final)} r="6"/>
        <text x="389" y="232" textAnchor="end">{c} min</text>
      </svg>
      <p>{dry!==null&&dry<=c?"Empty at "+showRate(dry)+" min":net===0?"Steady volume":net>0?"Filling":"Draining"}</p>
      <button type="button" onClick={()=>change(1,a)}>Match the inlet</button>
      <button type="button" onClick={()=>change(1,0)}>Close the outlet</button>
    </div>;
  }
  const {metres,mps,kph}=speedUnits(v);
  return <div className={s.lab}>
    <p>{showRate(kph)} km/h · {showRate(mps)} m/s</p>
    <svg viewBox="0 0 420 155" role="img" aria-label={showRate(metres)+" metres at a constant speed for "+c+" seconds"}>
      <path className={s.axis} d="M24 72H396"/>
      {[0,.25,.5,.75,1].map(t=><circle key={t} cx={24+372*t} cy="72" r="5" className={s.dot}/>)}
      <text x="24" y="40">0 s</text>
      <text x="396" y="40" textAnchor="end">{c} s</text>
      <text x="210" y="121" textAnchor="middle">{showRate(metres)} m</text>
    </svg>
    {toggle(1,"Input in m/s")}
  </div>;
}
