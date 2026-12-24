import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {angleCheck,lengthCheck,type FormEquationsModel} from "@/lib/public-s8-constructing-and-solving-equations-tools";

export default function FormEquationsLab({model,values:v,change}:ActivityProps<FormEquationsModel>){
  const [a,b,c,d,x,show]=v;
  if(model==="s8Age"){
    const scale=287/(a+b+c);
    return <div className={s.lab}>
      <svg viewBox="0 0 336 194" role="img" aria-label={"Ages now "+a+" and "+(a+b)+". Add "+c+" to each."}>
        {[a,a+b].map((age,i)=><g key={i} transform={"translate(20 "+(i*78+26)+")"}>
          <text>Now {age} · add {c}</text>
          <rect y="11" width={age*scale} height="32" fill="var(--jade)" fillOpacity=".25" stroke="currentColor"/>
          <rect y="11" x={age*scale} width={c*scale} height="32" fill="var(--copper)" fillOpacity=".5" stroke="currentColor"/>
          {!!d&&<text x="287" textAnchor="end">Then {age+c}</text>}
        </g>)}
        <text x="166" y="177" textAnchor="middle">{d?"Total "+(2*a+b+2*c)+" · gap "+b:"Predict the sum and difference."}</text>
      </svg>
      <button type="button" disabled={c===20} onClick={()=>change(2,c+1)}>One year later</button>
      <button type="button" onClick={()=>change(3,1-d)}>{d?"Hide totals":"Show totals"}</button>
    </div>;
  }
  if(model==="s8AnglePair"){
    const {total,other,remaining,gap}=angleCheck(v);
    const pt=(r:number,deg:number)=>[170+r*Math.cos(deg*Math.PI/180),171-r*Math.sin(deg*Math.PI/180)].join(" ");
    return <div className={s.lab}>
      <p>x = {a}° · second angle = {b===1?"":b}x{c?" + "+c:""}</p>
      <svg viewBox="0 0 340 210" role="img" aria-label={"First angle "+a+" degrees. Total "+total+" degrees."+(x?" Remaining "+remaining+" degrees, proposed "+other+" degrees.":"")}>
        <path d={"M"+pt(149,total)+"L170 171H319"} className={s.axis}/>
        {!!d&&<path d="M185 171v-15h-15" className={s.axis}/>}
        <path d={"M170 171L"+pt(139,a)} className={s.line}/>
        <path d={"M"+pt(66,0)+"A66 66 0 0 0 "+pt(66,a)} className={s.span}/>
        <path d={"M"+pt(85,a)+"A85 85 0 0 0 "+pt(85,total)} className={s.guide}/>
        <text x="25" y="197">Total {total}°</text><text x="204" y="197">First {a}°</text>
      </svg>
      {!!x&&<p aria-live="polite">Space {remaining}° · proposed {other}° · {gap===0?"Exact fit":Math.abs(gap)+(gap>0?"° short":"° too much")}</p>}
      <button type="button" onClick={()=>change(3,1-d)}>{d?"Straight line":"Right angle"}</button>
      <button type="button" onClick={()=>change(4,1-x)}>{x?"Hide values":"Compare angles"}</button>
    </div>;
  }
  const {top,bottom,equal}=lengthCheck(v),scale=274/Math.max(top,bottom);
  const name=(k:number,m:number)=>(k===1?"":k)+"x"+(m?" + "+m:"");
  return <div className={s.lab}>
    <svg viewBox="0 0 342 206" role="img" aria-label={"Marked sides "+name(a,b)+" and "+name(c,d)+". Trial "+x+(equal?" fits.":" gives different widths.")}>
      <path d={"M27 45V155M"+(27+top*scale)+" 45v110"} className={equal?s.axis:s.guide}/>
      {[top,bottom].map((length,i)=><g key={i} transform={"translate(27 "+(45+110*i)+")"}>
        <path d={"M0 0H"+length*scale} className={s.line}/>
        <path d={"M"+(length*scale/2-3)+" -8l6 16"} className={s.axis}/>
        <circle cx={length*scale} r="4" fill="currentColor"/>
        <text y={i?30:-18}>{i?name(c,d):name(a,b)}{show?" = "+length:""}</text>
      </g>)}
      <text x="164" y="105" textAnchor="middle" stroke="var(--page)" strokeWidth="5" paintOrder="stroke">x = {x} · {equal?"Sides match":"Adjust x"}</text>
    </svg>
    <button type="button" onClick={()=>change(4,x-.5)} disabled={x<=1}>Reduce x</button>
    <button type="button" onClick={()=>change(4,x+.5)} disabled={x>=25}>Increase x</button>
    <button type="button" onClick={()=>change(5,1-show)}>{show?"Hide lengths":"Show lengths"}</button>
  </div>;
}
