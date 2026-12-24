import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {groupCounts,type CountFractionGroupsModel} from "@/lib/public-s8-dividing-an-integer-by-a-fraction-tools";
import {value} from "@/lib/public-fractions-tools";

export default function CountFractionGroupsLab({model,values:v,change}:ActivityProps<CountFractionGroupsModel>){
  const [n,p,d,q]=v,{proper,complete,extra,pieces}=groupCounts(v);
  if(!proper||model==="s8DivisorSwap"&&q>=d)return <div className={s.lab}>
    <svg viewBox="0 0 400 112" role="img" aria-label="Choose proper fractions">
      <text x="200" y="47" textAnchor="middle">Each numerator must be</text>
      <text x="200" y="81" textAnchor="middle">less than {d}.</text>
    </svg>
  </div>;
  if(model==="s8DivisorSwap"){
    const scale=345/Math.max(n*d/p,n*d/q);
    return <div className={s.lab}>
      <svg viewBox="0 0 406 195" role="img" aria-label={"Number of groups in "+n+" units. Compare sizes "+p+"/"+d+" and "+q+"/"+d+"."}>
        {[p,q].map((r,i)=><g key={i} transform={"translate(26 "+(i*88+13)+")"}>
          <text x="0" y="21">{n} ÷ ({r}/{d})</text>
          <rect x="0" y="33" width={scale*n*d/r} height="31" fill={i?"var(--copper)":"var(--jade)"}/>
        </g>)}
      </svg>
      <button type="button" onClick={()=>change(3,p)}>Match divisors</button>
      <button type="button" disabled={2*p>=d} onClick={()=>change(3,2*p)}>Double the first divisor</button>
    </div>;
  }
  const step=384/d;
  if(model==="s8HourScale")return <div className={s.lab}>
    <svg role="img" viewBox="0 0 430 185" aria-label={n+" units in "+p+" of "+d+" equal intervals of one hour."}>
      <text x="215" y="30" textAnchor="middle">{n} units in {p}/{d} of an hour</text>
      {Array.from({length:d},(_,i)=><rect key={i} x={23+step*i} y="57" width={step-2} height="49"
        fill={i<p?"var(--jade)":q?"var(--copper)":"currentColor"} opacity={i<p||q?1:.15}/>)}
      <path className={s.axis} d={"M22 46V117h384v-71M"+(22+p*step)+" 47v71"}/>
      <text x="22" y="149">0</text><text x="406" y="149" textAnchor="end">1 hour</text>
    </svg>
    <button type="button" aria-pressed={!!q} onClick={()=>change(3,1-q)}>Fill the hour</button>
    {q===1&&<p>Each part · {value(n,p)} units</p>}
  </div>;
  const height=Math.min(56,262/n);
  return <div className={s.lab}>
    <svg role="img" viewBox={"0 0 434 "+(68+n*height)} aria-label={n+" rows of "+d+" equal pieces."+(q?" Groups of "+p+" pieces, "+extra+" pieces left over.":"")}>
      <text x="217" y="28" textAnchor="middle">{n} units · {pieces} pieces · {p} per group</text>
      {Array.from({length:pieces},(_,i)=>{
        const g=Math.floor(i/p),x=25+i%d*step,y=50+Math.floor(i/d)*height;
        return <g key={i}>
          <rect x={x} y={y} width={step-2} height={height-3} rx="1"
            fill={!q?"currentColor":g===complete?"none":g%2?"var(--copper)":"var(--jade)"}
            opacity={q?1:.25} stroke={q&&g===complete?"currentColor":"none"} strokeWidth="2"/>
          {q===1&&i%p===0&&g<complete&&<path d={"M"+(x+1)+" "+y+"v"+(height-3)} className={s.axis}/>}
        </g>;
      })}
    </svg>
    <button type="button" onClick={()=>change(3,1-q)} aria-pressed={!!q}>Group the pieces</button>
    <p>One row is one unit. Continue each group across a row break.</p>
  </div>;
}
