import type {ActivityProps} from "@/lib/public-activities";
import {edgeOfSquare8,maxTrial8,type HighFives8Model} from "@/lib/public-s8-high-fives-tools";
import s from "./curve-plane.module.css";

export default function HighFives8Lab({model,values:v,change}:ActivityProps<HighFives8Model>){
  const [a,b,c,d]=v;
  if(model==="s8MaxTrial"){
    const {counts,pairs}=maxTrial8(v);
    const expected=counts.map((_,i)=>b*(2*i+1)/(a*a));
    const h=155/Math.max(...counts,...expected),w=390/a;
    return <div className={s.lab}>
      <p>First pairs · {pairs.map(([x,y])=>"("+x+", "+y+")").join(" ")}</p>
      <svg role="img" viewBox="0 0 440 250" aria-label={"Counts by maximum. "+counts.map((n,i)=>(i+1)+" occurs "+n+" times"+(d?", expected "+Number(expected[i].toFixed(2)):"")).join(". ")}>
        <path d="M25 201h390" className={s.axis}/>
        {counts.map((n,i)=><g key={i} transform={"translate("+(25+(i+.5)*w)+" 201)"}>
          <rect x={-.38*w} width={.76*w} y={-n*h} height={n*h} fill="var(--jade)" opacity=".68"/>
          <text y="-179" textAnchor="middle" style={{fontSize:15}}>{n}</text>
          <text y="22" textAnchor="middle">{i+1}</text>
          {d===1&&<line x1={-.44*w} x2={.44*w} y1={-expected[i]*h} y2={-expected[i]*h} className={s.span} strokeDasharray="6 3"/>}
        </g>)}
        <text x="220" y="246" textAnchor="middle">Maximum</text>
      </svg>
      <button type="button" onClick={()=>change(1,Math.min(b+1,1000))} disabled={b>=1000}>One more pair</button>
      <button type="button" onClick={()=>change(2,c%100+1)}>New run</button>
      <button type="button" onClick={()=>change(3,1-d)} aria-pressed={!!d}>Expected counts</button>
    </div>;
  }
  const {outer,inner,count}=edgeOfSquare8(v),w=Math.min(54,330/Math.max(a,b)),left=232-b*w/2;
  return <div className={s.lab}>
    <svg role="img" viewBox={"0 0 440 "+(68+a*w)} aria-label={"Row is A, column is B. "+outer+" pairs at most "+c+", "+inner+" below it and "+count+" with maximum "+c}>
      <text x="220" y="20" textAnchor="middle">Maximum {c} · row A, column B</text>
      {Array.from({length:b},(_,j)=><text key={j} x={left+w*(j+.5)} y="46" textAnchor="middle">{j+1}</text>)}
      {Array.from({length:a},(_,i)=><g key={i} transform={"translate("+left+" "+(55+i*w)+")"}>
        <text x="-21" y={w/2+6} textAnchor="middle">{i+1}</text>
        {Array.from({length:b},(_,j)=>{
          const m=Math.max(i,j)+1;
          return <g key={j}>
            <rect width={w} height={w} x={j*w} stroke="currentColor" fill={m===c?"var(--jade)":"var(--copper)"} fillOpacity={m===c?.36:d&&m<c?.18:0}/>
            {m===c&&<circle cx={(j+.5)*w} cy={w/2} r={w*.13} fill="currentColor"/>}
          </g>;
        })}
      </g>)}
      {d===1&&<rect x={left} y="55" width={Math.min(c-1,b)*w} height={Math.min(c-1,a)*w} className={s.guide}/>}
    </svg>
    <button type="button" aria-pressed={!!d} onClick={()=>change(3,1-d)}>Inner rectangle</button>
    <button type="button" onClick={()=>change(2,c%10+1)}>Next edge</button>
  </div>;
}
