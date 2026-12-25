import type {ActivityProps} from "@/lib/public-activities";
import {doubleGrid9,type StandardForm9Model} from "@/lib/public-s9-standard-form-tools";
import {notation,shiftPoint} from "@/lib/public-standard-tools";
import s from "./curve-plane.module.css";

export default function StandardForm9Lab({model,values:v,change}:ActivityProps<StandardForm9Model>){
  const [a,m,b,d,w,turn]=v;
  if(model==="s9DoublingGrid"){
    const item=doubleGrid9(v),form=b?item.total:item.term;
    return <div className={s.lab}>
      <svg role="img" viewBox="0 0 424 296" aria-label={"Eight rows of eight. Square "+a+" reached in "+(a-1)+" doublings."}>
        {Array.from({length:64},(_,i)=><g key={i} transform={"translate("+(8+51*(i%8))+" "+(5+36*Math.floor(i/8))+")"}>
          <rect width="49" height="34" fill={i===a-1?"var(--copper)":i<a?"var(--jade)":"currentColor"}
            fillOpacity={i===a-1 ? .5 : i<a ? .22 : .045} stroke="currentColor" strokeWidth={i===a-1?3:.6}/>
          <text x="24" y="23" textAnchor="middle">{i+1}</text>
        </g>)}
      </svg>
      <p>{b?"Through":"On"} square {a} · {d?(form.approx?"≈ ":"")+form.text:b?item.sum:item.current}</p>
      <button type="button" disabled={a===64} onClick={()=>change(0,a+1)}>Double again</button>
      <button type="button" aria-pressed={!!b} onClick={()=>change(2,1-b)}>Running total</button>
      <button type="button" aria-pressed={!!d} onClick={()=>change(3,1-d)}>Standard form</button>
    </div>;
  }
  const step=w?"turns":"hours",unit=w?"m":"km",rad=turn*Math.PI/180;
  return <div className={s.lab}>
    <p>{notation(a,m)} = {shiftPoint(a,m)} {d?unit:step}</p>
    <svg role="img" viewBox="0 0 440 254" aria-label={w?"Wheel angle "+turn+" degrees. One turn covers "+b+" metres.":"Each hour covers "+b+" kilometres. Four equal steps."}>
      {w?<><circle cx="220" cy="93" r="67" className={s.line}/>
        <path d={"M220 93L"+(220-67*Math.sin(rad))+" "+(93+67*Math.cos(rad))} className={s.span}/>
        <circle cx="220" cy="93" r="5" className={s.partner}/>
        <path d="M42 190H398" className={s.axis}/>
        <path d={"M42 190h"+356*turn/360} className={s.span}/>
        <circle cx={42+356*turn/360} cy="190" r="6" className={s.point}/>
        <text x="220" y="231" textAnchor="middle">Full turn · {b} m</text></>
      :<>
        <text x="220" y="59" textAnchor="middle">Hours</text>
        <path d="M42 110H398" className={s.axis}/>
        {[0,1,2,3,4].map(i=><g key={i}>
          <text x={42+89*i} y="94" textAnchor="middle">{i}</text>
          <circle cx={42+i*89} cy="110" r="5" className={s.partner}/>
          <text x={42+89*i} y="148" textAnchor="middle" style={{fontSize:15}}>{Number((i*b).toFixed(2))}</text>
        </g>)}
        <text x="220" y="189" textAnchor="middle">Kilometres</text>
      </>}
    </svg>
    <button type="button" aria-pressed={!!d} onClick={()=>change(3,1-d)}>Start with distance</button>
    <button type="button" aria-pressed={!!w} onClick={()=>change(4,1-w)}>Wheel turns</button>
    {!!w&&<button type="button" onClick={()=>change(5,turn===360?90:turn+90>360?turn-270:turn+90)}>Quarter turn</button>}
    <p>{d?"Divide by ":"Multiply by "}{b}{w?" m per turn":" km per hour"}</p>
  </div>;
}
