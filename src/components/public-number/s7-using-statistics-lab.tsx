import type {ActivityProps} from "@/lib/public-activities";
import {sampleReadings,diceTable,type UsingStatisticsModel} from "@/lib/public-s7-using-statistics-tools";
import s from "./curve-plane.module.css";

export default function UsingStatisticsLab({model,values:v,change}:ActivityProps<UsingStatisticsModel>){
  const [n,x,show,mark]=v;
  if(model==="s7DiceStats"){
    const r=diceTable(v);
    return <div className={s.lab}>
      <p>Recorded sums · {r.sample.join(", ")}</p>
      <svg viewBox="0 0 360 224" role="img" aria-label={"Counts of sums from two to twelve · "+r.rows.map(p=>p[1]).join(", ")}>
        {Array.from({length:6},(_,i)=><g key={i}>
          <text x="22" y={190-32*i} textAnchor="end">{i}</text><path d={"M28 "+(184-i*32)+"h323"} className={i?s.grid:s.axis}/>
        </g>)}
        {r.rows.map(([sum,f],i)=><g key={sum}>
          <rect x={36+i*29} y={184-f*32} width="20" height={32*f} fill={sum===x?"var(--copper)":"var(--jade)"}/>
          <text x={46+i*29} y="209" textAnchor="middle">{sum}</text>
        </g>)}
      </svg>
      <p>Sum {x} · observed {r.hit[1]} times</p>
      <button type="button" onClick={()=>change(0,n===20?10:20)}>{n===20?"First ten":"All twenty"}</button>
      <button type="button" onClick={()=>change(2,1-show)}>{show?"Hide pairs":"Count pairs"}</button>
      {show===1&&<table><caption>Trials and possible ordered pairs</caption>
        <thead><tr><th>Sum</th><th>Observed</th><th>Pairs</th></tr></thead>
        <tbody>{r.rows.map(([s,f,p])=><tr key={s}><th scope="row">{s}</th><td>{f}</td><td>{p}</td></tr>)}</tbody>
      </table>}
    </div>;
  }
  const r=sampleReadings(v),max=Math.max(10,Math.ceil(r.ordered.at(-1)!/5)*5),X=(a:number)=>24+310*a/max;
  const dots=r.ordered.map((a,i)=>[a,i-r.ordered.indexOf(a)]);
  return <div className={s.lab}>
    <p>Readings · {r.raw.join(", ")}</p>
    {show===1&&<p>In order · {r.ordered.join(", ")}</p>}
    <svg viewBox="0 0 360 203" role="img" aria-label={"Dot plot of "+r.ordered.join(", ")+(mark?". Mean "+Number(r.mean.toFixed(2))+", median "+r.median:"")}>
      <path d="M24 163H334" className={s.axis}/>
      {Array.from({length:6},(_,i)=><text key={i} textAnchor="middle" x={X(max*i/5)} y="189">{max*i/5}</text>)}
      {dots.map(([a,i],j)=><circle key={j} cx={X(a)} cy={147-i*23} r={Math.min(9,135/max)} fill="var(--jade)"/>)}
      {mark===1&&<>
        <line x1={X(r.mean)} x2={X(r.mean)} y1="20" y2="163" className={s.span}/>
        <path d={"M"+X(r.median)+" 20V163"} className={s.guide}/>
      </>}
    </svg>
    {mark===1&&<p>Solid · mean {Number(r.mean.toFixed(2))} · dashed · median {r.median}</p>}
    <button type="button" onClick={()=>change(2,1-show)}>{show?"Hide order":"Put in order"}</button>
    <button type="button" onClick={()=>change(3,1-mark)}>{mark?"Hide centre":"Mark centre"}</button>
    <button type="button" onClick={()=>change(1,x?0:10)}>{x?"Restore last value":"Add ten to last"}</button>
  </div>;
}
