import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {brickTerms,type FractionStrategies8Model} from "@/lib/public-s8-making-fraction-calculations-easier-tools";
import {value} from "@/lib/public-fractions-tools";

export default function FractionStrategies8Lab({model,values:v,change}:ActivityProps<FractionStrategies8Model>){
  const [a,b,d,k,p,group]=v;
  if(model==="s8BrickPath"){
    const terms=brickTerms(v);
    return <div className={s.lab}>
      <svg role="img" viewBox="0 0 438 204" aria-label={"Step "+value(b,d)+". Visible bricks "+terms.join(", ")}>
        {Array.from({length:8},(_,i)=><g key={i} transform={"translate("+(i%4*108+7)+" "+(Math.floor(i/4)*95+10)+")"}>
          <text x="49" y="22" textAnchor="middle">{i+1}</text>
          <rect x="0" y="33" width="98" height="48" className={i===k-1?s.span:s.axis}/>
          <text x="49" y="63" textAnchor="middle">{terms[i]??"?"}</text>
        </g>)}
      </svg>
      <button type="button" onClick={()=>change(3,k===8?1:k+1)}>{k===8?"Back to the start":"Next brick"}</button>
    </div>;
  }
  const A=value(a,d),B=value(b,d);
  if(model==="s8ChangeBrackets"){
    const op=p?"÷":"×",sum=A+" + "+B,product=B+" "+op+" "+k;
    return <div className={s.lab}>
      <svg role="img" viewBox="0 0 446 215" aria-label={"Evaluate "+(group?sum:product)+" first. "+(group?"The whole sum is affected.":"Only the second term is affected.")}>
        <text x="223" y="32" textAnchor="middle">{group?"("+sum+") "+op+" "+k:A+" + "+product}</text>
        <path className={s.guide} d="M223 45V69M223 127V150"/>
        <rect x="76" y="69" width="294" height="58" className={s.line} rx="8"/>
        <text x="223" y="104" textAnchor="middle">First · {group?sum:product}</text>
        <text x="223" y="182" textAnchor="middle">{group?(p?"Divide the sum by ":"Multiply the sum by ")+k:"Add "+A+" to that result"}</text>
      </svg>
      <button type="button" aria-pressed={!!group} onClick={()=>change(5,1-group)}>Bracket the sum</button>
      <button type="button" onClick={()=>change(4,1-p)}>{p?"Use multiplication":"Use division"}</button>
    </div>;
  }
  const factor=value(k,p),width=378*a/(a+b),sum=value(a+b,d);
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 424 208" aria-label={"Two widths "+A+" and "+B+" with factor "+factor+(group?". Joined.":". Separate.")}>
      <text x="212" y="28" textAnchor="middle">{group?"("+A+" + "+B+") × "+factor:A+" × "+factor+" + "+B+" × "+factor}</text>
      <rect x="23" y="60" width={width} height="75" fill="var(--jade)"/>
      <rect x={23+width} y="60" width={378-width} height="75" fill={group?"var(--jade)":"var(--copper)"}/>
      {!group&&<path d={"M"+(23+width)+" 54v87"} className={s.axis}/>}
      <text x="212" y="177" textAnchor="middle">{group?"Combined width "+sum:"First width "+A+" · second width "+B}</text>
    </svg>
    <button type="button" aria-pressed={!!group} onClick={()=>change(5,1-group)}>Group before multiplying</button>
    <button type="button" disabled={a>=d} onClick={()=>change(1,d-a)}>Make one whole</button>
  </div>;
}
