import type {ActivityProps} from "@/lib/public-activities";
import {conditions,draws,type StructuredModel} from "@/lib/public-structured-tools";
import s from "./structured-lab.module.css";

export default function StructuredLab({model,values,change}:ActivityProps<StructuredModel>){
  const [a,b,c,d]=values;
  if(model==="drawPairs"){
    const {labels,cells,n}=draws(values),p=Math.min(58,410/n),side=n*p;
    return <div className={s.lab}>
      <p>{conditions[d-1]} · {c?"with":"without"} replacement</p>
      <p>First draw ↓ · second draw →</p>
      <svg viewBox={"0 0 "+(side+68)+" "+(side+62)} role="img" aria-label={a+" red and "+b+" blue counters. "+conditions[d-1]+". "+(c?"Repetition allowed.":"Same counter twice excluded.")+" Dots show matching pairs."}>
        {labels.map((label,i)=><g key={label}>
          <text x="24" y={56+p*(i+.5)}>{label}</text>
          <text x={52+p*(i+.5)} y="33">{label}</text>
        </g>)}
        {cells.map(({x,y,possible,hit})=><g key={y*n+x} transform={"translate("+(52+p*x)+" "+(48+p*y)+")"}>
          <rect className={hit?s.hit:s.cell} x="1" y="1" width={p-2} height={p-2} rx="3"/>
          {hit&&<circle className={s.dot} cx={p/2} cy={p/2} r="7"/>}
          {!possible&&<path className={s.cross} d={"M10 10L"+(p-10)+" "+(p-10)+" M10 "+(p-10)+"L"+(p-10)+" 10"}/>}
        </g>)}
      </svg>
      <p>● matches · × impossible</p>
      <button type="button" aria-pressed={!!c} onClick={()=>change(2,1-c)}>{c?"Keep it out":"Put it back"}</button>
      <button type="button" onClick={()=>change(3,d%conditions.length+1)}>Next event</button>
    </div>;
  }
  const ticks=Array.from({length:37},(_,i)=>i);
  const timesA=ticks.filter(t=>t%a===0),timesB=ticks.filter(t=>t>=c&&(t-c)%b===0);
  return <div className={s.lab}>
    <p>A every {a} s from 0 · B every {b} s from {c}</p>
    <svg viewBox="0 0 520 226" role="img" aria-label={"Time in seconds. A pulses at "+timesA.join(", ")+". B pulses at "+timesB.join(", ")+". "}>
      <text x="21" y="57">A</text><text x="21" y="121">B</text>
      <path d="M58 50h432 M58 114h432 M58 149h432" className={s.axis}/>
      {ticks.map(t=><g key={t} transform={"translate("+(58+12*t)+" 0)"}>
        {t%6===0&&<text y="184">{t}</text>}
        <path className={s.axis} d={t%6===0?"M0 143v18":"M0 149v7"}/>
        {!!d&&timesA.includes(t)&&timesB.includes(t)&&<rect className={s.hit} x="-9" y="31" width="18" height="102" rx="8"/>}
        {timesA.includes(t)&&<circle cy="50" r="7.5" className={s.dot}/>}
        {timesB.includes(t)&&<path d="M0 104l9 10 -9 10 -9 -10Z" className={s.diamond}/>}
      </g>)}
      <text x="270" y="218">Time (s)</text>
    </svg>
    <button type="button" onClick={()=>change(2,c+1)} disabled={c===9}>Shift B by 1 s</button>
    <button type="button" aria-pressed={!!d} onClick={()=>change(3,1-d)}>{d?"Hide matches":"Show matches"}</button>
    <button type="button" onClick={()=>change(2,0)}>Start together</button>
  </div>;
}
