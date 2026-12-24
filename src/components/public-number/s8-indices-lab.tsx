import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {countCopies,swapPowers,type IndexPatternsModel} from "@/lib/public-s8-indices-tools";

const exponent=(n:number)=>"⁰¹²³⁴⁵⁶⁷⁸"[n];
export default function IndexPatternsLab({model,values:v,change}:ActivityProps<IndexPatternsModel>){
  const [a,b,c,op,show]=v;
  if(model==="s8PowerSteps")return <div className={s.lab}>
    <svg viewBox="0 0 352 258" role="img" aria-label={"Powers of "+a+" from zero to six. Index "+b+(c?" has value "+a**b:" is hidden")}>
      {Array.from({length:7},(_,i)=><g key={i} transform={"translate(0 "+(20+i*36)+")"}>
        {i===b&&<rect x="6" y="-16" width="336" height="32" rx="6" fill="var(--jade)" fillOpacity=".15" stroke="currentColor"/>}
        <text x="18" y="6">{a}{exponent(i)}</text>
        {i<6&&<><path d="M69 4v23m-5-6 5 6 5-6M209 27V4m-5 6 5-6 5 6" className={s.axis}/>
          <text x="80" y="21">×{a}</text><text x="168" y="21">÷{a}</text></>}
        <text x="328" y="6" textAnchor="end">{i===b&&!c?"?":a**i}</text>
      </g>)}
    </svg>
    <button type="button" disabled={b===0} onClick={()=>change(1,b-1)}>Step back</button>
    <button type="button" disabled={b===6} onClick={()=>change(1,b+1)}>Step forward</button>
    <button type="button" onClick={()=>change(2,1-c)}>{c?"Cover value":"Reveal value"}</button>
  </div>;
  if(model==="s8Swap"){
    const values=swapPowers(v),peak=Math.max(...values);
    return <div className={s.lab}>
      <svg viewBox="0 0 342 189" role="img" aria-label={"Compare "+a+" to power "+b+" and "+b+" to power "+a+(c?". Values "+values.join(" and "):"")}>
        {values.map((n,i)=><g key={i} transform={"translate(13 "+(i*89+8)+")"}>
          <text y="20">{i?b:a}{exponent(i?a:b)}</text>
          <text x="313" y="20" textAnchor="end">{c?n:"?"}</text>
          <path d="M0 30V72H313" className={s.axis}/>
          {!!c&&<rect y="35" width={312*n/peak} height="35" fill={i?"var(--copper)":"var(--jade)"} fillOpacity=".65"/>}
        </g>)}
      </svg>
      <button type="button" onClick={()=>change(1,Math.min(8,a+1))} disabled={a===8}>Try neighbours</button>
      <button type="button" onClick={()=>change(2,1-c)}>{c?"Hide values":"Compare values"}</button>
    </div>;
  }
  const {total,answer}=countCopies(v);
  const groups=op===2?Array<number>(c).fill(b):[b,c];
  const expression=op===2?"("+a+exponent(b)+")"+exponent(c):a+exponent(b)+(op?" ÷ ":" × ")+a+exponent(c);
  return <div className={s.lab}>
    <p>{expression}</p>
    <svg viewBox={"0 0 332 "+(50*Math.max(1,groups.length)+14)} role="img" aria-label={expression+". Rows of factors "+(groups.join(" and ")||"empty")}>
      {groups.length===0&&<text x="166" y="40" textAnchor="middle">No groups · value 1</text>}
      {groups.map((n,j)=><g key={j} transform={"translate(18 "+(50*j+8)+")"}>
        {!n&&<text x="148" y="24" textAnchor="middle">No copies · value 1</text>}
        {op===1&&j===1&&<path d="M0 -7H293" className={s.axis}/>}
        {Array.from({length:n},(_,i)=><g key={i} transform={"translate("+i*49+" 0)"}>
          <rect width="40" height="36" rx="5" fill={j%2?"var(--copper)":"var(--jade)"} fillOpacity=".2" stroke="currentColor"/>
          <text x="20" y="24" textAnchor="middle">{a}</text>
          {op===1&&i<Math.min(b,c)&&<path d="M1 35L39 1" className={s.span}/>}
        </g>)}
      </g>)}
    </svg>
    <p aria-live="polite">{show?total<0?answer:"Index "+total+(total<10?" · "+answer:""):"Count the remaining factors."}</p>
    {["Multiply","Divide","Repeat"].map((name,i)=><button type="button" key={name} aria-pressed={op===i} onClick={()=>change(3,i)}>{name}</button>)}
    <button type="button" onClick={()=>change(4,1-show)}>{show?"Cover count":"Reveal count"}</button>
  </div>;
}
