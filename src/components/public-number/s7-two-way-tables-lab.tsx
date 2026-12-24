import type {ActivityProps} from "@/lib/public-activities";
import {barReadings,travelCells,type TwoWayTablesModel} from "@/lib/public-s7-two-way-tables-tools";
import s from "./curve-plane.module.css";

export default function TwoWayTablesLab({model,values:v,change}:ActivityProps<TwoWayTablesModel>){
  const [,,,,hide,step,ordered]=v;
  if(model==="s7BarScale"){
    const r=barReadings(v);
    return <div className={s.lab}>
      <svg viewBox="0 0 360 293" role="img" aria-label={"Steps of "+step+". A to E counts "+r.data.join(", ")}>
        {Array.from({length:13},(_,i)=><g key={i}>
          <line x1="44" x2="350" y1={259-i*20} y2={259-i*20} className={i?s.grid:s.axis}/>
          <text x="39" y={264-i*20} textAnchor="end">{i*step}</text>
        </g>)}
        {r.data.map((n,i)=><g key={i}>
          <rect x={56+60*i} y={259-v[i]*20} width="38" height={20*v[i]} fill="var(--jade)"/>
          <text x={75+60*i} y="283" textAnchor="middle">{"ABCDE"[i]}</text>
        </g>)}
      </svg>
      <p>One step · {step}</p>
      {ordered===1&&<p>In order · {r.ordered.join(", ")}</p>}
      <button type="button" onClick={()=>change(6,1-ordered)}>{ordered?"Hide ordered values":"Order the values"}</button>
      <button type="button" onClick={()=>change(5,step===10?1:step+1)}>{step===10?"Unit steps":"Increase scale step"}</button>
    </div>;
  }
  const {data,rows,cols,masked}=travelCells(v);
  return <div className={s.lab}>
    <table><caption>Team and travel · pupil counts</caption>
      <thead><tr><th scope="col">{step?"Trip":"Team"}</th>{cols.map(c=><th scope="col" key={c}>{c}</th>)}</tr></thead>
      <tbody>{data.map((r,i)=><tr key={rows[i]}><th scope="row">{rows[i]}</th>
        {r.map((n,j)=><td key={cols[j]}>{masked(i,j)?<strong aria-label="Hidden count">?</strong>:n}</td>)}
      </tr>)}</tbody>
    </table>
    <svg viewBox="0 0 360 136" role="img" aria-label={"Row totals · "+rows[0]+" "+data[0][2]+", "+rows[1]+" "+data[1][2]}>
      {data.slice(0,2).map((row,i)=><g key={i}>
        <text x="64" y={40+50*i} textAnchor="end">{rows[i]}</text>
        <rect x="74" y={19+50*i} width={row[2]*228/Math.max(1,data[0][2],data[1][2])} height="30" fill={i?"var(--copper)":"var(--jade)"}/>
        <text x="352" y={40+50*i} textAnchor="end">{row[2]}</text>
      </g>)}
      <text x="180" y="128" textAnchor="middle">Row totals</text>
    </svg>
    <button type="button" onClick={()=>change(4,hide?0:1)}>{hide?"Reveal count":"Hide first count"}</button>
    <button type="button" onClick={()=>change(4,hide%4+1)}>Hide next count</button>
    <button type="button" onClick={()=>change(5,1-step)}>Swap rows and columns</button>
  </div>;
}
