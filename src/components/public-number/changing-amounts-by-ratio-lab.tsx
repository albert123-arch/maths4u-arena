import type {ActivityProps} from "@/lib/public-activities";
import {changeAmounts,resize,showChange,successive,type RatioChangeModel} from "@/lib/public-changing-amounts-by-ratio-tools";
import s from "./curve-plane.module.css";

export default function RatioChangeLab({model,values:v,change}:ActivityProps<RatioChangeModel>){
  const [a,b,c,d,e]=v;
  if(model==="rcShape"){
    const r=resize(v),unit=Math.min(340/Math.max(r.width,a),194/Math.max(r.height,b));
    const w=unit*r.width,h=unit*r.height;
    return <div className={s.lab}>
      <svg viewBox="0 0 430 275" role="img" aria-label={"Original "+a+" by "+b+" beside a shared corner with "+showChange(r.width)+" by "+showChange(r.height)}>
        <rect x="42" y={228-h} width={w} height={h} fill="var(--jade)" fillOpacity=".28" stroke="var(--jade)" strokeWidth="3"/>
        <rect x="42" y={228-unit*b} width={unit*a} height={unit*b} className={s.axis}/>
        <path className={s.line} d={"M42 228l"+w+" "+(-h)}/>
        <path className={s.other} d={"M42 228l"+unit*a+" "+(-unit*b)}/>
        <text x="210" y="260" textAnchor="middle">Original {a} × {b} · scale {d}/{c}</text>
      </svg>
      <button type="button" aria-pressed={!!e} onClick={()=>change(4,1-e)}>Scale both lengths</button>
    </div>;
  }
  if(model==="rcChain"){
    const {mid,end}=successive(v),amounts=[a,mid,end];
    return <div className={s.lab}>
      <p>{b} : {c} then {d} : {e}</p>
      <svg viewBox="0 0 420 274" role="img" aria-label={"Successive values "+amounts.map(showChange).join(", ")}>
        {amounts.map((n,i)=><g key={i}>
          <text x="24" y={29+i*90}>{["Start","After one","Finish"][i]} · {showChange(n)}</text>
          <rect x="24" y={42+i*90} width={372*n/Math.max(...amounts)} height="32" stroke="currentColor"
            fill={i===1?"var(--copper)":"var(--jade)"} fillOpacity=".5"/>
        </g>)}
      </svg>
      <button type="button" onClick={()=>change(3,c)}>Match middle terms</button>
      <button type="button" onClick={()=>change(4,b)}>Match outer terms</button>
    </div>;
  }
  const r=changeAmounts(v),scale=360/Math.max(b,c),lengths=[b,c],labels=["Original","New","Difference"];
  return <div className={s.lab}>
    <p>{labels[d-1]} · {a}</p>
    {labels.map((name,i)=><button type="button" key={name} aria-pressed={d===i+1} onClick={()=>change(3,i+1)}>{name}</button>)}
    <svg viewBox="0 0 420 250" role="img" aria-label={"Original "+b+" parts and new "+c+" parts, given "+labels[d-1]+" "+a}>
      {lengths.map((n,i)=><g key={i}>
        <text x="30" y={32+89*i}>{labels[i]} · {n} {n===1?"part":"parts"}{r&&e?" · "+showChange(i?r.next:r.old):""}</text>
        {Array.from({length:n},(_,j)=><rect key={j} x={30+scale*j} y={44+89*i} width={scale} height="34" fill={i?"var(--copper)":"var(--jade)"} fillOpacity=".45" stroke="currentColor"/>)}
      </g>)}
      <path className={s.axis} d={"M"+(30+scale*Math.min(b,c))+" 178v12H390v-12"}/>
      <text x="210" y="225" textAnchor="middle">Difference · {Math.abs(c-b)} parts</text>
    </svg>
    <button type="button" aria-pressed={!!e} onClick={()=>change(4,1-e)}>Show amounts</button>
    {!r&&<p>A non-zero difference needs unequal terms.</p>}
    {r&&!!e&&<p>One part {showChange(r.one)} · signed change {showChange(r.difference)}</p>}
  </div>;
}
