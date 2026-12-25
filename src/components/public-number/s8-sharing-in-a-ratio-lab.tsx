import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {fairWeights8,sides8,ratioPlan8,type ShareRatios8Model} from "@/lib/public-s8-sharing-in-a-ratio-tools";
export default function ShareRatios8Lab({model,values:v,change}:ActivityProps<ShareRatios8Model>){
  const [total,a,b,c,show]=v;
  if(model==="s8RatioWalk"){
    const {valid,sides}=sides8(v),run=(a*a+c*c-b*b)/(2*a),rise=Math.sqrt(Math.max(0,c*c-run*run));
    const raw=c?[[0,0],[a,0],[run,rise]]:[[0,0],[a,0],[a,b],[0,b]];
    const min=Math.min(...raw.map(p=>p[0])),max=Math.max(...raw.map(p=>p[0])),h=c?rise:b;
    const scale=Math.min(334/(max-min),178/Math.max(1,h));
    const pts=raw.map(([x,y])=>[217+(x-(min+max)/2)*scale,124+(h/2-y)*scale]);
    return <div className={s.lab}>
      <svg role="img" viewBox="0 0 440 268" aria-label={valid?"Around the "+(c?"triangle":"rectangle")+" in parts "+sides.join(", "):"Two shorter sides cannot reach"}>
        {valid?pts.map(([x,y],i)=>{
          const [u,w]=pts[(i+1)%pts.length];
          return <g key={i}>
            <line x1={x} y1={y} x2={u} y2={w} className={show&&i%2?s.span:s.line}/>
            {show===1&&<text x={(x+u)/2+(y-w)*.09} y={(y+w)/2+(u-x)*.09+6} textAnchor="middle">{sides[i]}</text>}
          </g>;
        }):<text x="220" y="122" textAnchor="middle">The sides cannot form a triangle</text>}
        <text x="220" y="261" textAnchor="middle">{valid?"Edge labels are parts":"Try a shorter longest side"}</text>
      </svg>
      <p>Parts around the boundary · {sides.join(" + ")}</p>
      <button type="button" aria-pressed={!!show} onClick={()=>change(4,1-show)}>Trace edges</button>
    </div>;
  }
  const fair=model==="s8FairSplit",weights=fair?fairWeights8(v):c?[a,b,c]:[a,b],{count}=ratioPlan8(total,weights),unit=380/count;
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 440 203" aria-label={"Total "+total+" shared in parts "+weights.join(", ")}>
      <text x="220" y="27" textAnchor="middle">Total · {total}</text>
      {weights.map((w,i)=>{
        const x=30+weights.slice(0,i).reduce((n,y)=>n+y,0)*unit;
        return <g key={i}>
          <rect x={x} y="49" width={w*unit} height="70" fill={["var(--jade)","var(--copper)","currentColor"][i]} fillOpacity={i===2 ? .65 : 1}/>
          {(fair||show===1)&&Array.from({length:w-1},(_,j)=><path d={"M"+(x+unit*(j+1))+" 49v70"} key={j} stroke="var(--page)" strokeWidth="1.5"/>)}
          <path d={"M"+(x+w*unit/2)+" 123L"+(80+140*i)+" 166"} className={s.axis}/>
          <text x={80+140*i} y="189" textAnchor="middle">{"ABC"[i]} · {w} {w===1?"part":"parts"}</text>
        </g>;
      })}
    </svg>
    {fair?<><p>Scores · {a}, {b}, {c}. Target · {Math.max(a,b,c)+1}</p>
      {["Equal","By score","By shortfall"].map((name,i)=><button key={name} type="button" aria-pressed={show===i} onClick={()=>change(4,i)}>{name}</button>)}</>:
      <button type="button" aria-pressed={!!show} onClick={()=>change(4,1-show)}>Mark equal parts</button>}
  </div>;
}
