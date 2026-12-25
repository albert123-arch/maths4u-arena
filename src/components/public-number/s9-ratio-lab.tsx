import type {ActivityProps} from "@/lib/public-activities";
import {compareRates9,type Ratio9Model} from "@/lib/public-s9-ratio-tools";
import s from "./curve-plane.module.css";
export default function Ratio9Lab({values:v,change}:ActivityProps<Ratio9Model>){
  const totals=[v[0]+v[1],v[2]+v[3]];
  const labels=totals.map((n,i)=>(i?"B":"A")+" · "+v[2*i]+" successes in "+n);
  return <div className={s.lab}>
    <svg viewBox="0 0 410 226" role="img" aria-label={labels.join(". ")+(v[4]?". Equal length totals.":". Common count scale.")}>
      {totals.map((total,i)=>{
        const unit=360/(v[4]?total:Math.max(...totals)),w=unit*v[2*i],r=unit*v[2*i+1];
        return <g key={i} transform={"translate(24 "+(i*108+26)+")"}>
          <text y="0">{labels[i]}</text>
          <rect x="0" y="16" width={w} height="40" className={s.line}/>
          {r>0&&<rect x={w} y="16" width={r} height="40" className={s.other}/>}
          {v[4]?Array.from({length:11},(_,j)=><path key={j} d={"M"+36*j+" 16v50"} className={s.grid}/>):null}
        </g>;
      })}
    </svg>
    {["Counts","Proportions"].map((name,i)=><button type="button" key={i} aria-pressed={v[4]===i} onClick={()=>change(4,i)}>{name}</button>)}
    <button type="button" aria-pressed={!!v[5]} onClick={()=>change(5,1-v[5])}>Check rates</button>
    {!!v[5]&&<p>{compareRates9(v).report}</p>}
  </div>;
}
