import type {ActivityProps} from "@/lib/public-activities";
import {actions,stampCheck,type SymmetryReviewModel} from "@/lib/public-symmetry-review-tools";
import s from "./curve-plane.module.css";

export default function SymmetryReviewLab({values:v,change}:ActivityProps<SymmetryReviewModel>){
  const [id,op,mark]=v,{cells,next}=stampCheck(v);
  const coords=(a:number[])=>a.map(i=>"(row "+(1+Math.floor(i/5))+", column "+(i%5+1)+")").join(", ");
  const label="Stamp "+"ABCDEFGH"[id-1];
  return <div className={s.lab}>
    <p aria-live="polite">{label} · {actions[op-1]}</p>
    <svg viewBox="0 0 392 222" role="img" aria-label={label+" left "+coords(cells)+". Right "+actions[op-1]+" "+coords(next)}>
      {[cells,next].map((p,j)=><g key={j} transform={"translate("+(12+202*j)+" 8)"}>
        {Array.from({length:25},(_,i)=>{
          const x=i%5*33,y=Math.floor(i/5)*33;
          return <g key={i}>
            <rect x={x} y={y} width="33" height="33" stroke="currentColor" fill={p.includes(i)?"var(--jade)":"var(--page)"}/>
            {j===1&&!!mark&&cells.includes(i)!==p.includes(i)&&<circle cx={x+16.5} cy={y+16.5} r="11" fill="none" stroke="var(--copper)" strokeWidth="4"/>}
          </g>;
        })}
        <rect width="165" height="165" className={s.axis}/>
        {!j&&op<=4&&<path d={["M82.5 -5v175","M-5 82.5h175","M0 165L165 0","M0 0L165 165"][op-1]} className={s.other}/>}
        <text x="82.5" y="198" textAnchor="middle">{j?"Image":"Original"}</text>
      </g>)}
    </svg>
    <div>{actions.map((word,i)=><button type="button" key={word} aria-pressed={op===i+1} onClick={()=>change(1,i+1)}>{word}</button>)}</div>
    <button type="button" aria-pressed={!!mark} onClick={()=>change(2,1-mark)}>Mark differences</button>
  </div>;
}
