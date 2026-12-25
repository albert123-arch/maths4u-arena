import type {ActivityProps} from "@/lib/public-activities";
import {statsPair8,statNum8,weightedData8,type UsingStats8Model} from "@/lib/public-s8-using-statistics-tools";
import s from "./curve-plane.module.css";

export default function UsingStats8Lab({model,values:v,change}:ActivityProps<UsingStats8Model>){
  if(model==="s8WeightGroups"){
    const data=weightedData8(v);
    return <div className={s.lab}>
      <svg role="img" viewBox="0 0 430 260" aria-label={"Scores one to five with frequencies "+v.slice(0,5).join(", ")}>
        <path d="M27 207H408" className={s.axis}/>
        {v.slice(0,5).map((n,i)=><g key={i}>
          {Array.from({length:n},(_,j)=><circle key={j} cx={64+i*76} cy={195-j*19} r="8" className={s.partner}/>)}
          <text x={64+i*76} y="231" textAnchor="middle">{i+1}</text>
        </g>)}
      </svg>
      <table><caption>Number of observations at each score</caption>
        <thead><tr><th>Score</th><th>Frequency</th>{!!v[5]&&<th>Product</th>}</tr></thead>
        <tbody>{v.slice(0,5).map((f,i)=><tr key={i}><th scope="row">{i+1}</th><td>{f}</td>{!!v[5]&&<td>{f*(i+1)}</td>}</tr>)}</tbody>
      </table>
      <button type="button" aria-pressed={!!v[5]} onClick={()=>change(5,1-v[5])}>Products</button>
      <button type="button" aria-pressed={!!v[6]} onClick={()=>change(6,1-v[6])}>Full list</button>
      {!!v[6]&&<p>{data.ordered.join(", ")}</p>}
    </div>;
  }
  const sets=statsPair8(v),step=Math.ceil(Math.max(...sets.map(p=>p.ordered.at(-1)!))/5),x=(n:number)=>49+360*n/(5*step);
  return <div className={s.lab}>
    {sets.map((p,i)=><p key={i}>{"AB"[i]} · {p.ordered.join(", ")}</p>)}
    <svg role="img" viewBox="0 0 450 250" aria-label={"Dot plots on the same scale. "+sets.map((p,i)=>"AB"[i]+" "+p.ordered.join(", ")).join(". ")}>
      {sets.map(({ordered,mean,median},i)=>{
        const y=91+111*i;
        return <g key={i}>
          <text x="14" y={y-20}>{"AB"[i]}</text>
          <path d={"M49 "+y+"H409"} className={s.grid}/>
          {!!v[4]&&<line x1={x(ordered[0])} x2={x(ordered.at(-1)!)} y1={y} y2={y} className={s.span}/>}
          {ordered.map((n,j)=><circle key={j} cx={x(n)} cy={y-14-(j-ordered.indexOf(n))*17} r={Math.min(7,30/step)} className={s.partner}/>)}
          {!!v[3]&&<>
            <path d={"M"+x(mean)+" "+(y-80)+"v77"} className={s.span}/>
            <path d={"M"+x(median)+" "+(y-80)+"v77"} className={s.guide}/>
          </>}
        </g>;
      })}
      {[0,1,2,3,4,5].map(i=><text key={i} x={x(i*step)} y="231" textAnchor="middle">{i*step}</text>)}
    </svg>
    <button type="button" aria-pressed={!!v[3]} onClick={()=>change(3,1-v[3])}>Centres</button>
    <button type="button" aria-pressed={!!v[4]} onClick={()=>change(4,1-v[4])}>Ranges</button>
    <button type="button" onClick={()=>change(2,v[2]?0:12)}>{v[2]?"Restore maximum":"Raise maximum"}</button>
    {!!v[3]&&<p>Mean · solid line · median · dashed line</p>}
    {sets.map((p,i)=>(!!v[3]||!!v[4])&&<p key={i}>{"AB"[i]}{v[3]?" · mean "+statNum8(p.mean)+" · median "+p.median:""}{v[4]?" · range "+p.range:""}</p>)}
  </div>;
}
