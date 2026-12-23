import type {ActivityProps} from "@/lib/public-activities";
import {fiveReadings,spreadRows,type FractionAveragesModel} from "@/lib/public-s7-fraction-averages-tools";
import {value} from "@/lib/public-fractions-tools";
import s from "./curve-plane.module.css";

export default function FractionAveragesLab({model,values:v,change}:ActivityProps<FractionAveragesModel>){
  if(model==="s7FiveReadings"){
    const {total}=fiveReadings(v),bars=v.slice(0,5).map((n,i)=>({n,id:"ABCDE"[i]}));
    if(v[5])bars.sort((a,b)=>a.n-b.n);
    const y=212-total;
    return <div className={s.lab}>
      <p>Minutes · each small division is 1/12</p>
      <svg viewBox="0 0 390 278" role="img" aria-label={bars.map(({id,n})=>id+" "+value(n,12)).join(", ")+" minutes. Dashed line at the mean of "+value(total,60)+" minutes."}>
        {Array.from({length:31},(_,i)=><path key={i} d={"M12 "+(212-i*5)+"h358"} className={i%6?s.grid:s.axis}/>)}
        {bars.map(({n,id},i)=><g key={id} transform={"translate("+(47+i*72)+" 0)"}>
          <rect x="-20" y={212-n*5} width="40" height={n*5} fill={v[5]&&i===2?"var(--copper)":"var(--jade)"}/>
          <text textAnchor="middle" y="43">{value(n,12)}</text>
          <text textAnchor="middle" y="235">{id}</text>
        </g>)}
        <path d={"M12 "+y+"h358"} stroke="var(--page)" strokeWidth="5"/>
        <path d={"M12 "+y+"h358"} className={s.guide}/>
        <text x="195" textAnchor="middle" y="264">Dashed line · mean</text>
      </svg>
      <button type="button" onClick={()=>change(5,1-v[5])}>{v[5]?"Restore labels":"Order by time"}</button>
    </div>;
  }
  const rows=spreadRows(v);
  return <div className={s.lab}>
    <p>Number of trials at each time</p>
    <svg viewBox="0 0 376 200" role="img" aria-label={rows.map(r=>r.count+" trials at "+value(r.n,12)+" minutes").join(", ")}>
      {rows.map(({n,count},i)=><g key={n} transform={"translate(0 "+(i*56)+")"}>
        <text x="65" y="36" textAnchor="end">{value(n,12)}</text>
        <rect x="76" y="15" width={2.4*count} height="26" fill={i===1?"var(--jade)":"var(--copper)"}/>
        <text x={86+2.4*count} y="35">{count}</text>
      </g>)}
      <text x="189" textAnchor="middle" y="186">Time (min) and frequency</text>
    </svg>
    <button type="button" onClick={()=>change(3,1-v[3])}>{v[3]?"Hide products":"Show products"}</button>
    {!!v[3]&&<table><caption>Total time in twelfths</caption><thead><tr><th>Parts</th><th>Count</th><th>Product</th></tr></thead>
      <tbody>{rows.map(r=><tr key={r.n}><th scope="row">{r.n}</th><td>{r.count}</td><td>{r.count*r.n}</td></tr>)}</tbody></table>}
  </div>;
}
