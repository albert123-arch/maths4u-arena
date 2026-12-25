import type {ActivityProps} from "@/lib/public-activities";
import {reduceRows9,type RowOps9Model} from "@/lib/public-s9-solving-simultaneous-equations-algebraically-tools";
import {planeLine9} from "@/lib/public-s9-deducing-equations-from-graphs-tools";
import s from "./curve-plane.module.css";

export default function RowOps9Lab({values:v,change}:ActivityProps<RowOps9Model>){
  const {top,bottom,total,report}=reduceRows9(v);
  const label="A · "+planeLine9(v[0],v[1],v[2]).equation+"   B · "+planeLine9(v[3],v[4],v[5]).equation;
  const op=v[8]?"−":"+";
  return <div className={s.lab}>
    <p>{label}</p>
    <svg viewBox="0 0 410 235" role="img" aria-label={label+". Scaled columns x, y and total. "+top.join(", ")+" "+op+" "+bottom.join(", ")+(v[9]?". "+report:"")}>
      {["x","y","Total"].map((name,i)=><g key={name}>
        <text x={135+100*i} y="27" textAnchor="middle">{name}</text>
        <rect x={92+100*i} y="40" width="86" height="177" rx="10" className={v[9]&&i<2&&!total[i]?s.line:s.grid}/>
      </g>)}
      {[top,bottom,total].map((row,i)=><g key={i} transform={"translate(0 "+(76+i*59)+")"}>
        <text x="14" y="0">{[v[6]+"A",op+" "+v[7]+"B","Result"][i]}</text>
        {row.map((n,j)=><text key={j} textAnchor="middle" x={135+j*100} y="0">{i===2&&!v[9]?"?":n}</text>)}
      </g>)}
      <path d="M10 155H393" className={s.axis}/>
    </svg>
    <button type="button" aria-pressed={!v[8]} onClick={()=>change(8,0)}>Add rows</button>
    <button type="button" aria-pressed={!!v[8]} onClick={()=>change(8,1)}>Subtract rows</button>
    <button type="button" aria-pressed={!!v[9]} onClick={()=>change(9,1-v[9])}>Reveal row</button>
    {!!v[9]&&<p>{report}</p>}
  </div>;
}
