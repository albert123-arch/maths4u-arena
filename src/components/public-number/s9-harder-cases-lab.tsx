import type {ActivityProps} from "@/lib/public-activities";
import {supplyRows9,type ScaledRows9Model} from "@/lib/public-s9-harder-cases-tools";
import s from "./curve-plane.module.css";
export default function ScaledRows9Lab({values:v,change}:ActivityProps<ScaledRows9Model>){
  const {rows,totals,labels,report}=supplyRows9(v),k=358/Math.max(1,...totals);
  const label=labels[0]+" x = "+v[0]+" · "+labels[1]+" y = "+v[1];
  return <div className={s.lab}>
    <p>{label}</p>
    <svg viewBox="0 0 400 222" role="img" aria-label={label+". "+rows.map(([a,b])=>a+"x + "+b+"y").join(" and ")+(v[7]?". "+report:"")}>
      {rows.map(([a,b],i)=><g key={i} transform={"translate(20 "+(i*103+30)+")"}>
        <text x="0" y="0">{a}x + {b}y {v[7]?"= "+totals[i]:""}</text>
        {Array.from({length:a+b},(_,j)=>{
          const left=k*(Math.min(j,a)*v[0]+Math.max(0,j-a)*v[1]),w=k*v[j<a?0:1];
          return <g key={j}>
            <rect x={left} y="16" width={w} height="44" className={j<a?s.line:s.other}/>
            {w>16&&<text x={left+w/2} y="44" textAnchor="middle">{j<a?"x":"y"}</text>}
          </g>;
        })}
      </g>)}
    </svg>
    <button type="button" aria-pressed={!!v[7]} onClick={()=>change(7,1-v[7])}>Check totals</button>
    {!!v[7]&&<p>{report}</p>}
  </div>;
}
