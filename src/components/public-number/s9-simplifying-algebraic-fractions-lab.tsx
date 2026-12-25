import type {ActivityProps} from "@/lib/public-activities";
import {shared9,tiles9,courtyard9,type Cancel9Model} from "@/lib/public-s9-simplifying-algebraic-fractions-tools";
import s from "./curve-plane.module.css";

export default function Cancel9Lab({model,values:v,change}:ActivityProps<Cancel9Model>){
  const last=v.length-1,reveal=!!v[last];
  const check=<button type="button" aria-pressed={reveal} onClick={()=>change(last,1-v[last])}>{model==="s9CommonFactor"?"Cancel factors":"Check length"}</button>;
  if(model==="s9CommonFactor"){
    const {common,left,right,top,bottom,excluded,after,report}=shared9(v);
    const pos=(n:number)=>195+12*n;
    return <div className={s.lab}>
      <svg role="img" viewBox="0 0 390 228" aria-label={common+left+" divided by "+common+right+". Exclude "+excluded.join(" and ")}>
        {[common,left,common,right].map((part,i)=><g key={i} transform={"translate("+(i%2?266:124)+" "+(i<2?37:111)+")"}>
          <rect x="-61" y="-25" width="122" height="50" rx="9" className={i%2?s.grid:s.line}/>
          <text textAnchor="middle" y="6">{part}</text>
          {reveal&&(i%2===0||left===right)&&<path d="M-42 18L42 -18" className={s.span}/>}
        </g>)}
        <path d="M48 74H342M20 189H370" className={s.axis}/>
        <path d={"M"+pos(v[3])+" 158v21"} className={s.line}/>
        {excluded.map(n=><circle key={n} cx={pos(n)} cy="189" r="5" fill="var(--page)" stroke="var(--copper)" strokeWidth="3"/>)}
        {[-12,0,12].map(n=><text key={n} x={pos(n)} y="219" textAnchor="middle">{n}</text>)}
      </svg>
      <p>At x = {v[3]} · original numerator {top} · denominator {bottom}</p>
      <button type="button" onClick={()=>change(3,-v[0])}>Test shared zero</button>
      {check}
      {reveal&&<><p>Reduced · {after} · exclude {excluded.join(" and ")}</p><p>{report}</p></>}
    </div>;
  }
  if(model==="s9Tiles"){
    const {area,height,width,report}=tiles9(v),[x,a,m,b,lines]=v,u=Math.min(318/width,222/height);
    return <div className={s.lab}>
      <p>Height x + {a} · measured area {area}</p>
      <svg role="img" aria-label={"Rectangle of height "+height+" and area "+area} viewBox="0 0 398 290">
        <g transform="translate(54 30)">
          <rect width={width*u} height={height*u} className={s.line}/>
          {!!lines&&<>
            {Array.from({length:m},(_,i)=><path key={i} d={"M"+(i+1)*x*u+" 0V"+height*u} className={s.guide}/>)}
            <path d={"M0 "+x*u+"h"+width*u} className={s.other}/>
          </>}
          <text x="-8" textAnchor="end" y={height*u/2+5}>{height}</text>
          <text textAnchor="middle" x={width*u/2} y={height*u+24}>{reveal?width:"?"}</text>
        </g>
      </svg>
      <button type="button" aria-pressed={!!lines} onClick={()=>change(4,1-lines)}>Divide into columns</button>
      {check}
      {reveal&&<p>{m===1?"":m}x + {b} · {report}</p>}
    </div>;
  }
  const {side,report}=courtyard9(v),d=260*v[1]/side;
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 372 330" aria-label={"Inner side "+v[0]+", outer side "+side+", thickness "+v[1]}>
      <g transform="translate(56 34)">
        <rect width="260" height="260" className={s.line}/>
        <rect x={d} y={d} width={260-2*d} height={260-2*d} className={s.axis}/>
        {!!v[2]&&[0,90,180,270].map((angle,i)=><g key={i} transform={"rotate("+angle+" 130 130)"}>
          <rect width={260-d} height={d} fill={i%2?"var(--jade)":"var(--copper)"} opacity=".26"/>
          <path d={"M"+(260-d)+" 0v"+d} className={s.guide}/>
        </g>)}
        <text x="130" y="136" textAnchor="middle">{v[0]}</text>
        <text x="130" y="-10" textAnchor="middle">{side}</text>
      </g>
    </svg>
    <p>Inner side {v[0]} · thickness {v[1]}</p>
    <button type="button" aria-pressed={!!v[2]} onClick={()=>change(2,1-v[2])}>Split border</button>
    {check}
    {reveal&&<p>{report}</p>}
  </div>;
}
