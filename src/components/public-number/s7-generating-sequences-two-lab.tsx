import type {ActivityProps} from "@/lib/public-activities";
import {diamondBudget,type GeneratingSequencesTwoModel} from "@/lib/public-s7-generating-sequences-two-tools";
import s from "./curve-plane.module.css";

const steps=(n:number)=>Array.from({length:n},(_,i)=>i);
export default function GeneratingSequencesTwoLab({model,values:v,change}:ActivityProps<GeneratingSequencesTwoModel>){
  const [a,b,c,d]=v;
  if(model==="s7DiamondBudget"){
    const {made,left}=diamondBudget(v),k=Math.min(78,335/(made+1));
    return <div className={s.lab}>
      <p>Available · {a} sticks</p>
      <svg viewBox="0 0 380 180" role="img" aria-label={made+" complete diamonds sharing one edge at each join"+(b?", spare sticks "+left:"")}>
        <g transform={"translate("+(190-k*(made+.5)/2)+" "+(73-k*Math.sqrt(3)/4)+")"}>
          <path d={"M0 "+k*Math.sqrt(3)/2+"L"+k*.5+" 0"} className={s.axis}/>
          {steps(made).map(i=><path key={i} transform={"translate("+(i*k)+" 0)"}
            d={"M"+k*.5+" 0h"+k+"l"+(-k*.5)+" "+k*Math.sqrt(3)/2+"h"+(-k)} className={i===made-1?s.span:s.line}/>)}
        </g>
        {!!b&&<>
          <text x="136" y="157" textAnchor="end">Spare · {left}</text>
          {steps(left).map(i=><path key={i} d={"M"+(161+84*i)+" 151h69"} className={s.span}/>)}
        </>}
      </svg>
      <button type="button" onClick={()=>change(1,1-b)}>{b?"Hide spares":"Mark spares"}</button>
      <button type="button" disabled={a===61} onClick={()=>change(0,a+1)}>One more stick</button>
    </div>;
  }
  const arms=model==="s7Rays",mat=model==="s7TileMat",limit=arms?7:mat?10:8;
  const k=mat?Math.min(320/(a+2),162/Math.max(b,c)):Math.min(332/(a*b),164/Math.max(c,1));
  const description=arms?b+" arms of "+a+" counters "+(c?"with":"without")+" one centre":
    mat?a+" columns of "+b+" with "+c+" extra at each end":a+" adjacent panels, each "+b+" by "+c+" sticks";
  return <div className={s.lab}>
    <p>Stage {a}</p>
    {arms?<svg viewBox="-137 -137 274 274" role="img" aria-label={description}>
      {!!c&&<circle r="7" className={s.point}/>}
      {steps(b).map(i=><g key={i} transform={"rotate("+(i*360/b)+")"}>
        {steps(a).map(j=><circle key={j} cy={-18-17*j} r="6.5" fill="var(--jade)"/>)}
        {!!d&&<circle cy={-1-17*a} r="10" className={s.span}/>}
      </g>)}
    </svg>:<svg viewBox="0 0 380 206" role="img" aria-label={description}>
      {mat?<g transform={"translate("+(190-k*(a+2)/2)+" 103)"}>
        {steps(a+2).map(i=>{
          const end=i===0||i===a+1,height=end?c:b;
          return <g key={i} transform={"translate("+k*i+" "+(-height*k/2)+")"}>
            {steps(height).map(j=><rect key={j} y={k*j} width={k-2} height={k-2} fill={end?"var(--copper)":"var(--jade)"}
              stroke={d&&i===a?"currentColor":"none"} strokeWidth="2"/>)}
          </g>;
        })}
      </g>:<g transform={"translate("+(190-a*b*k/2)+" "+(103-c*k/2)+")"}>
        {[0,c*k].map(y=><g key={y}>
          {steps(a*b).map(i=><line key={i} x1={k*i} x2={k*(i+1)} y1={y} y2={y} className={d&&i>=(a-1)*b?s.span:s.line}/>)}
        </g>)}
        {steps(a+1).map(i=><g key={i} transform={"translate("+k*i*b+" 0)"}>
          <path d={"M0 0v"+c*k} className={d&&i===a?s.span:s.line}/>
          {steps(c-1).map(j=><circle key={j} cy={(j+1)*k} r="2.8" fill="currentColor"/>)}
        </g>)}
        {[0,c*k].map(y=><g key={y}>{steps(a*b+1).map(i=><circle key={i} cx={k*i} cy={y} r="2.8" fill="currentColor"/>)}</g>)}
      </g>}
    </svg>}
    <button type="button" onClick={()=>change(3,1-d)}>{d?"Hide change":"Mark change"}</button>
    <button type="button" disabled={a===limit} onClick={()=>change(0,a+1)}>Next stage</button>
  </div>;
}
