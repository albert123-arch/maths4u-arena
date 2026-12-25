import type {ActivityProps} from "@/lib/public-activities";
import {cardGrid9,figureRoot9,radicalLaw9,rootCards9,signedRoot9,type RationalTypes9Model} from "@/lib/public-s9-rational-and-irrational-numbers-tools";
import s from "./curve-plane.module.css";

export default function RationalTypes9Lab({model,values:v,change}:ActivityProps<RationalTypes9Model>){
  const [m,n,mode,reveal,show]=v;
  if(model==="s9RootCards"){
    const {pairs,pick}=cardGrid9(v);
    return <div className={s.lab}>
      <p>{pick?"√"+rootCards9[m-1]+" × √"+rootCards9[n-1]+" = √"+(pick.x*pick.y):"Select two different cards."}</p>
      <svg viewBox="0 0 460 264" role="img" aria-label={"Ten possible pairs. "+(mode?pairs.map(p=>p.x+" with "+p.y+" "+(p.whole?"rational":"irrational")).join(", "):"Choose a cell using the two card numbers")}>
        {rootCards9.map((x,i)=><g key={i} textAnchor="middle">
          <text x={79+78*i} y="25">√{x}</text>
          <text x="31" y={60+45*i}>√{x}</text>
        </g>)}
        {pairs.map(p=><g key={p.i+"."+p.j} transform={"translate("+(79+78*(p.j-1))+" "+(54+45*(p.i-1))+")"}>
          <rect x="-34" y="-19" width="68" height="38" rx="7" stroke={p===pick?"var(--copper)":"currentColor"} strokeWidth={p===pick?4:1} fill="var(--jade)" fillOpacity={p===pick?.27:.08}/>
          <text y="6" textAnchor="middle">{mode?(p.whole?"R":"I"):"√"+(p.x*p.y)}</text>
        </g>)}
      </svg>
      <button type="button" onClick={()=>change(1,n%5+1)}>Next second card</button>
      <button type="button" aria-pressed={!!mode} onClick={()=>change(2,1-mode)}>Classify pairs</button>
      {!!mode&&<p>Rational pairs · {pairs.filter(p=>p.whole).length} of {pairs.length}</p>}
    </div>;
  }
  if(model==="s9RootFigure"){
    const r=figureRoot9(v),scale=Math.min(310/r.a,168/r.b),x=r.a*scale,y=r.b*scale;
    return <div className={s.lab}>
      <p>{["Rectangle area","Right triangle area","Diagonal length"][mode]}</p>
      <svg role="img" viewBox="0 0 460 246" aria-label={"Perpendicular sides √"+m+" and √"+n}>
        <g transform={"translate("+(250-x/2)+" "+(103+y/2)+")"}>
          <path d={"M0 0H"+x+"V"+(-y)+"H0Z"} className={s.guide}/>
          <path d={"M0 0H"+x+(mode===1?"L0 "+(-y):"V"+(-y)+"H0")+"Z"} stroke="currentColor" strokeWidth="2" fill="var(--jade)" fillOpacity=".24"/>
          <path d="M0 -7H7V0" className={s.axis}/>
          {mode===2&&<path d={"M0 "+(-y)+"L"+x+" 0"} className={s.span}/>}
          <text x={x/2} y="26" textAnchor="middle">√{m}</text>
          <text x="-9" y={6-y/2} textAnchor="end">√{n}</text>
        </g>
      </svg>
      <button type="button" onClick={()=>change(2,(mode+1)%3)}>Change measure</button>
      <button type="button" aria-pressed={!!reveal} onClick={()=>change(3,1-reveal)}>Show exact test</button>
      {!!reveal&&<p>√{r.squareValue}{r.divisor===2?" ÷ 2":""} · {r.answer}</p>}
    </div>;
  }
  if(model==="s9RadicalLaw"){
    const t=radicalLaw9(v),values=[t.a,t.b,t.value],k=163/Math.max(...values.map(Math.abs));
    return <div className={s.lab}>
      <p>√{m} {t.operator} {reveal?"(−√"+n+")":"√"+n}</p>
      <svg role="img" aria-label={"Signed values, rounded to four decimal places. "+values.map(x=>x.toFixed(4)).join(", ")} viewBox="0 0 480 196">
        <path d="M250 8V183" className={s.guide}/>
        {values.map((x,i)=><g key={i} transform={"translate(0 "+(35+60*i)+")"}>
          <text x="12" y="5">{["First","Next","Result"][i]}</text>
          <path d="M81 0H430" className={s.grid}/>
          <path d={"M250 0h"+x*k} className={i===2?s.span:s.line}/>
          <circle cx={250+x*k} cy="0" r="6" className={i===2?s.point:s.partner}/>
          <text x="250" y="-10" textAnchor="middle">{x.toFixed(4)}</text>
        </g>)}
      </svg>
      <p>Display rounded to four decimal places</p>
      <button type="button" onClick={()=>change(2,(mode+1)%3)}>Next operation</button>
      <button type="button" aria-pressed={!!reveal} onClick={()=>change(3,1-reveal)}>Negate second</button>
      <button type="button" aria-pressed={!!show} onClick={()=>change(4,1-show)}>Test type</button>
      {!!show&&<p>Exact result · {t.exact}</p>}
    </div>;
  }
  const r=signedRoot9(v),x=(a:number)=>40+400*(a+36)/180;
  return <div className={s.lab}>
    <p>Square root of {m} · display {r.display}</p>
    <svg role="img" aria-label={"Target "+m+" compared with non-negative squares up to 144"} viewBox="0 0 480 147">
      <path d="M40 70H440" className={s.axis}/>
      <path d={"M"+x(0)+" 70H440"} className={s.line}/>
      {Array.from({length:13},(_,i)=><g key={i}>
        <path d={"M"+x(i*i)+" 65v10"} className={s.axis}/>
        {(i===0||i>=4)&&<text x={x(i*i)} y={i%2?119:98} textAnchor="middle">{i*i}</text>}
      </g>)}
      <circle className={s.point} cx={x(m)} cy="70" r="7"/>
      <text x={x(m)} y="44" textAnchor="middle">{m}</text>
    </svg>
    <button type="button" onClick={()=>change(1,(n+1)%9)}>Change precision</button>
    <button type="button" onClick={()=>change(0,m<0?-m:-Math.min(m||1,36))}>Try {m<0?-m:-Math.min(m||1,36)}</button>
    <button type="button" aria-pressed={!!mode} onClick={()=>change(2,1-mode)}>Classify root</button>
    {!!mode&&<p>{r.answer}</p>}
  </div>;
}
