import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {cardTrial,measureAreas,roundingCuts,type SignificantRoundingModel} from "@/lib/public-s8-rounding-tools";
import {decimalString} from "@/lib/public-rounding-tools";

export default function SignificantRoundingLab({model,values:v,change}:ActivityProps<SignificantRoundingModel>){
  const [n,p,k,show,open]=v;
  if(model==="s8Shuffle"){
    const {source,order,answer}=cardTrial(v);
    return <div className={s.lab}>
      <svg viewBox="0 0 352 141" role="img" aria-label={source+" to "+k+" significant figures"+(open?" gives "+answer:"")}>
        {order.map((digit,i)=><g key={i} transform={"translate("+(15+i*53+(i>=p?9:0))+" 14)"}>
          <rect width="46" height="60" rx="6" stroke="currentColor" fill="var(--jade)" fillOpacity=".13"/>
          <text x="23" y="36" textAnchor="middle">{digit}</text>
        </g>)}
        <circle cx={16+p*53} cy="69" r="4.5" fill="var(--copper)"/>
        <text x="176" y="113" textAnchor="middle">{k} s.f. · {open?answer:"Predict the answer"}</text>
      </svg>
      <button type="button" onClick={()=>change(0,(n+1)%6)}>Rotate cards</button>
      <button type="button" onClick={()=>change(3,1-show)}>Reverse cards</button>
      <button type="button" onClick={()=>change(4,1-open)}>{open?"Cover answer":"Reveal answer"}</button>
    </div>;
  }
  if(model==="s8AreaPrecision"){
    const {a,b,estimate,area,final}=measureAreas(v),w=n/100,h=p/100;
    const scale=Math.min(290/Math.max(w,+a),122/Math.max(h,+b));
    return <div className={s.lab}>
      <p>{decimalString(n,2)} × {decimalString(p,2)} · estimate at {k} s.f.</p>
      <svg viewBox="0 0 350 185" role="img" aria-label={"Rectangle "+w+" by "+h+(show?", dashed outline "+a+" by "+b:"")}>
        <rect x="26" y={140-h*scale} width={w*scale} height={h*scale} fill="var(--jade)" fillOpacity=".2" stroke="currentColor"/>
        {!!show&&<rect x="26" y={140-(+b)*scale} width={(+a)*scale} height={(+b)*scale} className={s.other}/>}
        <text x="175" y="170" textAnchor="middle">{show?"Dashed · "+a+" × "+b:"Predict the rounded lengths"}</text>
      </svg>
      {!!show&&<p aria-live="polite">Estimate {estimate} · exact {Number(area)} · final {final}</p>}
      <button type="button" onClick={()=>change(3,1-show)}>{show?"Hide areas":"Compare areas"}</button>
    </div>;
  }
  const r=roundingCuts(v);
  const digits=r.source.split(".").join(""),units=digits.length-p,extent=Math.max(units+k,units+r.cut,digits.length);
  const dx=Math.min(26,300/extent),start=(350-extent*dx)/2;
  return <div className={s.lab}>
    <p>{r.source} · compare {k} s.f. with {k} d.p.</p>
    <svg viewBox="0 0 350 195" role="img" aria-label={r.source+" cut at "+k+" significant figures and "+k+" decimal places"+(show?". Results "+r.sf+" and "+r.dp:"")}>
      {[r.cut,k].map((pos,i)=><g key={i} transform={"translate(0 "+(13+89*i)+")"}>
        <text x="175" y="15" textAnchor="middle">{i?"Decimal places":"Significant figures"}{show?" · "+(i?r.dp:r.sf):""}</text>
        {digits.padEnd(extent,"0").split("").map((d,j)=><text key={j} x={start+(j+.5)*dx} y="60" textAnchor="middle" opacity={j>=digits.length ? .55 : 1}>{d}</text>)}
        <path d={"M"+(start+(units+pos)*dx)+" 29v47"} className={s.span}/>
        <circle cx={start+units*dx} cy="65" r="3" fill="currentColor"/>
      </g>)}
    </svg>
    {!!show&&<p aria-live="polite">{r.agree?"Same value":"Different values"}</p>}
    <button type="button" onClick={()=>change(3,1-show)}>{show?"Cover results":"Compare results"}</button>
    <button type="button" onClick={()=>change(1,p+1)} disabled={p===7}>One place smaller</button>
  </div>;
}
