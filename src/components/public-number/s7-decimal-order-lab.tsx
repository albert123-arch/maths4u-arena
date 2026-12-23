import type {ActivityProps} from "@/lib/public-activities";
import {lineUp,replaceColumn,inGap,equalLots,type DecimalOrderModel} from "@/lib/public-s7-decimal-order-tools";
import {decimalString} from "@/lib/public-rounding-tools";
import s from "./curve-plane.module.css";

export default function DecimalOrderLab({model,values:v,change}:ActivityProps<DecimalOrderModel>){
  const [a,p,b,q,t,reveal]=v;
  if(model==="s7DecLots"){
    const {unit,amount}=equalLots(v);
    return <div className={s.lab}>
      <svg viewBox="0 0 376 175" role="img" aria-label={b+" equal groups. "+(q?"Total "+amount:"Each group "+unit)}>
        <text x="188" y="29" textAnchor="middle">Total · {q?amount:"?"}</text>
        <path d="M15 60V49H361V60" className={s.axis}/>
        {Array.from({length:b},(_,i)=><rect x={15+346*i/b} key={i} y="72" width={346/b} height="48" className={i?s.line:s.span}/>)}
        <text x="188" y="155" textAnchor="middle">{b} equal shares of {q?"?":unit}</text>
      </svg>
      <button type="button" onClick={()=>change(3,1-q)}>{q?"Hide total":"Hide one share"}</button>
    </div>;
  }
  if(model==="s7DecGap"){
    const {lo,hi,axis,inside}=inGap(v);
    return <div className={s.lab}>
      <p>{decimalString(lo,3)} to {decimalString(hi,3)}</p>
      <svg viewBox="0 0 368 167" role="img" aria-label={"Trial "+decimalString(b,3)+(inside?" strictly inside":" outside or on an endpoint")}>
        <path d="M14 80H354" className={s.axis}/>
        <path d={"M"+axis(lo)+" 80H"+axis(hi)} className={s.line}/>
        {[lo,hi].map((n,i)=><circle key={i} cx={axis(n)} cy="80" r="6" className={s.axis} style={{fill:"var(--page)"}}/>)}
        <path d={"M"+axis(b)+" 66l-9 -17h18Z"} fill="var(--copper)"/>
        <text x={axis(b)} y="30" textAnchor="middle">{decimalString(b,3)}</text>
        <text x="184" y="123" textAnchor="middle">{inside?"Between":b===lo||b===hi?"On an end":"Beyond an end"}</text>
        <text x="184" y="152" textAnchor="middle">One step is 0.001</text>
      </svg>
      {[-1,1].map(d=><button key={d} type="button" disabled={b+d<0||b+d>9999} onClick={()=>change(2,b+d)}>{d<0?"Step left":"Step right"}</button>)}
    </div>;
  }
  if(model==="s7DigitTrial"){
    const {display,sign,other}=replaceColumn(v);
    return <div className={s.lab}>
      <p>A starts at {decimalString(a,b)} · B stays at {other}</p>
      <svg viewBox="0 0 370 163" role="img" aria-label={"Replacing the digit "+q+" places from the right with "+t+" gives "+display+" "+sign+" "+other}>
        <text x="185" y="38" textAnchor="middle" style={{fontSize:22}}>{display} {sign} {other}</text>
        {Array.from({length:10},(_,i)=><g key={i} transform={"translate("+(7+36*i)+" 77)"}>
          <rect width="31" height="41" rx="4" className={i===t?s.span:s.grid}/>
          <text x="15" y="27" textAnchor="middle">{i}</text>
        </g>)}
        <text x="185" y="151" textAnchor="middle">Value of this digit · {decimalString(t*10**q,b)}</text>
      </svg>
      {[0,5,9].map(d=><button type="button" key={d} aria-pressed={d===t} onClick={()=>change(4,d)}>Try {d}</button>)}
    </div>;
  }
  const {one,two,left,right,first,row,sign}=lineUp(v),column=model==="s7DecTotal";
  const bottom=column&&reveal?row(t?left-right:left+right):"";
  const width=one.length,step=Math.min(40,290/width),cx=(i:number)=>205+(i-(width-1)/2)*step;
  const marker=column?one.indexOf("."):t?first:-1;
  return <div className={s.lab}>
    <p>A = {decimalString(a,p)} · B = {decimalString(b,q)}</p>
    <svg viewBox={"0 0 390 "+(column?211:168)} role="img" aria-label={column?one.trim()+(t?" minus ":" plus ")+two.trim()+(bottom?" gives "+bottom.trim():""):one.trim()+(t?" "+sign+" ":" compared with ")+two.trim()}>
      {marker>=0&&<rect x={cx(marker)-step/2} y="9" width={step} height={column?185:106} fill="var(--jade)" fillOpacity=".22"/>}
      {[one,two,bottom].map((digits,i)=><g key={i}>
        <text x="22" y={i===2?174:46+52*i} textAnchor="middle">{i===2?"":i?(column?(t?"−":"+"):"B"):"A"}</text>
        {Array.from(digits).map((c,j)=><text key={j} x={cx(j)} y={i===2?174:46+52*i} textAnchor="middle" style={{fontSize:24}}>{c}</text>)}
      </g>)}
      {column?<path d="M8 125H382" className={s.axis}/>:<text x="195" y="150" textAnchor="middle">{t?(first<0?"Equal values":"First difference · A "+sign+" B"):"Compare from the left"}</text>}
    </svg>
    {column?<button type="button" onClick={()=>change(5,1-reveal)}>{reveal?"Cover total":"Show total"}</button>:
      <button type="button" onClick={()=>change(4,1-t)}>{t?"Clear highlight":"Compare digits"}</button>}
  </div>;
}
