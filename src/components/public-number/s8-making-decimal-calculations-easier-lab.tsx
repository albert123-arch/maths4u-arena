import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {stripProduct,compareOrder,shareTotal,type EfficientDecimalsModel} from "@/lib/public-s8-making-decimal-calculations-easier-tools";
import {placeMove} from "@/lib/public-s8-multiplying-and-dividing-by-tenths-and-hundredths-tools";

export default function EfficientDecimalsLab({model,values:v,change}:ActivityProps<EfficientDecimalsModel>){
  const [a,b,c,d,show]=v;
  if(model==="s8OperationTree"){
    const t=compareOrder(v),sign=d?" − ":" + ",x=a/10,y=b/10,z=c/10;
    const lines=[["("+x+sign+y+") × "+z,t.sum+" × "+z,t.withGroup],[x+sign+y+" × "+z,x+sign+t.part,t.without]];
    return <div className={s.lab}>
      <svg viewBox="0 0 356 207" role="img" aria-label={lines.map(row=>row.slice(0,show?3:1).join(" then ")).join(". ")}>
        {lines.map((row,i)=><g key={i} transform={"translate("+(i?267:89)+" 0)"}>
          <rect x="-86" y="10" width="172" height="45" rx="5" stroke="currentColor" fill="var(--jade)" fillOpacity=".14"/>
          <text textAnchor="middle" y="38" style={{fontSize:15}}>{row[0]}</text>
          {[61,135].map(y=><path key={y} d={"M0 "+y+"v32m-6 -7l6 7l6 -7"} className={i?s.span:s.line}/>)}
          <text y="119" textAnchor="middle">{show?row[1]:i?"Multiply first":"Bracket first"}</text>
          <text y="192" textAnchor="middle">{show?row[2]:"?"}</text>
        </g>)}
      </svg>
      <button type="button" onClick={()=>change(3,1-d)}>{d?"Use addition":"Use subtraction"}</button>
      <button type="button" onClick={()=>change(4,1-show)}>{show?"Hide routes":"Reveal routes"}</button>
    </div>;
  }
  if(model==="s8ShareSum"){
    const t=shareTotal(v),scale=300/Math.max(100,a+b);
    return <div className={s.lab}>
      <p>Parts of {c} · {a/100} and {b/100}</p>
      <svg viewBox="0 0 344 155" role="img" aria-label={"First "+a+" hundredths then "+b+" hundredths. Whole at the vertical mark."+(d?" Balance "+t.balance:"")}>
        <rect x="20" y="45" width={a*scale} height="42" fill="var(--jade)" fillOpacity=".5" stroke="currentColor"/>
        <rect x={20+a*scale} y="45" width={b*scale} height="42" fill="var(--copper)" fillOpacity=".5" stroke="currentColor"/>
        <rect x="20" y="37" width={100*scale} height="58" className={s.axis}/>
        <path d={"M"+(20+100*scale)+" 29v77"} className={s.guide}/>
        <text x={20+100*scale} textAnchor="end" y="21">One whole</text>
        <text x="172" textAnchor="middle" y="134">{d?"Balance "+t.balance:"Do both shares fit?"}</text>
      </svg>
      <button type="button" onClick={()=>change(1,100-a)}>Complete the whole</button>
      <button type="button" onClick={()=>change(3,1-d)}>{d?"Cover balance":"Show balance"}</button>
    </div>;
  }
  const t=stripProduct(v),scale=300/Math.max(100*b,t.width),cut=Math.min(100*b,t.width);
  return <div className={s.lab}>
    <p>{a/100} × {placeMove(t.width,2)} = {a/100} × ({b}{d?" + ":" − "}{c/100})</p>
    <svg viewBox="0 0 346 161" role="img" aria-label={"Width "+b+(d?" plus ":" minus ")+c/100+". Common height "+a/100+(show?". Adjustment "+t.correction:"")}>
      <rect x="22" y="34" width={cut*scale} height="72" fill="var(--jade)" fillOpacity=".24" stroke="currentColor"/>
      <rect x={22+cut*scale} y="34" width={c*scale} height="72" fill="var(--copper)" fillOpacity=".55" stroke="currentColor"/>
      <path d={"M"+(22+100*b*scale)+" 22v96"} className={s.guide}/>
      <text x="172" y="21" textAnchor="middle">Whole width {b}</text>
      <text x="172" y="141" textAnchor="middle">{show?t.first+(d?" + ":" − ")+t.correction+" = "+t.exact:"Find the area of the strip"}</text>
    </svg>
    <button type="button" onClick={()=>change(3,1-d)}>{d?"Remove strip":"Add strip"}</button>
    <button type="button" onClick={()=>change(4,1-show)}>{show?"Hide calculation":"Show calculation"}</button>
  </div>;
}
