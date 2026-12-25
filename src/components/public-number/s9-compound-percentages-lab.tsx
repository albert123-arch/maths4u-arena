import type {ActivityProps} from "@/lib/public-activities";
import {periods9,repeated9,type Compound9Model} from "@/lib/public-s9-compound-percentages-tools";
import s from "./curve-plane.module.css";

export default function Compound9Lab({values:v,change}:ActivityProps<Compound9Model>){
  const {rows,total,second,m,multiplier,report,hit}=repeated9(v);
  const n=v[2],top=Math.max(...rows.flatMap(r=>[r.a,r.b]));
  const x=(i:number)=>24+310*i/n,y=(a:number)=>185-155*a/top;
  const curve=(k:"a"|"b")=>rows.map(r=>x(r.i)+","+y(r[k])).join(" ");
  return <div className={s.lab}>
    <p>Solid A · {m*n} steps at × {Number(multiplier.toFixed(6))}</p>
    <p>Dashed · {v[5]?(v[5]===1?"simple B":"compound B"):"target "+v[6]}</p>
    <svg viewBox="0 0 360 230" role="img" aria-label={"Change over "+n+" periods starting at "+v[0]+(v[7]?". "+report:"")}>
      <path d="M24 24V185H338" className={s.axis}/>
      <text x="24" y="18">{Math.ceil(top)}</text>
      <polyline points={curve("b")} className={s.other}/>
      <polyline points={curve("a")} className={s.line}/>
      {rows.map(({a,i})=><circle key={i} cx={x(i)} cy={y(a)} r="4" className={s.partner}/>)}
      <text x="20" y="210">0</text>
      <text x="180" y="215" textAnchor="middle">Complete periods</text>
      <text x="335" y="210" textAnchor="end">{n}</text>
    </svg>
    {periods9.map((k,j)=><button key={k} type="button" aria-pressed={v[3]===j+1} onClick={()=>change(3,j+1)}>{["Annual","Half-yearly","Quarterly","Monthly"][j]}</button>)}
    <div><button type="button" disabled={n<=1} onClick={()=>change(2,n-1)}>Previous period</button>
      <button type="button" disabled={n>=30} onClick={()=>change(2,n+1)}>Next period</button></div>
    <button type="button" aria-pressed={!!v[7]} onClick={()=>change(7,1-v[7])}>Show totals</button>
    {!!v[7]&&<>
      <p>{report}</p>
      {v[5]===0?<p>{hit===undefined?"Target not yet reached":"First complete period at or beyond target · "+hit}</p>:<p>Gap between displayed totals · {Math.abs(total-second).toFixed(2)}</p>}
    </>}
  </div>;
}
