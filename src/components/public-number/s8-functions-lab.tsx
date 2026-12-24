import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {readRate,completeUnits,drainRule,stepBorder,throughOne,type ContextFunctions8Model} from "@/lib/public-s8-functions-tools";

export default function ContextFunctions8Lab({model,values:v,change}:ActivityProps<ContextFunctions8Model>){
  const [a,b,x,k,guide]=v;
  if(model==="s8RoadPair"){
    const A=a*guide+b,B=x*guide+k,X=56+34*guide,Y=(z:number)=>230-190*z/Math.max(1,10*a+b,10*x+k);
    return <div className={s.lab}>
      <svg role="img" viewBox="0 0 440 296" aria-label={"After "+guide+" hours A is at "+A+" km, B at "+B+" km."}>
        <text x="222" y="22" textAnchor="middle">Position on road (km)</text>
        <path d="M56 31V230H411" className={s.axis}/>
        {Array.from({length:6},(_,i)=><text key={i} x={56+68*i} y="253" textAnchor="middle">{2*i}</text>)}
        <line x1={56} y1={Y(b)} x2={396} y2={Y(10*a+b)} className={s.line}/>
        <line x1={56} y1={Y(k)} x2={396} y2={Y(10*x+k)} className={s.other}/>
        <path d={"M"+X+" 35V230"} className={s.guide}/>
        <circle cx={X} cy={Y(A)} r="9" className={s.partner}/>
        <circle cx={X} cy={Y(B)} r="5" className={s.point}/>
        <text x="221" y="283" textAnchor="middle">Hours · {guide}</text>
      </svg>
      <p>A (solid) · {A} km. B (dashed) · {B} km.</p>
      <button type="button" disabled={guide>=10} onClick={()=>change(4,guide+.5)}>Half an hour later</button>
    </div>;
  }
  if(model==="s8CompleteUnits"){
    const {n,next,spare}=completeUnits(v),scale=382/next;
    return <div className={s.lab}>
      <svg role="img" viewBox="0 0 440 165" aria-label={"Elapsed "+x+" minutes, setup "+a+" minutes, "+n+" completed"}>
        <text x="220" y="27" textAnchor="middle">Elapsed · {x} min</text>
        <rect x="28" y="64" width={a*scale} height="43" fill="var(--copper)"/>
        {Array.from({length:n+1},(_,i)=><rect key={i} x={28+(a+b*i)*scale} y="64" width={scale*b} height="43" fill="var(--jade)" fillOpacity={i<n?1:.14} stroke="var(--page)" strokeWidth=".8"/>)}
        <path d={"M"+(28+x*scale)+" 40v80"} className={s.axis}/>
        <text x="220" y="146" textAnchor="middle">{x<a?"Setting up":n+" complete · "+spare+" min into next item"}</text>
      </svg>
      <p>Orange · setup. Each block after setup takes {b} min.</p>
      <button type="button" disabled={next>180} onClick={()=>change(2,next)}>Next completion</button>
    </div>;
  }
  if(model==="s8StepBorder"){
    const {w,h}=stepBorder(v),u=Math.min(335/w,190/h),right=55+w*u,top=225-h*u,left=right-a*u,low=top+a*u;
    return <div className={s.lab}>
      <svg role="img" viewBox="0 0 440 282" aria-label={"Width "+w+", height "+h+(k?", full rectangle":", square of side "+a+" removed at top right")}>
        <path d={"M55 225H"+right+"V"+top+"H55Z"} className={s.guide}/>
        <path d={"M55 "+top+"V225H"+right+"V"+(k?top:low)+(k?"":"H"+left+"V"+top)+"Z"} fill="var(--jade)" fillOpacity=".14" stroke="var(--jade)" strokeWidth="3"/>
        <path d={k?"M"+left+" "+top+"H"+right+"V"+low:"M"+left+" "+top+"V"+low+"H"+right} className={s.span}/>
        <text x={(55+right)/2} y="254" textAnchor="middle">2x + {b} = {w}</text>
        <text x="47" y={(225+top)/2+5} textAnchor="end">{h}</text>
        <text x={left} y={top-10} textAnchor="middle">x = {a}</text>
      </svg>
      <p>Height = x + {x}. Each highlighted side has length {a}.</p>
      <button type="button" onClick={()=>change(3,1-k)}>{k?"Cut out square":"Restore corner"}</button>
    </div>;
  }
  if(model==="s8ThroughOne"){
    const {c,at}=throughOne(v),max=Math.max(6,Math.abs(c)+6*Math.abs(x)),X=(t:number)=>220+t*30,Y=(n:number)=>142-118*n/max;
    return <div className={s.lab}>
      <svg viewBox="0 0 440 303" role="img" aria-label={"Line through ("+a+", "+b+") with rate "+x+" and starting value "+c+". Test output "+at}>
        <path d="M27 142H416M220 12V270" className={s.axis}/>
        <text x="421" y="149">x</text><text x="232" y="21">y</text>
        <line x1={40} y1={Y(c-6*x)} x2={400} y2={Y(c+6*x)} className={s.line}/>
        <path d={"M"+X(k)+" 142V"+Y(at)+"H220"} className={s.guide}/>
        <circle cx={X(a)} cy={Y(b)} r="9" className={s.point}/>
        <circle cx={X(k)} cy={Y(at)} r="5" className={s.partner}/>
        <text x="220" y="293" textAnchor="middle">Fixed ({a}, {b}) · test ({k}, {at})</text>
      </svg>
      <button type="button" onClick={()=>change(2,x===5?-5:x+1)}>Try another rate</button>
    </div>;
  }
  const drain=model==="s8DrainRule";
  const {empty,raw,actual}=drainRule(drain?v:[1,1,0]),{total}=readRate(v);
  const bound=drain?Math.max(x,empty)*1.1:Math.max(6,Math.ceil(x)+1);
  const upper=drain?a:Math.max(1,a*bound+b),lower=drain&&k?Math.min(0,a-b*bound):0;
  const X=(t:number)=>60+332*t/bound,Y=(n:number)=>231-(n-lower)*174/(upper-lower);
  const valid=drain||!k||Number.isInteger(x),output=drain?actual:total;
  return <div className={s.lab}>
    <svg viewBox="0 0 440 281" role="img" aria-label={drain?"Water begins at "+a+" litres, empties at "+Number(empty.toFixed(3))+" minutes and measures "+actual+" litres at minute "+x:!valid?"A whole input is required.":"Rate "+a+", initial value "+b+", point ("+x+", "+total+")"}>
      <text x="220" y="22" textAnchor="middle">{valid?(drain?"Water (L)":"Output")+" · "+output:"Choose a whole input"}</text>
      <path d={"M60 40V245M48 "+Y(0)+"H407"} className={s.axis}/>
      <text x="52" y={Y(drain?a:b)+5} textAnchor="end">{drain?a:b}</text>
      {drain?<><path d={"M60 "+Y(a)+"L"+X(empty)+" "+Y(0)+"H392"} className={s.line}/>
        {k===1&&<path d={"M"+X(empty)+" "+Y(0)+"L392 "+Y(a-b*bound)} className={s.other}/>}
        {k===1&&raw<0&&<circle cx={X(x)} cy={Y(raw)} r="6" className={s.point}/>}</>:k?
        Array.from({length:bound+1},(_,i)=><circle key={i} cx={X(i)} cy={Y(a*i+b)} r="4" className={s.partner}/>):
        <line x1="60" x2="392" y1={Y(b)} y2={Y(a*bound+b)} className={s.line}/>}
      {valid&&(guide||drain)?<path d={"M60 "+Y(output)+"H"+X(x)+"V"+Y(0)} className={s.guide}/>:null}
      {valid&&<circle cx={X(x)} cy={Y(output)} r="7" className={s.point}/>}
      <text x="220" y="270" textAnchor="middle">{drain?"Minutes":"Input x"} · {x}</text>
    </svg>
    {drain?<button type="button" aria-pressed={!!k} onClick={()=>change(3,1-k)}>Extend formula</button>:<>
      <button type="button" onClick={()=>change(3,1-k)}>{k?"Connect points":"Whole inputs only"}</button>
      <button type="button" aria-pressed={!!guide} onClick={()=>change(4,1-guide)}>Trace point</button>
    </>}
  </div>;
}
