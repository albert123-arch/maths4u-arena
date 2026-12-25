import type {ActivityProps} from "@/lib/public-activities";
import {balance9,tryFactors9,type Inspect9Model} from "@/lib/public-s9-expanding-by-inspection-tools";
import s from "./curve-plane.module.css";

export default function Inspect9Lab({model,values:v,change}:ActivityProps<Inspect9Model>){
  if(model==="s9BorderProof"){
    const {high,wide,side,report}=balance9(v),d=v[2],show=!!v[3],unit=306/wide;
    const a=side*unit,g=d*unit,h=Math.max(0,high*unit);
    return <div className={s.lab}>
      <p>Square side {side} · shift {d}</p>
      <svg role="img" viewBox="0 0 382 364" aria-label={high>0?"Square side "+side+" compared with rectangle "+wide+" by "+high:"The height must be positive"}>
        <g transform="translate(34 26)">
          <rect width={a} height={a} className={s.line}/>
          {high>0&&<>
            <rect width={a+g} height={h} className={s.other}/>
            <rect y={h} width={a} height={g} fill="var(--copper)" opacity=".24"/>
            <rect x={a} width={g} height={h} fill="var(--jade)" opacity=".32"/>
            {show&&<rect x={h} y={h} width={g} height={g} className={s.span}/>}
            <text textAnchor="middle" x={(a+g)/2} y="-7">{wide}</text>
            <text textAnchor="middle" x={a/2} y={a+22}>{side}</text>
            <text x="-5" textAnchor="end" y={h/2+5}>{high}</text>
          </>}
        </g>
      </svg>
      {high>0?<><p>New sides {wide} and {high}</p>
        <button type="button" aria-pressed={show} onClick={()=>change(3,1-v[3])}>Compare areas</button>
        {show&&<><p>Lost {side} × {d} · gained {high} × {d}</p><p>{report}</p></>}
      </>:<p>Reduce the shift to keep both sides positive.</p>}
      <button type="button" onClick={()=>change(2,0)}>Restore square</button>
    </div>;
  }
  const [b,c,u,v2,shown,pairsShown]=v,{sum,product,target,pairs,report}=tryFactors9(v);
  return <div className={s.lab}>
    <p>Target · {target}</p>
    <svg viewBox="0 0 386 200" role="img" aria-label={"Try "+u+" and "+v2+". Match a sum of "+b+" and a product of "+c}>
      <path d="M96 52L96 130M290 52L290 130M96 52L290 130M290 52L96 130" className={s.guide}/>
      {[u,v2].map((n,i)=><g key={i}>
        <rect x={14+194*i} y="6" width="164" height="46" rx="8" className={s.line}/>
        <text x={96+194*i} y="36" textAnchor="middle">x {n<0?"−":"+"} {Math.abs(n)}</text>
      </g>)}
      {[sum,product].map((n,i)=><g key={i}>
        <rect x={14+194*i} y="130" width="164" height="60" rx="8" className={shown&&n===[b,c][i]?s.line:s.other}/>
        <text x={96+194*i} y="155" textAnchor="middle">{i?"Product":"Sum"} {shown?n:"?"}</text>
        <text x={96+194*i} y="178" textAnchor="middle">Need {i?c:b}</text>
      </g>)}
    </svg>
    <button type="button" aria-pressed={!!shown} onClick={()=>change(4,1-shown)}>Check both</button>
    <button type="button" aria-pressed={!!pairsShown} onClick={()=>change(5,1-pairsShown)}>Factor pairs</button>
    {!!shown&&<p>{report}</p>}
    {!!pairsShown&&<p>Pairs within −15 to 15 · {pairs.map(p=>"("+p.join(", ")+")").join(" · ")||"None"}</p>}
  </div>;
}
