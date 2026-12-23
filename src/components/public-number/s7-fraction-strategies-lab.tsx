import type {ActivityProps} from "@/lib/public-activities";
import {copiesOf,factorPath,splitShare,takeRest,type FractionStrategiesModel} from "@/lib/public-s7-fraction-strategies-tools";
import s from "./curve-plane.module.css";

const range=(n:number)=>Array.from({length:n},(_,i)=>i);
export default function FractionStrategiesLab({model,values:v,change}:ActivityProps<FractionStrategiesModel>){
  const [a,b,c,d,e]=v;
  if(model==="s7FactorPath"){
    const {whole,first,second,intermediate}=factorPath(v);
    return <div className={s.lab}>
      <p>{d}/{b*c} of {whole}</p>
      <svg viewBox="0 0 378 255" role="img" aria-label={whole+" divided by "+first+" gives "+intermediate+", then divide by "+second+" and multiply by "+d}>
        {["Whole "+whole,"÷ "+first+" gives "+intermediate,"÷ "+second+" gives "+a,"× "+d+" gives ?"].map((label,i)=>
          <g key={i} transform={"translate(0 "+(i*62)+")"}>
            <rect x="54" y="6" width="270" height="42" rx="8" className={i%2?s.line:s.axis}/>
            <text x="189" y="33" textAnchor="middle">{label}</text>
            {i<3&&<path d="M189 48v19l-6 -7m6 7 6-7" className={s.span}/>}
          </g>)}
      </svg>
      <button type="button" onClick={()=>change(4,1-e)}>Swap factors</button>
    </div>;
  }
  if(model==="s7SplitShare"){
    const {amount,first,second}=splitShare(v),k=310/Math.max(c,d);
    return <div className={s.lab}>
      <p>{a}/{b} of ({c} {e?"−":"+"} {d})</p>
      <svg viewBox="0 0 380 212" role="img" aria-label={"Take "+a+"/"+b+" of "+amount+". First product "+first+(e?" minus ":" plus ")+second}>
        {[c,d].map((x,i)=><g key={i} transform={"translate(30 "+(i*84)+")"}>
          <text y="29">{i&&e?"Remove ":"Take "}{a}/{b} of {x} · {i?second:first}</text>
          <rect y="42" width={x*k} height="26" fill={i?"var(--copper)":"var(--jade)"}/>
          {range(b-1).map(j=><path key={j} d={"M"+(j+1)*x*k/b+" 42v26"} stroke="var(--page)"/>)}
        </g>)}
        <text x="190" y="194" textAnchor="middle">Combined amount · {amount}</text>
      </svg>
      <button type="button" onClick={()=>change(4,1-e)}>{e?"Add parts":"Subtract parts"}</button>
    </div>;
  }
  if(model==="s7TakeRest"){
    const {whole}=takeRest(v);
    return <div className={s.lab}>
      <svg viewBox="0 0 374 180" role="img" aria-label={b+" equal parts of "+a+" each. "+c+" omitted."}>
        <text x="187" y="35" textAnchor="middle">Whole · {whole}</text>
        {range(b).map(i=><g key={i} transform={"translate("+(22+i*330/b)+" 57)"}>
          <rect width={330/b-2} height="50" fill={!d||i<b-c?"var(--jade)":"var(--copper)"}/>
          {!!d&&i>=b-c&&<path d={"M1 49L"+(330/b-3)+" 1"} stroke="var(--page)" strokeWidth="2"/>}
        </g>)}
        <text x="187" y="149" textAnchor="middle">{c>b?"Too many parts omitted":b-c+" of "+b+" parts remain"}</text>
      </svg>
      <button type="button" onClick={()=>change(3,1-d)}>{d?"Restore parts":"Mark omissions"}</button>
    </div>;
  }
  const {count}=copiesOf(v);
  return <div className={s.lab}>
    <svg viewBox="0 0 384 215" role="img" aria-label={c+" copies "+(e?"minus ":"plus ")+d+" copies of "+a+"/"+b}>
      {[c,d].map((n,i)=><g key={i} transform={"translate(21 "+i*74+")"}>
        <text y="26">{i&&e?"− ":i?"+ ":""}{n} × {a}/{b}</text>
        {range(n).map(j=><rect key={j} x={j*14.2} y="38" width="11" height="25" fill={i?"var(--copper)":"var(--jade)"}/>)}
      </g>)}
      <text x="192" y="187" textAnchor="middle">{count} × {a}/{b}</text>
    </svg>
    <button type="button" disabled={d===24} onClick={()=>change(3,d+1)}>One more copy</button>
    <button type="button" onClick={()=>change(4,1-e)}>{e?"Add copies":"Subtract copies"}</button>
  </div>;
}
