import type {ActivityProps} from "@/lib/public-activities";
import {digitCounts8,events8,observed8,piDigits8,poolRuns8,trialRun8,type ExperimentalProb8Model} from "@/lib/public-s8-experimental-and-theoretical-probabilities-tools";
import s from "./curve-plane.module.css";

const pct=(v:number)=>Number((v*100).toFixed(2))+"%";
export default function ExperimentalProb8Lab({model,values:v,change}:ActivityProps<ExperimentalProb8Model>){
  const [a,b,c,d]=v;
  if(model==="s8TraceTrial"){
    const {hits,count,theory}=trialRun8(v),x=(i:number)=>45+365*i/Math.max(1,b-1),y=(p:number)=>193-160*p;
    return <div className={s.lab}>
      <p>{events8[a]} · run {c}</p>
      <svg role="img" viewBox="0 0 440 242" aria-label={"Running proportion for "+events8[a]+". "+count+" hits in "+b+" trials. Target "+pct(theory)}>
        <path d="M45 33V193H410" className={s.axis}/>
        {[0,.5,1].map(n=><text key={n} x="36" y={y(n)+5} textAnchor="end">{n}</text>)}
        <line x1="45" x2="410" y1={y(theory)} y2={y(theory)} className={s.other}/>
        <polyline points={hits.map((n,i)=>x(i)+","+y(n/(i+1))).join(" ")} className={s.line}/>
        <circle cx={x(b-1)} cy={y(count/b)} r="5" className={s.partner}/>
        <text x="45" y="220" textAnchor="middle">1</text><text x="215" y="220" textAnchor="middle">Trials</text>
        {b>1&&<text x="410" y="220" textAnchor="middle">{b}</text>}
      </svg>
      <p>{count} hits in {b} · dashed line shows theory</p>
      {["Coin","Die","Wheel","Three dice"].map((text,i)=><button key={text} type="button" aria-pressed={a===i} onClick={()=>change(0,i)}>{text}</button>)}
      <div>{[10,50,200,1000].map(n=><button key={n} type="button" aria-pressed={b===n} onClick={()=>change(1,n)}>{n} trials</button>)}
        <button type="button" onClick={()=>change(2,c%100+1)}>Fresh run</button></div>
    </div>;
  }
  if(model==="s8ConstantDigits"){
    const counts=digitCounts8(a),y=(n:number)=>198-16*n;
    return <div className={s.lab}>
      <p>{piDigits8.slice(0,a).match(/.{1,5}/g)?.join(" ")}</p>
      <svg role="img" viewBox="0 0 440 245" aria-label={"Decimal places of pi. "+counts.map((n,i)=>i+" occurs "+n+" times").join(", ")}>
        {counts.map((n,i)=><g key={i} transform={"translate("+(37+40*i)+" 0)"}>
          <rect x="-15" width="30" y={y(n)} height={16*n} fill={i===b?"var(--copper)":"var(--jade)"}/>
          <text textAnchor="middle" y={y(n)-8}>{n}</text>
          <text textAnchor="middle" y="221">{i}</text>
          {i===b&&<path d="M-12 228h24" className={s.axis}/>}
        </g>)}
        <line x1="9" x2="425" y1={y(a/10)} y2={y(a/10)} className={s.guide}/>
      </svg>
      {[10,30,60].map(n=><button key={n} type="button" onClick={()=>change(0,n)}>{n} digits</button>)}
    </div>;
  }
  const {first,second,combined,total}=poolRuns8(v),{observed,theory}=observed8(v);
  const pooled=model==="s8CombineRuns";
  const rows=pooled?["A · "+(a+b)+" trials","B · "+(c+d)+" trials","Both · "+total+" trials"]:["Recorded","Theoretical"];
  const amounts=pooled?[first,second,combined]:[observed,theory];
  const mid=40+180*(first+second);
  return <div className={s.lab}>
    <svg role="img" viewBox={"0 0 440 "+(rows.length*74+24)} aria-label={rows.map((label,i)=>label+" "+pct(amounts[i])).join(", ")}>
      {rows.map((label,i)=><g key={i} transform={"translate(40 "+(10+74*i)+")"}>
        <text y="17">{label}</text><text x="360" y="17" textAnchor="end">{pct(amounts[i])}</text>
        <rect y="28" width="360" height="23" className={s.axis}/>
        <rect y="28" width={360*amounts[i]} height="23" fill={i===1?"var(--copper)":"var(--jade)"}/>
      </g>)}
      {pooled&&<line x1={mid} x2={mid} y1="178" y2="220" className={s.guide}/>}
    </svg>
    <p>Percentages rounded to at most two decimal places.{pooled&&" The dash marks the unweighted mean."}</p>
  </div>;
}
