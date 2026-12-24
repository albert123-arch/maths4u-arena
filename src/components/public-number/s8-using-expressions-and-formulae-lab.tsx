import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {prismMesh,prismSize,termValues,heightReading,type ApplyFormulaeModel} from "@/lib/public-s8-using-expressions-and-formulae-tools";
import {boxMesh} from "@/lib/public-solid-view";
import {SolidTurn} from "./solid-turn";

const sign=(x:number)=>x<0?"− "+Math.abs(x):"+ "+x;
export default function ApplyFormulaeLab({model,values:v,change}:ActivityProps<ApplyFormulaeModel>){
  const [a,b,c,d,e,f]=v;
  if(model==="s8Prism"){
    const {area,volume}=prismSize(v);
    return <div className={s.lab}>
      <p>End base {a} · height {b} · length {c}</p>
      <SolidTurn turn={d} tilt={18} rotate={angle=>change(3,angle)} accent={e?2:0}
        label={(e?"Cuboid":"Right triangular prism")+", base "+a+", height "+b+", length "+c}
        mesh={e?boxMesh(a,b,c):prismMesh(a,b,c)}/>
      <button type="button" onClick={()=>change(3,0)}>Front view</button>
      <button type="button" onClick={()=>change(4,1-e)}>{e?"Keep half":"Complete box"}</button>
      <button type="button" onClick={()=>change(5,1-f)}>{f?"Hide measures":"Show measures"}</button>
      <p aria-live="polite">{f?"End area "+area+" · volume "+volume:"Find the end area before multiplying by the length."}</p>
    </div>;
  }
  if(model==="s8Substitute"){
    const {power,first,second,total}=termValues(v),index=c===2?"²":"³";
    const terms=[["("+a+")"+index,power],[b+" × power",first],[d+" × ("+a+")",second],["Constant",e],["Sum of terms",total]];
    return <div className={s.lab}>
      <p>{b}x{index} {sign(d)}x {sign(e)} · x = {a}</p>
      <svg viewBox="0 0 340 230" role="img" aria-label={"Term values for input "+a+(f?". Total "+total:". Results hidden")}>
        {terms.map(([name,n],i)=><g key={name} transform={"translate(14 "+(i*45+5)+")"}>
          <rect width="312" height="38" rx="6" stroke="currentColor" fill={i===4?"var(--copper)":"var(--jade)"} fillOpacity=".13"/>
          <text x="11" y="25">{name}</text><text x="295" y="25" textAnchor="end">{f||i===3?n:"?"}</text>
        </g>)}
      </svg>
      <button type="button" onClick={()=>change(0,-a)}>Opposite input</button>
      <button type="button" onClick={()=>change(2,5-c)}>{c===2?"Use cube":"Use square"}</button>
      <button type="button" onClick={()=>change(5,1-f)}>{f?"Hide steps":"Show steps"}</button>
    </div>;
  }
  const {total,cm,estimate}=heightReading(v);
  return <div className={s.lab}>
    <svg viewBox="0 0 336 292" role="img" aria-label={a+" feet and "+b+" inches"+(c?", "+cm+" cm":"")}>
      <text x="38" y="22">Feet</text><text x="244" y="22">cm</text>
      <path d="M89 36V274H227V36" className={s.axis}/>
      {Array.from({length:9},(_,i)=><g key={i} transform={"translate(89 "+(274-i*26.4)+")"}>
        <path d="M-10 0H8" className={s.axis}/><text x="-15" y="5" textAnchor="end">{i}</text>
      </g>)}
      {Array.from({length:11},(_,i)=><g key={i} transform={"translate(227 "+(274-i*25*2.2/2.54)+")"}>
        <path d="M-8 0H10" className={s.axis}/><text x="15" y="5">{i*25}</text>
      </g>)}
      <rect x="136" y={274-2.2*total} width="46" height={total*2.2} fill="var(--jade)" fillOpacity=".28"/>
      <path d={"M89 "+(274-2.2*total)+"h138"} className={s.span}/>
    </svg>
    <p>{a} ft {b} in {c?" · "+cm+" cm · estimate "+estimate+" cm":""}</p>
    <button type="button" disabled={a===8} onClick={()=>change(0,a+1)}>Add one foot</button>
    <button type="button" onClick={()=>change(2,1-c)}>{c?"Cover conversion":"Show conversion"}</button>
  </div>;
}
