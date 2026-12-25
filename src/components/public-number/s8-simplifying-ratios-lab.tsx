import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {unitSizes,splitParts8,matchUnits8,type SimplifyRatios8Model} from "@/lib/public-s8-simplifying-ratios-tools";

export default function SimplifyRatios8Lab({model,values:v,change}:ActivityProps<SimplifyRatios8Model>){
  const [a,b,n,d]=v;
  if(model==="s8OverlayRects"){
    const u=Math.min(350/(a*n),226/(b*n));
    return <div className={s.lab}>
      <svg role="img" viewBox="0 0 440 311" aria-label={n+" rectangles with sides in ratio "+a+" to "+b+". Largest width "+n*a+" and height "+n*b}>
        {Array.from({length:n},(_,j)=>n-j).map(i=><g key={i}>
          <rect x="51" y={258-i*b*u} width={i*a*u} height={i*b*u} className={s.line}/>
          <circle cx={51+i*a*u} cy={258-i*b*u} r="5" className={s.point}/>
        </g>)}
        {d===1&&<line x1="51" y1="258" x2={51+n*a*u} y2={258-n*b*u} className={s.other}/>}
        <text x="41" y={263-n*b*u} textAnchor="end">{n*b}</text>
        <text x={51+n*a*u} y="284" textAnchor="middle">{n*a}</text>
        <text x="39" y="281" textAnchor="end">0</text>
      </svg>
      <button type="button" aria-pressed={!!d} onClick={()=>change(3,1-d)}>Join corners</button>
      <button type="button" disabled={n===6} onClick={()=>change(2,n+1)}>Add rectangle</button>
    </div>;
  }
  const unit=model==="s8RatioUnits",list=unit?matchUnits8(v).list:splitParts8(v).list,scale=384/Math.max(...list);
  return <div className={s.lab}>
    {unit&&<p>1 large unit = {unitSizes[n]} small units</p>}
    <svg role="img" viewBox={"0 0 440 "+(list.length*80+8)} aria-label={unit?"Converted values "+list.join(", "):list.map(x=>x+" in "+d+" groups has remainder "+x%d).join(". ")}>
      {list.map((x,i)=><g key={i} transform={"translate(24 "+(80*i)+")"}>
        <text y="25">{i+1} · {x}{!unit&&" ÷ "+d+" = "+Math.floor(x/d)+" remainder "+x%d}</text>
        <rect y="38" height="26" width={x*scale} fill="var(--jade)" fillOpacity=".8"/>
        {!unit&&<rect x={(x-x%d)*scale} y="38" width={x%d*scale} height="26" fill="var(--copper)"/>}
        {!unit&&d<=24&&Array.from({length:d-1},(_,j)=><path key={j} d={"M"+(Math.floor(x/d)*(j+1)*scale)+" 38v26"} stroke="var(--page)" strokeWidth="2"/>)}
      </g>)}
    </svg>
    {unit?<><div>{unitSizes.map((size,i)=><button type="button" key={size} aria-pressed={n===i} onClick={()=>change(2,i)}>× {size}</button>)}</div>
      <button type="button" aria-pressed={!!d} onClick={()=>change(3,1-d)}>Reverse order</button></>:
      <button type="button" disabled={d>=200} onClick={()=>change(3,d+1)}>Try one more group</button>}
  </div>;
}
