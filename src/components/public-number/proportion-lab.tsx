import type {ActivityProps} from "@/lib/public-activities";
import {fixedWork,packs,propRound,recipe,sampleRates,type ProportionModel} from "@/lib/public-proportion-tools";
import s from "./curve-plane.module.css";

export default function ProportionLab({model,values:v,change}:ActivityProps<ProportionModel>){
  const [a,b,c,d]=v;
  const toggle=(i:number,name:string)=><button type="button" aria-pressed={!!v[i]} onClick={()=>change(i,1-v[i])}>{name}</button>;
  if(model==="propProduct"){
    const {other,total}=fixedWork(v),sx=166/Math.max(a,c),sy=146/Math.max(b,other);
    return <div className={s.lab}>
      <p>Fixed product {total}</p>
      <svg viewBox="0 0 430 233" role="img" aria-label={"Equal area rectangles with widths "+a+" and "+c}>
        {[a,c].map((n,i)=>{
          const mid=107+216*i,h=i?other:b;
          return <g key={i}>
            <rect x={mid-sx*n/2} y={184-sy*h} width={sx*n} height={sy*h} fill={i?"var(--copper)":"var(--jade)"} fillOpacity=".4" stroke="currentColor"/>
            <text x={mid} y={172-sy*h} textAnchor="middle">Time {i&&!d?"?":propRound(h)}</text>
            <text x={mid} y="211" textAnchor="middle">Team {n}</text>
          </g>;
        })}
      </svg>
      {toggle(3,"Reveal duration")}<button type="button" onClick={()=>change(2,a)}>Same team size</button>
    </div>;
  }
  if(model==="propPrice"||model==="propMix"){
    const compare=model==="propPrice",m=recipe(v),p=packs(v);
    const bars=compare?[p.first,p.second]:[c,d,...m.amounts],max=Math.max(...bars);
    return <div className={s.lab}>
      <svg viewBox={"0 0 420 "+(bars.length*74+10)} role="img" aria-label={(compare?"Prices in cents per item ":"Original and scaled masses in g ")+bars.map(propRound).join(", ")}>
        {bars.map((n,i)=><g key={i}>
          <text x="22" y={i*74+26}>{compare?"AB"[i]+" · "+propRound(n)+" cents per item":(i<2?"Before ":"After ")+"AB"[i%2]+" · "+propRound(n)+" g"}</text>
          <rect x="22" y={i*74+38} width={372*n/max} height="24" fill={i%2?"var(--copper)":"var(--jade)"} fillOpacity=".55" stroke="currentColor"/>
        </g>)}
      </svg>
      {compare?<p>A · {b} ÷ {a} cents<br/>B · {d} ÷ {c} cents</p>:<>
        <button type="button" onClick={()=>change(1,1)}>One serving</button>
        <button type="button" onClick={()=>change(1,a)}>Original batch</button></>}
    </div>;
  }
  const sample=model==="propSample",fee=sample?b:0,limit=sample?Math.max(10,c,d):40;
  const px=(x:number)=>92+x*306/limit,py=(x:number)=>235-181*(fee+x*a)/(fee+limit*a);
  const r=sample?sampleRates(v):null;
  return <div className={s.lab}>
    <svg viewBox="0 0 430 305" role="img" aria-label={"Line with rate "+a+" and initial value "+fee}
      onPointerDown={event=>{
        const m=event.currentTarget.getScreenCTM();
        if(sample||!m||!event.isPrimary)return;
        const u=new DOMPoint(event.clientX,event.clientY).matrixTransform(m.inverse());
        const fraction=c?(235-u.y)/181:(u.x-92)/306;
        change(1,Math.min(40,Math.max(0,Math.round(80*fraction)/2)));
      }}>
      <text x="92" y="26">{sample?"Total charge":"Output"}</text>
      {[0,.25,.5,.75,1].map(t=><g key={t}>
        <path className={s.grid} d={"M92 "+(235-181*t)+"H398 M"+px(limit*t)+" 54V235"}/>
        <text x="85" y={240-181*t} textAnchor="end">{propRound(t*(fee+limit*a))}</text>
        <text x={px(limit*t)} y="260" textAnchor="middle">{limit*t}</text>
      </g>)}
      <path className={s.axis} d="M92 48V235H406"/>
      <path className={s.line} d={"M92 "+py(0)+"L398 "+py(limit)}/>
      {(sample?[c,d]:[b]).map((n,i)=><g key={i}>
        {(sample||!!d)&&<path className={i?s.other:s.guide} d={"M92 "+py(n)+"H"+px(n)+"V235"}/>}
        <circle className={i?s.partner:s.point} cx={px(n)} cy={py(n)} r="6"/>
      </g>)}
      <text x="230" y="293" textAnchor="middle">{sample?"Items":"Input"}</text>
    </svg>
    {r?<><button type="button" onClick={()=>change(1,0)}>Remove fixed charge</button>
      <table><caption>Charge for each order</caption>
        <thead><tr><th scope="col">Items</th><th scope="col">Cost</th><th scope="col">Per item</th></tr></thead>
        <tbody>{[0,c,d].map((n,i)=><tr key={i}><th scope="row">{n}</th><td>{r.y(n)}</td><td>{n?propRound(r.y(n)/n):"–"}</td></tr>)}</tbody>
      </table></>:<>{toggle(2,"Read from output")}{toggle(3,"Trace the reading")}</>}
  </div>;
}
