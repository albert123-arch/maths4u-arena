import type {ActivityProps} from "@/lib/public-activities";
import {bookDraw9,journeyTrial9,pilotLabels9,pilotMinutes9,shelfModes9,type DataSampling9Model} from "@/lib/public-s9-data-collection-and-sampling-tools";
import s from "./curve-plane.module.css";

export default function DataSampling9Lab({model,values:v,change}:ActivityProps<DataSampling9Model>){
  const [mode,k,n,show]=v;
  if(model==="s9ReadingList"){
    const t=bookDraw9(v);
    return <div className={s.lab}>
      <p>{shelfModes9[mode-1]} · {5*k} titles</p>
      <svg viewBox="0 0 432 288" role="img" aria-label={"Selected IDs "+t.picked.join(", ")+". IDs 1 to 36 fiction. 37 to 60 information."}>
        {Array.from({length:60},(_,i)=>{
          const used=t.picked.includes(i+1);
          return <g key={i} transform={"translate("+(7+i%10*42)+" "+(5+Math.floor(i/10)*46)+")"}>
            <rect width="37" height="40" fill={i<36?"var(--jade)":"var(--copper)"} fillOpacity={used ? .44 : .08} stroke="currentColor" strokeWidth={used?2.5:.5}/>
            <text x="18" y="26" textAnchor="middle">{i+1}</text>
            {used&&<path d="M8 33H29" className={s.axis}/>}
          </g>;
        })}
      </svg>
      <p>Fiction 1–36 · Information 37–60</p>
      {!!show&&<p>Draw order · {t.picked.join(", ")}</p>}
      {shelfModes9.map((name,i)=><button type="button" key={name} aria-pressed={mode===i+1} onClick={()=>change(0,i+1)}>{name}</button>)}
      <button type="button" disabled={mode===1} onClick={()=>change(2,n%24+1)}>Next draw</button>
      <button type="button" aria-pressed={!!show} onClick={()=>change(3,1-show)}>Selected IDs</button>
    </div>;
  }
  const r=journeyTrial9(v),hi=mode===1?"≤":"<",lo=mode===2?"<":"≤";
  const headings=["0 ≤ t "+hi+" "+k,k+" "+lo+" t "+hi+" "+2*k,2*k+" "+lo+" t"];
  return <div className={s.lab}>
    <p>{pilotLabels9[mode-1]} · minutes</p>
    <svg viewBox="0 0 454 374" role="img" aria-label={headings.join(", ")+". Minutes and matching box counts "+pilotMinutes9.map((t,i)=>t+" has "+r.groups[i].filter(Boolean).length).join(", ")}>
      {headings.map((h,j)=><text key={h} textAnchor="middle" x={118+j*130} y="21" style={{fontSize:16}}>{h}</text>)}
      {r.groups.map((row,i)=><g key={i} transform={"translate(0 "+(45+27*i)+")"}>
        <text y="5" x="27" textAnchor="middle">{pilotMinutes9[i]}</text>
        {row.map((yes,j)=><g key={j} transform={"translate("+(118+j*130)+" 0)"}>
          <rect x="-10" y="-10" width="20" height="20" fill="none" stroke="currentColor"/>
          {yes&&<path d="M-6 0l4 6 9-13" className={s.line}/>}
        </g>)}
        {row.filter(Boolean).length!==1&&<text x="427" y="6">!</text>}
      </g>)}
    </svg>
    {!!n&&<p>Ticks by column · {r.totals.join(" · ")}</p>}
    <button type="button" onClick={()=>change(0,mode%3+1)}>Try next draft</button>
    <button type="button" aria-pressed={!!n} onClick={()=>change(2,1-n)}>Show frequencies</button>
  </div>;
}
