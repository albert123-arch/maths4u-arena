import type {ActivityProps} from "@/lib/public-activities";
import {compareProducts,divideTotal,reduceParts,rounded,type WorkingRatioModel} from "@/lib/public-working-with-ratio-tools";
import s from "./curve-plane.module.css";

const colors=["var(--jade)","var(--copper)","currentColor"];
function Strip({count,y,size,i}:{count:number;y:number;size:number;i:number}){
  return <g>
    <rect x="30" y={y} width={size} height="32" stroke="currentColor" fill={colors[i]} fillOpacity=".55"/>
    {count<=30&&Array.from({length:count-1},(_,j)=><line key={j} x1={30+(j+1)*size/count} x2={30+(j+1)*size/count} y1={y} y2={y+32} stroke="currentColor"/>)}
  </g>;
}
export default function WorkingRatioLab({model,values:v,change}:ActivityProps<WorkingRatioModel>){
  const [a,b,c,d,reveal]=v;
  const toggle=(i:number,label:string)=><button type="button" aria-pressed={!!v[i]} onClick={()=>change(i,1-v[i])}>{label}</button>;
  if(model==="wrAlloy")return <div className={s.lab}>
    <p>{a} carat · {b} g</p>
    <svg viewBox="0 0 420 228" role="img" aria-label={a+" gold cells of 24"}>
      {Array.from({length:24},(_,i)=><rect key={i} x={43+i%6*56} y={6+Math.floor(i/6)*55} width="50" height="50" rx="5" stroke="currentColor"
        fill={i<a?"var(--copper)":"none"} fillOpacity=".65"/>)}
    </svg>
    {toggle(2,"Show masses")}
    {!!c&&<p>Gold {rounded(a*b/24)} g · other metals {rounded((24-a)*b/24)} g</p>}
  </div>;
  if(model==="wrWalk"){
    const k=Math.min(300/a,180/b),w=a*k,h=b*k,x=210-w/2,y=125-h/2;
    const path=[[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]];
    return <div className={s.lab}>
      <svg viewBox="0 0 420 264" role="img" aria-label={a*c+" by "+b*c+" rectangle, "+d+" sides walked"}>
        <rect x={x} y={y} width={w} height={h} className={s.axis}/>
        <polyline points={path.slice(0,d+1).map(p=>p.join(",")).join(" ")} className={s.line} style={{strokeWidth:6}}/>
        <circle cx={path[d][0]} cy={path[d][1]} r="7" className={s.point}/>
        <text x="210" y={y-12} textAnchor="middle">{a*c}</text>
        <text x={x+w+11} y="130">{b*c}</text>
      </svg>
      <button type="button" onClick={()=>change(3,(d+1)%5)}>{d<4?"Walk one side":"Start again"}</button>
    </div>;
  }
  if(model==="wrDouble"){
    const ticks=Array.from({length:c+1},(_,i)=>i);
    return <div className={s.lab}>
      <p>Each step · {a} to {b}</p>
      <svg viewBox="0 0 440 178" role="img" aria-label={c+" steps from zero to "+a*c+" and "+b*c}>
        {[a,b].map((n,i)=><g key={i}>
          <path stroke={colors[i]} strokeWidth="3" d={"M39 "+(50+i*78)+"H396"}/>
          {ticks.map(j=><g key={j}>
            <line x1={39+j*357/c} x2={39+j*357/c} y1={43+i*78} y2={57+i*78} stroke="currentColor" strokeWidth="2"/>
            {(j===0||j===c||j===Math.floor(c/2))&&<text x={39+j*357/c} y={26+i*137} textAnchor="middle">{n*j}</text>}
          </g>)}
        </g>)}
      </svg>
      <button type="button" onClick={()=>change(2,1)}>One step</button>
      <button type="button" onClick={()=>change(2,Math.min(40,c+1))} disabled={c===40}>Add a step</button>
    </div>;
  }
  if(model==="wrMissing"){
    const {first,second,equal}=compareProducts(v);
    return <div className={s.lab}>
      <p>{a} : {b} {equal?"=":"≠"} {c} : {d}</p>
      <svg viewBox="0 0 420 192" role="img" aria-label={"Cross products "+first+" and "+second}>
        {[first,second].map((value,i)=><g key={i}>
          <text x="30" y={31+i*92}>{i?b+" × "+c:a+" × "+d} = {value}</text>
          <Strip count={1} y={45+i*92} size={360*value/Math.max(first,second)} i={i}/>
        </g>)}
      </svg>
      <p>{equal?"Balanced":first<second?"First product is smaller":"Second product is smaller"}</p>
    </div>;
  }
  if(model==="wrShare"){
    const {parts,amounts}=divideTotal(v);
    return <div className={s.lab}>
      <p>{parts} equal parts · total {a}</p>
      <svg viewBox={"0 0 420 "+amounts.length*97} role="img" aria-label={"Shares in the ratio "+v.slice(1,1+amounts.length).join(" to ")}>
        {amounts.map((n,i)=><g key={i}>
          <text x="30" y={30+i*97}>{"ABC"[i]} · {v[i+1]} parts{reveal?" · "+rounded(n):""}</text>
          <Strip count={v[i+1]} y={44+i*97} size={360*v[i+1]/Math.max(b,c,d)} i={i}/>
        </g>)}
      </svg>
      {toggle(4,"Reveal shares")}
    </div>;
  }
  const {factor,left,right}=reduceParts(a,b);
  return <div className={s.lab}>
    <svg viewBox="0 0 420 202" role="img" aria-label={"Two amounts "+a+" and "+b+" out of "+(a+b)}>
      {[a,b].map((n,i)=><g key={i}>
        <text x="30" y={27+i*84}>{"AB"[i]} · {n}{c?" = "+(i?right:left)+" × "+factor:""}</text>
        <Strip count={c?n/factor:n} y={40+i*84} size={360*n/Math.max(a,b)} i={i}/>
      </g>)}
      <text x="30" y="193">Whole · {a+b}</text>
    </svg>
    {toggle(2,"Group by common factor")}
  </div>;
}
