import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {difference,pieces,type MixedDifferencesModel} from "@/lib/public-s8-subtracting-mixed-numbers-tools";

export default function MixedDifferencesLab({model,values:v,change}:ActivityProps<MixedDifferencesModel>){
  if(model==="s8MixedPieces"){
    const [a,b,c,unit,wall,reveal]=v,labels=pieces(v);
    return <div className={s.lab}>
      <svg role="img" viewBox={wall?"0 0 450 230":"0 0 450 177"}
        aria-label={"A = "+labels[0]+", B "+(reveal?labels[1]:"hidden")+", C = "+labels[2]+(wall?". Pyramid top "+labels[5]:". Total "+labels[6])}>
        {wall?labels.slice(0,6).map((text,i)=>{
          const x=[79,225,371,152,298,225][i],y=i<3?181:i<5?111:41;
          return <g key={i}>
            <rect x={x-70} y={y-30} width="140" height="60" rx="4" className={i===1?s.span:s.axis}/>
            <text x={x} y={y+6} textAnchor="middle">{!reveal&&i===1?"B = ?":text}</text>
          </g>;
        }):<>
          <text x="225" y="31" textAnchor="middle">Total {labels[6]}</text>
          {[a,b,c].map((n,i)=><g key={i}>
            <rect x={18+414*[0,a,a+b][i]/(a+b+c)} y="55" width={414*n/(a+b+c)} height="57" fill={["var(--jade)","var(--copper)","currentColor"][i]}/>
            <text textAnchor="middle" x={75+150*i} y="149">{"ABC"[i]} = {i===1&&!reveal?"?":labels[i]}</text>
          </g>)}
        </>}
      </svg>
      <p>Each piece represents 1/{unit} of a unit.</p>
      <button type="button" onClick={()=>change(4,1-wall)}>{wall?"Join lengths":"Build pyramid"}</button>
      <button type="button" onClick={()=>change(5,1-reveal)}>{reveal?"Hide B":"Reveal B"}</button>
    </div>;
  }
  const {den,left,right,after,trade,whole,valid}=difference(v),[a,,,c,,,step]=v;
  const moved=step>1&&!!trade,scale=176/den;
  const bars:[string,number,number][]=[["A",moved?a-1:a,moved?after:left],["B",c,right]];
  if(step===3)bars.push(["A − B",whole,after-right]);
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 448 266" aria-label={valid?bars.map(([name,w,n])=>name+" has "+w+" wholes and "+n+" parts out of "+den).join(". "):"Use proper fractions with A at least B"}>
      {valid?bars.map(([name,w,n],i)=><g key={name} transform={"translate(20 "+(9+84*i)+")"}>
        <text x="0" y="19">{name} · {w} whole{w===1?"":"s"} + {n}/{den}</text>
        <rect x="0" y="32" width={176*(i===0&&moved?2:1)} height="35" className={s.axis}/>
        <rect x="0" y="32" width={scale*n} height="35" fill={i===1?"var(--copper)":"var(--jade)"}/>
        {den<=36&&Array.from({length:den*(i===0&&moved?2:1)-1},(_,j)=>
          <path key={j} d={"M"+((j+1)*scale)+" 32v35"} stroke={j<n?"var(--page)":"currentColor"} opacity=".6" strokeWidth="1.4"/>)}
        {i===0&&moved&&<path d="M176 27v45" className={s.axis}/>}
      </g>):<text x="224" y="126" textAnchor="middle">Use proper parts with A at least B.</text>}
    </svg>
    <p>{!valid?"Change the amounts to try again.":step===1?"Compare the fractional strips.":step===2?trade?"One whole has moved into the strip.":"The first strip already covers the second.":"Subtract both the wholes and the parts, then simplify."}</p>
    {["Compare","Regroup","Subtract"].map((t,i)=><button type="button" key={t} onClick={()=>change(6,i+1)} aria-pressed={i+1===step}>{t}</button>)}
  </div>;
}
