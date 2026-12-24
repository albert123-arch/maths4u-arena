import type {ActivityProps} from "@/lib/public-activities";
import {pictureScale,posterFigures,type PostersModel} from "@/lib/public-s7-infographics-tools";
import s from "./curve-plane.module.css";

export default function PostersLab({model,values:v,change}:ActivityProps<PostersModel>){
  const [a,b,c,d]=v;
  if(model==="s7IconScale"){
    const p=pictureScale(v),cols=c?b:1;
    return <div className={s.lab}>
      <svg viewBox="0 0 360 245" role="img" aria-label={"Counts "+a+" and "+p.second+". First picture one square, second "+cols+" across and "+b+" high."}>
        <rect x="60" y="166" width="38" height="38" fill="var(--jade)"/>
        {Array.from({length:p.areaFactor},(_,i)=><rect key={i} x={244-20*cols+40*(i%cols)} y={166-Math.floor(i/cols)*40} width="38" height="38" fill="var(--copper)"/>)}
        <path d="M12 206H350" className={s.axis}/>
        <text x="79" y="231" textAnchor="middle">{a}</text><text x="244" y="231" textAnchor="middle">{p.second}</text>
      </svg>
      <button type="button" onClick={()=>change(2,1-c)}>{c?"Keep width fixed":"Scale both sides"}</button>
    </div>;
  }
  const {caption,values,data,unit,peak}=posterFigures(v);
  return <div className={s.lab}>
    <p><strong>{caption} · {unit}</strong></p>
    <svg viewBox="0 0 360 178" role="img" aria-label={caption+" in "+unit+". "+data.labels.map((l,i)=>l+" "+values[i]).join(", ")}>
      {values.map((n,i)=><g key={i}>
        <text x="76" textAnchor="end" y={36+i*55}>{data.labels[i]}</text>
        <rect x="86" y={14+i*55} width={210*n/peak} height="32" fill={n===peak?"var(--copper)":"var(--jade)"}/>
        <text x="350" y={36+i*55} textAnchor="end">{n}</text>
      </g>)}
      <path d="M86 6V165" className={s.axis}/>
    </svg>
    <p>Illustrative data · {c?data.source:"source missing"}</p>
    {d===1&&<table><caption>Evidence for each label</caption><thead><tr><th>Group</th><th>Count</th><th>Whole</th></tr></thead>
      <tbody>{data.labels.map((l,i)=><tr key={i}><th scope="row">{l}</th><td>{data.counts[i]}</td><td>{data.bases[i]}</td></tr>)}</tbody>
    </table>}
    <button type="button" onClick={()=>change(1,1-b)}>{b?"Show counts":"Show rates"}</button>
    <button type="button" onClick={()=>change(2,1-c)}>{c?"Hide source":"Add source"}</button>
    <button type="button" onClick={()=>change(3,1-d)}>{d?"Hide evidence":"Show evidence"}</button>
  </div>;
}
