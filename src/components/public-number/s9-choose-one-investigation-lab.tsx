import type {ActivityProps} from "@/lib/public-activities";
import {measures9,projects9,projectTrial9,type Investigation9Model} from "@/lib/public-s9-choose-one-investigation-tools";
import s from "./curve-plane.module.css";

export default function Investigation9Lab({values:v,change}:ActivityProps<Investigation9Model>){
  const [p,n,start,m,reveal]=v,{spec,samples}=projectTrial9(v);
  const top=Math.ceil(Math.max(...spec.rows.flat())/4)*4,step=336/n;
  return <div className={s.lab}>
    <p>Simulated data · {spec.title} · {spec.unit}</p>
    <svg viewBox="0 0 432 260" role="img" aria-label={samples.map(({data},i)=>spec.names[i]+" in "+spec.unit+" "+data.join(", ")).join(". ")}>
      {Array.from({length:5},(_,i)=><g key={i}>
        <text x="37" y={223-i*42} textAnchor="end">{top*i/4}</text>
        <path d={"M44 "+(218-i*42)+"H402"} className={s.grid}/>
      </g>)}
      {samples.map(({data},i)=><g key={i}>
        <text textAnchor="middle" x={123+i*178} y="26">{i?"B":"A"} · {spec.names[i]}</text>
        {data.map((d,j)=><g key={j} transform={"translate("+(55+step*(j+.5)+(i-1)*step*.34)+" 218)"}>
          <rect width={step*.32} y={-168*d/top} height={168*d/top} fill={i?"var(--copper)":"var(--jade)"} fillOpacity={i ? .45 : .84} stroke="currentColor"/>
          <text x={step*.16} y="25" textAnchor="middle" style={{fontSize:14}}>{i?"B":"A"}</text>
        </g>)}
      </g>)}
    </svg>
    {samples.map(({data,value},i)=><p key={i}>{spec.names[i]} · {data.join(", ")}{reveal?" · "+measures9[m-1]+" "+value+" "+spec.unit:""}</p>)}
    {!!reveal&&<p>Rounded to at most two decimal places</p>}
    <div>{projects9.map(({title},i)=><button key={title} type="button" onClick={()=>change(0,i+1)} aria-pressed={i+1===p}>{title}</button>)}</div>
    <button type="button" onClick={()=>change(2,start%6+1)}>Shift sample</button>
    <button type="button" onClick={()=>change(1,n===6?2:6)}>{n===6?"Pilot two":"All six"}</button>
    <div>{measures9.map((label,i)=><button type="button" key={label} aria-pressed={i+1===m} onClick={()=>change(3,i+1)}>{label}</button>)}</div>
    <button type="button" aria-pressed={!!reveal} onClick={()=>change(4,1-reveal)}>Compare samples</button>
  </div>;
}
