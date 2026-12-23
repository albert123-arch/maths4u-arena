import type {ActivityProps} from "@/lib/public-activities";
import {hundredths,stepLabel,decimalJourney,sumGap,adjust,type DecimalSumsModel} from "@/lib/public-s7-decimal-sums-tools";
import s from "./curve-plane.module.css";

export default function DecimalSumsLab({model,values:v,change}:ActivityProps<DecimalSumsModel>){
  const [a,b,sub,show]=v;
  if(model==="s7SumGap"){
    const {difference,sum,scale}=sumGap(v),unit=sub?310/Math.max(1,sum):scale;
    return <div className={s.lab}>
      <p>A = {hundredths(a)} · B = {hundredths(b)}</p>
      <svg viewBox="0 0 370 196" role="img" aria-label={"A "+hundredths(a)+" and B "+hundredths(b)+(sub?" joined":" aligned at the left")}>
        <text x="185" y="25" textAnchor="middle">{sub?"End to end":"Start together"}</text>
        <rect x="30" y="48" width={unit*a} height="33" className={s.line}/>
        <rect x={30+(sub?unit*a:0)} y={sub?48:100} width={unit*b} height="33" className={s.span}/>
        {!sub&&<path d={"M"+(30+unit*Math.min(a,b))+" 145h"+unit*difference} className={s.other}/>}
        <text x="185" y="179" textAnchor="middle">{sub?"Total "+hundredths(sum):"Gap "+hundredths(difference)}</text>
      </svg>
      <button type="button" onClick={()=>change(2,1-sub)}>{sub?"Align starts":"Join bars"}</button>
    </div>;
  }
  const formula=hundredths(a)+(sub?" − ":" + ")+(b<0?"("+hundredths(b)+")":hundredths(b));
  if(model==="s7Adjust"){
    const {step,landing,repair,finish}=adjust(v);
    return <div className={s.lab}>
      <p>{formula}</p>
      <svg viewBox="0 0 380 228" role="img" aria-label={"Start "+hundredths(a)+", rounded move "+stepLabel(step)+" to "+hundredths(landing)+(show?", adjust by "+stepLabel(repair)+" to "+hundredths(finish):", correction hidden")}>
        {[hundredths(a),hundredths(landing),show?hundredths(finish):"?"].map((label,i)=><g key={i} transform={"translate(0 "+(7+i*83)+")"}>
          <rect x="80" y="0" width="142" height="44" rx="7" className={i===2?s.span:s.line}/>
          <text x="151" y="29" textAnchor="middle" style={{fontSize:21}}>{label}</text>
          {i<2&&<>
            <path d="M151 46v31l-6 -7m6 7 6-7" className={s.axis}/>
            <text x="176" y="69">{i===0?"Jump "+stepLabel(step):"Repair "+(show?stepLabel(repair):"?")}</text>
          </>}
        </g>)}
      </svg>
      <button type="button" onClick={()=>change(3,1-show)}>{show?"Hide correction":"Show correction"}</button>
      <button type="button" onClick={()=>change(2,1-sub)}>Swap operation</button>
    </div>;
  }
  const {start,finish,axis,change:move}=decimalJourney(v),direction=Math.sign(move),end=axis(finish);
  return <div className={s.lab}>
    <p>{formula}</p>
    <svg viewBox="0 0 390 227" role="img" aria-label={"Start "+hundredths(start)+", move "+stepLabel(move)+(show?", finish "+hundredths(finish):"")}>
      <path d="M22 112H368" className={s.axis}/>
      <path d={"M"+axis(0)+" 97v31"} className={s.axis}/>
      <text x={axis(0)} y="150" textAnchor="middle">0</text>
      <text x={axis(start)} y="38" textAnchor="middle">{hundredths(start)}</text>
      <path d={"M"+axis(start)+" 49V110"} className={s.guide}/>
      <circle cx={axis(start)} cy="112" r="6" className={s.partner}/>
      <text x="195" y="75" textAnchor="middle">Move {stepLabel(move)}</text>
      {!!show&&<>
        {!!move&&<path d={"M"+axis(start)+" 90H"+end+"l"+(-direction*8)+" -7m"+(direction*8)+" 7l"+(-direction*8)+" 7"} className={s.span}/>}
        <path d={"M"+end+" 91V192"} className={s.guide}/>
        <circle cx={end} cy="112" r="5" className={s.point}/>
        <text x={end} y="216" textAnchor="middle">{hundredths(finish)}</text>
      </>}
    </svg>
    <button type="button" onClick={()=>change(3,1-show)}>{show?"Hide finish":"Show finish"}</button>
    <button type="button" onClick={()=>change(2,1-sub)}>Swap operation</button>
    <button type="button" onClick={()=>change(1,-b)}>Reverse second sign</button>
  </div>;
}
