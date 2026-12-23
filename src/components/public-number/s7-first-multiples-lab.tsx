import type {ActivityProps} from "@/lib/public-activities";
import {beatWindow,multipleMarks,nextBeat,type FirstMultiplesModel} from "@/lib/public-s7-first-multiples-tools";
import s from "./curve-plane.module.css";

export default function FirstMultiplesLab({model,values:v,change}:ActivityProps<FirstMultiplesModel>){
  const [a,b,n,t]=v;
  if(model==="s7Board"){
    const numbers=Array.from({length:100},(_,i)=>i+1);
    const matches=numbers.filter(k=>k%a===0&&k%b===0);
    const alt="Multiples of "+a+" and "+b+" from 1 to 100. Shared marks "+(matches.join(", ")||"none")+". Test "+n+" in "+multipleMarks(a,b,n).label;
    return <div className={s.lab}>
      <p>Square · step {a} &nbsp; Circle · step {b}</p>
      <svg viewBox="0 0 420 420" role="img" aria-label={alt}>
        {numbers.map(k=>{
          const x=21+42*((k-1)%10),y=21+42*Math.floor((k-1)/10),m=multipleMarks(a,b,k);
          return <g key={k}>
            {k===n&&<rect x={x-20} y={y-20} height="40" width="40" fill="currentColor" opacity=".16"/>}
            {m.first&&<rect x={x-19} y={y-19} width="38" height="38" className={s.line}/>}
            {m.second&&<circle cx={x} cy={y} r="15" className={s.span}/>}
            <text x={x} y={y+5.5} textAnchor="middle" style={{fontSize:k===100?13:17}}>{k}</text>
          </g>;
        })}
      </svg>
      <p aria-live="polite">Test {n} · {multipleMarks(a,b,n).label}</p>
      {[a,b].map((step,i)=><button type="button" key={i} disabled={nextBeat(n,step)>100} onClick={()=>change(2,nextBeat(n,step))}>Next on {"AB"[i]}</button>)}
      <button type="button" onClick={()=>change(2,Math.max(a,b))}>First on longer step</button>
    </div>;
  }
  const ticks=beatWindow(t),periods=[a,b,n],list=periods.map((k,i)=>"ABC"[i]+" every "+k+(t%k?" off":" on")).join(", ");
  const X=(tick:number)=>49+36*(tick-ticks[0]);
  return <div className={s.lab}>
    <p aria-live="polite">Time {t} · {list}</p>
    <svg viewBox="0 0 440 256" role="img" aria-label={"Signal trace at time "+t+". "+list}>
      <rect x={X(t)-16} y="8" width="32" height="234" rx="5" fill="currentColor" opacity=".13"/>
      {ticks.map((tick,i)=><g key={tick}>
        <text x={X(tick)} y={i%2?53:29} textAnchor="middle">{tick}</text>
        <path d={"M"+X(tick)+" 60v176"} className={tick===t?s.guide:s.grid}/>
      </g>)}
      {periods.map((k,i)=>{
        const y=90+i*60;
        return <g key={i}>
          <text x="15" y={y+6} textAnchor="middle">{"ABC"[i]}</text>
          <line x1="30" x2="428" y1={y} y2={y} className={s.axis}/>
          {ticks.filter(tick=>tick%k===0).map(tick=><circle key={tick} cx={X(tick)} cy={y} r="11" className={tick===t?s.point:s.partner}/>)}
        </g>;
      })}
    </svg>
    {periods.map((k,i)=><button key={i} type="button" disabled={nextBeat(t,k)>720} onClick={()=>change(3,nextBeat(t,k))}>Next flash {"ABC"[i]}</button>)}
    <button type="button" onClick={()=>change(3,0)}>Back to zero</button>
  </div>;
}
