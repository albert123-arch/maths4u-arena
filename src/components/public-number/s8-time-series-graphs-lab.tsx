import type {ActivityProps} from "@/lib/public-activities";
import {traceSeries8,pairSeries8,quarterSeries8,seriesSegment8,seriesCompare8,type TimeSeries8Model} from "@/lib/public-s8-time-series-graphs-tools";
import s from "./curve-plane.module.css";

export default function TimeSeries8Lab({model,values:v,change}:ActivityProps<TimeSeries8Model>){
  const [sample,n,k,toggle,show]=v,trace=model==="s8SeriesTrace",paired=model==="s8SeriesPair";
  const record=traceSeries8[trace?sample-1:0],pair=pairSeries8[paired?sample-1:0];
  const axis=trace?record.time:paired?pair.time:"Quarter number";
  const unit=trace?record.unit:paired?pair.name:"Bookings";
  const x=trace?record.x:Array.from({length:paired?pair.a.length:12},(_,i)=>i+1);
  const values=trace?record.y.slice(0,show||n===5?6:5):paired?pair.a:quarterSeries8.slice(0,sample);
  const other=paired&&k?pair.b:[];
  const u=(t:number)=>47+370*(t-x[0])/(x[x.length-1]-x[0]);
  const step=trace?[6,5,12][sample-1]:paired?8:10;
  const y=(a:number)=>238-38*a/step;
  const marker=trace?seriesSegment8(v):null,compare=paired?seriesCompare8(v):null;
  const dots=(ys:number[])=>ys.map((z,i)=>u(x[i])+","+y(z)).join(" ");
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 450 320" aria-label={unit+" by "+axis+". "+values.map((z,i)=>x[i]+" gives "+z+(other.length?" and "+other[i]:"")).join(". ")}>
      <text x="46" y="25">{unit}</text>
      {[0,1,2,3,4,5].map(i=><g key={i}>
        <path d={"M47 "+y(step*i)+"h370"} className={s.grid}/>
        <text x="38" y={y(step*i)+6} textAnchor="end">{i*step}</text>
      </g>)}
      <path d="M47 44V238H417" className={s.axis}/>
      {x.map(t=><text key={t} x={u(t)} y="263" textAnchor="middle">{t}</text>)}
      <text x="225" y="299" textAnchor="middle">{axis}</text>
      {(!trace||!!toggle)&&<polyline points={dots(values)} className={s.line}/>}
      {values.map((z,i)=><circle key={i} cx={u(x[i])} cy={y(z)} r={model==="s8QuarterTrend"&&toggle&&i%4===n-1?8:5}
        className={model==="s8QuarterTrend"&&toggle&&i%4===n-1?s.point:s.partner}/>)}
      {other.length>0&&<><polyline points={dots(other)} className={s.other}/>
        {other.map((z,i)=><rect key={i} x={u(x[i])-4} y={y(z)-4} width="8" height="8" className={s.point}/>)}</>}
      {compare&&<path d={"M"+u(compare.n)+" 38V238"} className={s.guide}/>}
      {marker&&!!toggle&&<>
        <path d={"M47 "+y(marker.value)+"H"+u(marker.t)+"V238"} className={s.guide}/>
        <circle cx={u(marker.t)} cy={y(marker.value)} r="6" className={s.point}/>
      </>}
      {model==="s8QuarterTrend"&&sample<12&&<circle cx={u(sample+1)} cy={y(k)} r="7" className={s.span}/>}
    </svg>
    {trace&&marker&&<>
      <button type="button" aria-pressed={!!toggle} onClick={()=>change(3,1-toggle)}>Join points</button>
      <button type="button" onClick={()=>change(2,50)}>Halfway</button>
      <button type="button" aria-pressed={!!show} onClick={()=>change(4,1-show)}>Final reading</button>
      <p>{toggle?"Time "+marker.t+" · "+(k>0&&k<100?"estimate ":"recorded ")+marker.value:"Recorded points only"}</p>
      {!show&&n===5&&<p>Last segment selected. Both ends are visible.</p>}
    </>}
    {paired&&compare&&<>
      <p>A · solid circles{k?" · B · dashed line and squares":""}</p>
      <button type="button" aria-pressed={!!k} onClick={()=>change(2,1-k)}>Series B</button>
      <button type="button" aria-pressed={!!toggle} onClick={()=>change(3,1-toggle)}>Difference</button>
      <p>Period {compare.n} · A {compare.a}{k?" · B "+compare.b+(toggle?" · A − B = "+compare.diff:""):""}</p>
    </>}
    {model==="s8QuarterTrend"&&<>
      <button type="button" aria-pressed={!!toggle} onClick={()=>change(3,1-toggle)}>Matching quarters</button>
      <button type="button" disabled={sample===12} onClick={()=>change(0,sample+1)}>One more quarter</button>
      <p>{sample<12?"Open ring · forecast "+k:"All three years visible"}</p>
    </>}
    <p>{unit} · {values.join(", ")}{other.length?" · B "+other.join(", "):""}</p>
  </div>;
}
