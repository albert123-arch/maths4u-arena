import type {ActivityProps} from "@/lib/public-activities";
import {blocks,termPyramid,type LikeTermsModel} from "@/lib/public-s7-like-terms-tools";
import {unitTerm} from "@/lib/public-simplifying-tools";
import s from "./curve-plane.module.css";

export default function LikeTermsLab({model,values:v,change}:ActivityProps<LikeTermsModel>){
  const [a,b,c,d,k]=v;
  if(model==="s7Pyramid"){
    const values=termPyramid(v).map((t,i)=>i===k-1?"?":t);
    return <div className={s.lab}>
      <svg viewBox="0 0 390 221" role="img" aria-label={values.map((t,i)=>blocks[i]+" "+t).join(", ")}>
        {values.map((t,i)=>{
          const x=[67,195,323,131,259,195][i],y=i<3?180:i<5?110:40;
          return <g key={i}>
            <rect x={x-61} y={y-32} width="122" height="64" className={i===k-1?s.other:s.line} rx="6"/>
            <text x={x} y={y+7} textAnchor="middle" style={{fontSize:t.length>7?19:22}}>{t}</text>
          </g>;
        })}
      </svg>
      <button type="button" onClick={()=>change(3,1-d)}>Use {d?"x":"y"} in centre</button>
      <p>Cover one brick</p>
      {blocks.map((t,i)=><button type="button" key={t} aria-pressed={k===i+1} onClick={()=>change(4,k===i+1?0:i+1)}>{t}</button>)}
      <button type="button" onClick={()=>change(4,0)}>Reveal wall</button>
    </div>;
  }
  if(model==="s7Products"){
    const labels=[unitTerm(a,"xy"),unitTerm(b,k?"xy":"yx"),unitTerm(c,"x"),unitTerm(d,"y")];
    return <div className={s.lab}>
      <p>Combine the cards with the same letters</p>
      <svg viewBox="0 0 360 224" role="img" aria-label={"Signed terms "+labels.join(", ")+". The top row has matching letter parts."}>
        {labels.map((t,i)=>{
          const x=i%2?263:97,y=i<2?51:171;
          return <g key={i}>
            <rect x={x-64} y={y-34} width="128" height="68" rx="6" className={i<2?s.line:s.axis}/>
            <text x={x} y={y+8} textAnchor="middle" style={{fontSize:23}}>{t}</text>
          </g>;
        })}
        <path d="M161 51H199" className={s.line}/>
        <text x="180" y="116" textAnchor="middle">xy = yx</text>
      </svg>
      <button type="button" onClick={()=>change(4,1-k)}>{k?"Restore yx":"Rewrite as xy"}</button>
    </div>;
  }
  const units=Math.ceil(Math.max(a/b,c/d)),w=322/units;
  return <div className={s.lab}>
    <p>{k?"Subtract the second row":"Add the two rows"}</p>
    <svg viewBox="0 0 362 252" role="img" aria-label={a+" over "+b+" of x "+(k?"minus ":"plus ")+c+" over "+d+" of x"}>
      {[[a,b],[c,d]].map(([top,den],i)=><g key={i} transform={"translate(20 "+(12+119*i)+")"}>
        <text x="0" y="18">{top}/{den} of x</text>
        {Array.from({length:units*den},(_,j)=><rect key={j} x={j*w/den} y="32" width={w/den} height="42" fill={j<top?i?"var(--copper)":"var(--jade)":"none"} fillOpacity=".44" stroke="currentColor"/>)}
        {Array.from({length:units},(_,j)=><g key={j}>
          <path d={"M"+(j*w+1)+" 79v7h"+(w-2)+"v-7"} className={s.axis}/>
          <text x={(j+.5)*w} y="107" textAnchor="middle">x</text>
        </g>)}
      </g>)}
    </svg>
    {["Add strips","Subtract strips"].map((t,i)=><button type="button" key={t} aria-pressed={i===k} onClick={()=>change(4,i)}>{t}</button>)}
  </div>;
}
