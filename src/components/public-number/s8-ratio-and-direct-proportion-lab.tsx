import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {compareFirst8,possible8,scaleRule8,type RatioDirect8Model} from "@/lib/public-s8-ratio-and-direct-proportion-tools";

export default function RatioDirect8Lab({model,values:v,change}:ActivityProps<RatioDirect8Model>){
  const [a,b,c,d,show]=v;
  if(model==="s8WholeBars"){
    const {left,right,den}=compareFirst8(v);
    return <div className={s.lab}>
      <svg role="img" viewBox="0 0 440 207" aria-label={"First share in A "+a+" out of "+(a+b)+", B "+c+" out of "+(c+d)}>
        {[[a,a+b,left],[c,c+d,right]].map(([num,total,n],i)=><g key={i} transform={"translate(20 "+(i*92+10)+")"}>
          <text x="2" y="22">{i?"B":"A"} · {num}/{total}{show===1&&" = "+n+"/"+den}</text>
          <rect y="36" width="400" height="36" fill="var(--copper)" fillOpacity=".35"/>
          <rect y="36" width={400*num/total} height="36" fill="var(--jade)"/>
          <rect y="36" width="400" height="36" className={s.axis}/>
        </g>)}
        <line x1={20+400*a/(a+b)} x2={20+400*a/(a+b)} y1="46" y2="184" className={s.guide}/>
      </svg>
      <button type="button" aria-pressed={!!show} onClick={()=>change(4,1-show)}>Common denominator</button>
    </div>;
  }
  if(model==="s8BatchTest"){
    const {below,above,size,p,q}=possible8(v),end=below+size;
    return <div className={s.lab}>
      <svg role="img" viewBox="0 0 440 175" aria-label={"Proposed total "+c+". Each complete batch has "+p+" and "+q+" objects."}>
        <text x="220" y="23" textAnchor="middle">One batch · {p} + {q}</text>
        <path d="M53 96H387M53 84V108M387 84V108" className={s.axis}/>
        <text x="53" y="139" textAnchor="middle">{below}</text><text x="387" y="139" textAnchor="middle">{end}</text>
        <circle cx={53+334*(c-below)/size} cy="96" r="8" className={s.point}/>
        <text x={53+334*(c-below)/size} y="70" textAnchor="middle">{c}</text>
      </svg>
      <button type="button" disabled={below===0||below===c} onClick={()=>change(2,below)}>Round down to a batch</button>
      <button type="button" disabled={above>1000||above===c} onClick={()=>change(2,above)}>Round up to a batch</button>
    </div>;
  }
  const {first,second}=scaleRule8(v),factor=Math.max(1,c);
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 440 210" aria-label={"Factor "+c+" takes "+a+" and "+b+" to "+first+" and "+second}>
      {[a,b].map((n,i)=><g key={i} transform={"translate(37 "+(i*100+8)+")"}>
        <path d="M0 55H366M0 47V63M366 47V63" className={s.axis}/>
        <text y="22">{i?"Second":"First"} · {n} × {c} = {n*c}</text>
        {d===1&&<rect x={366/factor-8} y="47" width="16" height="16" className={s.span}/>}
        <circle cx={366*c/factor} cy="55" r="5" className={s.partner}/>
        <text y="88">0</text><text x="366" y="88" textAnchor="middle">{n*factor}</text>
      </g>)}
    </svg>
    <button type="button" aria-pressed={!!d} onClick={()=>change(3,1-d)}>Mark original pair</button>
  </div>;
}
