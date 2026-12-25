import type {ActivityProps} from "@/lib/public-activities";
import {sizes9,shoes9,runs9,climate9,groupedTable9,centre9,showStat9 as fmt,type Grouped9Model} from "@/lib/public-s9-analysing-and-comparing-grouped-data-tools";
import s from "./curve-plane.module.css";

function Summary({data}:{data:number[]}){
  const p=centre9(data);
  return <p>Mean {fmt(p.mean)} · median {p.median} · range {p.range} · mode {p.modes.join(", ")||"none"}</p>;
}
export default function Grouped9Lab({model,values:v,change}:ActivityProps<Grouped9Model>){
  const [a,b,c,d,e,f]=v;
  if(model==="s9SizeSurvey"){
    const p=shoes9(v),w=444/p.rows.length;
    return <div className={s.lab}>
      <p>Ordered sizes · {p.sizes.map((x,i)=><span key={i}>{i?", ":""}{i===c-1?<strong>[{x}]</strong>:x}</span>)}</p>
      <svg viewBox="0 0 480 197" role="img" aria-label={"Size classes. "+p.rows.map(r=>r.lo+" to "+r.hi+" has "+r.f).join(", ")}>
        <path d="M16 164H464" className={s.axis}/>
        {p.rows.map((r,i)=><g key={i} transform={"translate("+(18+i*w)+" 164)"}>
          <rect y={-r.f*12} height={r.f*12} width={w-2} fill={r.lo<=p.sizes[c-1]&&p.sizes[c-1]<=r.hi?"var(--copper)":"var(--jade)"} fillOpacity=".65"/>
          <text x={w/2} textAnchor="middle" y={-r.f*12-7}>{r.f}</text>
          <text x={w/2} textAnchor="middle" y="22">{r.lo}</text>
        </g>)}
      </svg>
      <p>First size in each class · selected rank {c}</p>
      <button type="button" onClick={()=>change(0,a===54?sizes9[15]:54)}>{a===54?"Restore size":"Try an outlier"}</button>
      <button type="button" onClick={()=>change(1,b===4?2:b+1)}>Regroup</button>
      <button type="button" aria-pressed={!!d} onClick={()=>change(3,1-d)}>Compare means</button>
      <table><caption>Whole sizes · both limits included</caption>
        <thead><tr><th>Sizes</th><th>Count</th><th>Midpoint</th><th>Product</th></tr></thead>
        <tbody>{p.rows.map(r=><tr key={r.lo}><th scope="row">{r.lo}–{r.hi}</th><td>{r.f}</td><td>{r.mid}</td><td>{d?r.product:"?"}</td></tr>)}</tbody>
      </table>
      {!!d&&<><Summary data={p.sizes}/><p>Estimated mean {p.estimate}</p></>}
    </div>;
  }
  if(model==="s9MedianBand"){
    const p=groupedTable9(v);
    return <div className={s.lab}>
      <svg viewBox="0 0 472 242" role="img" aria-label={"One possible sample. Frequencies "+v.slice(0,4).join(", ")+". Each value is "+e+" above its class start."}>
        <path d="M30 195H442" className={s.axis}/>
        {[0,1,2,3,4].map(i=><g key={i}>
          <path className={s.guide} d={"M"+(30+i*103)+" 9V203"}/>
          <text x={30+i*103} y="224" textAnchor="middle">{10*i}</text>
        </g>)}
        {p.rows.map((r,i)=>Array.from({length:r.f},(_,j)=>
          <circle key={i+"-"+j} cx={30+103*i+10.3*e} cy={186-12*j} r="5.8" className={p.positions.includes(r.cumulative-r.f+j+1)?s.point:s.partner}/>))}
      </svg>
      <p>Example values · central {p.positions.length===1?"rank":"ranks"} {p.positions.join(" and ")}</p>
      <button type="button" onClick={()=>change(4,e===0?9:0)}>Move within groups</button>
      <button type="button" onClick={()=>change(4,5)}>Use midpoints</button>
      <button type="button" aria-pressed={!!f} onClick={()=>change(5,1-f)}>Show totals</button>
      <table><caption>Intervals · lower end included, upper excluded</caption>
        <thead><tr><th>Class</th><th>Count</th><th>So far</th><th>Product</th></tr></thead>
        <tbody>{p.rows.map((r,i)=><tr key={i}><th scope="row">{"ABCD"[i]} [{10*i}, {10*(i+1)})</th><td>{r.f}</td><td>{f?r.cumulative:"?"}</td><td>{f?r.product:"?"}</td></tr>)}</tbody>
      </table>
      {!!f&&<><p>Total {p.n} · midpoint sum {p.weighted} · estimate {fmt(p.estimate)}</p>
        <p>Example mean {fmt(p.actual.mean)} · median {p.actual.median}</p></>}
    </div>;
  }
  const runs=a===1,sets=runs?runs9:climate9,idx=Math.min(b,sets[0].length)-1;
  return <div className={s.lab}>
    <p>{runs?"Ordered finish times (s)":"Monthly temperature (°C)"} · {runs?"rank":"month"} {idx+1}</p>
    <svg viewBox="0 0 480 236" role="img" aria-label={sets.map((xs,i)=>"AB"[i]+": "+xs.join(", ")).join(". ")}>
      {runs?<>
        {[0,1].map(i=><g key={i}>
          <text x="16" y={86+94*i}>{"AB"[i]}</text>
          <path d={"M40 "+(89+i*94)+"h420"} className={s.axis}/>
          {sets[i].map((x,j)=><circle key={j} cx={50+40*(x-9)} cy={74+94*i-20*sets[i].slice(0,j).filter(y=>y===x).length} r="8" className={j===idx?s.point:s.partner}/>)}
        </g>)}
        {Array.from({length:11},(_,i)=><text key={i} x={50+40*i} y="212" textAnchor="middle">{9+i}</text>)}
      </>:<>
        {[0,5,10,15,20,25].map(y=><g key={y}><text x="29" y={200-7*y} textAnchor="end">{y}</text><path d={"M37 "+(194-7*y)+"H467"} className={s.grid}/></g>)}
        {sets[0].map((_,j)=><text key={j} textAnchor="middle" x={43+37*j} y="220">{j+1}</text>)}
        {sets.map((xs,i)=><g key={i}>
          <polyline points={xs.map((x,j)=>(43+37*j)+","+(194-7*x)).join(" ")} className={i?s.other:s.line}/>
          <circle cx={43+37*idx} cy={194-7*xs[idx]} r="5" className={i?s.point:s.partner}/>
        </g>)}
      </>}
    </svg>
    <p>A {runs?"":"(solid) "}{sets[0][idx]} · B {runs?"":"(dashed) "}{sets[1][idx]}</p>
    <button type="button" onClick={()=>change(0,3-a)}>{runs?"Show temperatures":"Show finish times"}</button>
    <button type="button" aria-pressed={!!c} onClick={()=>change(2,1-c)}>Show summaries</button>
    {sets.map((xs,i)=><div key={i}><p>{"AB"[i]} · {xs.join(", ")}</p>{!!c&&<Summary data={xs}/>}</div>)}
  </div>;
}
