import type {ActivityProps} from "@/lib/public-activities";
import {firstBeyond,rayRule,rayTrial,type OpenIntervalsModel} from "@/lib/public-s7-open-intervals-tools";
import s from "./curve-plane.module.css";

export default function OpenIntervalsLab({model,values:v,change}:ActivityProps<OpenIntervalsModel>){
  const [b,right,x,spacing=1]=v,sign=right?1:-1,rule=rayRule(v);
  const integers=model==="s7NextInteger",compare=model==="s7PointOrRay";
  const step=integers?1:spacing,centre=integers?Math.round(b):b,axis=(n:number)=>202+44*(n-centre)/step;
  const edge=axis(b),arrow=202+190*sign,first=firstBeyond(v),{equal,inside}=rayTrial(v);
  const label="Hollow circle at "+b+", arrow "+(right?"right":"left")+". ";
  const trial="Test "+x+(equal?" at the open end":inside?" inside":" outside");
  function line(y:number,point=false){
    return <g transform={"translate(0 "+y+")"}>
      <path d="M10 0H394" className={s.axis}/>
      {Array.from({length:9},(_,i)=>{
        const value=centre+(i-4)*step;
        return <g key={i}>
          <path d={"M"+axis(value)+" -7v14"} className={s.axis}/>
          <text x={axis(value)} y="31" style={{fontSize:14}} textAnchor="middle">{value}</text>
        </g>;
      })}
      {point?<circle cx={edge} cy="0" r="8" className={s.partner}/>:<>
        <path d={"M"+edge+" 0H"+arrow+"l"+(-sign*10)+" -8m"+(sign*10)+" 8l"+(-sign*10)+" 8"} className={s.line}/>
        <circle cx={edge} cy="0" r="8" className={s.axis} style={{fill:"var(--page)",strokeWidth:3}}/>
      </>}
      {integers?<>
        <text x={edge} y="-47" textAnchor="middle">End {b}</text>
        {!!x&&first.map(n=><circle key={n} cx={axis(n)} cy="0" r="7" className={s.point}/>)}
      </>:Math.abs(b-x)<=4*step&&<path d={"M"+axis(x)+" -12l-8 -13h16Z"} fill="var(--copper)"/>}
    </g>;
  }
  return <div className={s.lab}>
    <p>{integers?rule:"Trial x = "+x}</p>
    <svg viewBox={compare?"0 0 404 275":"0 0 404 143"} role="img" aria-label={(compare?"Solid point at "+b+". ":"")+label+(integers?(x?"Marked "+first.join(", "):"Integer ticks"):trial)}>
      {compare&&<>
        <text x="202" y="21" textAnchor="middle">x = {b} · {equal?"yes":"no"}</text>
        {line(73,true)}
      </>}
      {!integers&&<text x="202" y={compare?156:25} textAnchor="middle">{rule} · {inside?"yes":"no"}</text>}
      {line(compare?210:79)}
    </svg>
    {!integers&&<p>{Math.abs(x-b)>4*step?"Trial beyond this scale":trial}</p>}
    <button type="button" onClick={()=>change(1,1-right)}>Reverse arrow</button>
    {integers?<button type="button" onClick={()=>change(2,1-x)}>{x?"Hide integers":"Mark integers"}</button>:
      [-.5,0,.5].map((d,i)=><button key={i} type="button" onClick={()=>change(2,b+d)} aria-pressed={b+d===x}>{["Half left","At end","Half right"][i]}</button>)}
  </div>;
}
