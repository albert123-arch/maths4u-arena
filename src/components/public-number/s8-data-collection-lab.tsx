import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {fieldList,kinds,observed,pilotForms,pilotGroups,timingTrial,traffic,wordCounts,type PlanCollectionModel} from "@/lib/public-s8-data-collection-tools";

export default function PlanCollectionLab({model,values:v,change}:ActivityProps<PlanCollectionModel>){
  const [a,b,c,d]=v;
  if(model==="s8Fields"){
    const [name,sample]=fieldList[a-1];
    return <div className={s.lab}>
      <svg role="img" viewBox="0 0 368 122" aria-label={name+" recorded as "+sample}>
        <rect x="10" y="8" width="348" height="106" className={s.axis} rx="7"/>
        <text x="184" y="43" textAnchor="middle">{name}</text>
        <text x="184" y="88" textAnchor="middle" style={{fontSize:27,fill:"var(--jade)"}}>{sample}</text>
      </svg>
      {kinds.map((k,i)=><button key={k} type="button" onClick={()=>change(1,i+1)} aria-pressed={b===i+1}>{k}</button>)}
      <div><button type="button" onClick={()=>change(0,a%fieldList.length+1)}>Next field</button></div>
    </div>;
  }
  if(model==="s8PilotForm"){
    const [question,options]=pilotForms[a-1],hits=pilotGroups(v);
    return <div className={s.lab}>
      <p>{question}</p>
      <svg role="img" viewBox="0 0 400 108" aria-label={options+(a>=4?". "+b+" days, "+hits.filter(Boolean).length+" matches.":"")}>
        {options.split(" · ").map((t,i,all)=>{
          const x=200+(i-(all.length-1)/2)*130,hit=a>=4&&hits[i];
          return <g key={i}>
            <rect x={x-61} y="12" width="122" height="55" rx="5" className={hit?s.line:s.axis}/>
            <text x={x} y="46" textAnchor="middle">{t}</text>
            {hit&&<text x={x} y="94" textAnchor="middle">Fits</text>}
          </g>;
        })}
      </svg>
      <button type="button" onClick={()=>change(0,a%6+1)}>Change draft</button>
      {a>=4&&<div>{Array.from({length:8},(_,i)=><button key={i} type="button" aria-pressed={b===i} onClick={()=>change(1,i)}>{i} d</button>)}</div>}
    </div>;
  }
  if(model==="s8SamplePlan"){
    return <div className={s.lab}>
      <svg role="img" viewBox="0 0 405 202" aria-label={"A selected "+c+" from "+a+". B selected "+d+" from "+b+"."}>
        {[a,b].map((n,j)=>{
          const picked=v[j+2];
          return <g key={j} transform={"translate(15 "+(96*j+5)+")"}>
            <text x="3" y="24">{"AB"[j]+" · "+picked+" of "+n+(picked>n?" · too many":"")}</text>
            <rect x="2" y="37" width="368" height="30" className={s.axis}/>
            <rect x="2" y="37" width={368*Math.min(1,picked/n)} height="30" fill={j?"var(--copper)":"var(--jade)"}/>
            {[1,2,3].map(i=><path key={i} d={"M"+(2+92*i)+" 32v40"} className={s.guide}/>)}
          </g>;
        })}
      </svg>
      <p>Each bar represents a whole group.</p>
      <button type="button" disabled={d>a} onClick={()=>change(2,d)}>Match the count in B</button>
    </div>;
  }
  if(model==="s8PilotClock"){
    const {times,done}=timingTrial(v);
    return <div className={s.lab}>
      <svg role="img" viewBox="0 0 382 286" aria-label={"Times "+times.join(", ")+" seconds. "+done+" within "+a+" seconds."}>
        {times.map((t,i)=><g key={i} transform={"translate(14 "+(20+i*32)+")"}>
          <text x="0" y="14">{i+1}</text>
          <rect x="25" y="0" width={t*3.6} height="18" fill={t<=a?"var(--jade)":"var(--copper)"}/>
          <text x="359" textAnchor="end" y="15">{t} s</text>
        </g>)}
        <path className={s.guide} d={"M"+(39+a*3.6)+" 6V279"}/>
      </svg>
      <p>Dashed line · {a} seconds, including the endpoint</p>
      <button type="button" onClick={()=>change(1,b===0?5:0)}>{b===0?"Save five seconds":"Restore times"}</button>
    </div>;
  }
  const {ids}=observed(v);
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 392 228" aria-label={(a?"Sentence lengths in words · ":"Traffic · ")+(a?wordCounts:traffic).join(", ")+". Selected positions "+ids.join(", ")}>
      {traffic.map((f,i)=><g key={i} transform={"translate("+(i%4*96+7)+" "+(Math.floor(i/4)*74+4)+")"}>
        <rect x="0" y="0" width="87" height="64" className={ids.includes(i+1)?s.line:s.grid}/>
        <text x="43" y="24" textAnchor="middle">{"#"+(i+1)}</text>
        <text x="43" y="51" textAnchor="middle">{a?wordCounts[i]:f}</text>
      </g>)}
    </svg>
    <p>{a?"Words per sentence":"Vehicle category"} · positions {ids.join(", ")}</p>
    <button type="button" onClick={()=>change(3,d===12?1:d+1)}>{d===12?"First record":"Raise limit"}</button>
    <button type="button" onClick={()=>change(1,b%12+1)}>Shift start</button>
  </div>;
}
