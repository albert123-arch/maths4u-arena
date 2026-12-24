import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {routeSteps,measureFrame,decimal,type BuildExpressionsModel} from "@/lib/public-s8-constructing-expressions-tools";

export default function BuildExpressionsLab({model,values:v,change}:ActivityProps<BuildExpressionsModel>){
  const [x,a,b,d,r,show]=v;
  if(model==="s8Route"){
    const {ops,values}=routeSteps(v);
    return <div className={s.lab}>
      <svg viewBox="0 0 336 226" role="img" aria-label={"Input "+x+", "+ops.join(", ")+(show?". Values "+values.map(decimal).join(", "):"")}>
        {[x,...values].map((val,i)=><g key={i} transform={"translate(0 "+(30+i*55)+")"}>
          {i>0&&<><path d="M167 -36v14m-5-6 5 6 5-6" className={s.axis}/><text x="181" y="-24">{ops[i-1]}</text></>}
          <rect x="103" y="-17" width="128" height="33" rx="6" fill={i===3?"var(--copper)":"var(--jade)"} fillOpacity=".14" stroke="currentColor"/>
          <text x="167" y="6" textAnchor="middle">{!i||show?decimal(val):"?"}</text>
        </g>)}
      </svg>
      <button type="button" onClick={()=>change(4,(r+1)%4)}>Change order</button>
      <button type="button" onClick={()=>change(5,1-show)}>{show?"Cover steps":"Reveal steps"}</button>
    </div>;
  }
  if(model==="s8Frame"){
    const {w,h,perimeter,area}=measureFrame(v);
    const scale=Math.min(203/w,165/h),width=w*scale,height=h*scale,extra=d*scale;
    return <div className={s.lab}>
      <p>Height = {a}w ÷ {b} + {d}</p>
      <svg viewBox="0 0 350 230" role="img" aria-label={"Width "+w+", height "+a+" times the width divided by "+b+" plus "+d}>
        <g transform={"translate("+(141-width/2)+" "+(105-height/2)+")"}>
          <rect width={width} height={height} fill="var(--jade)" fillOpacity=".17" stroke="currentColor" strokeWidth="2"/>
          {d>0&&<><rect width={width} height={extra} fill="var(--copper)" fillOpacity=".24"/>
            {Array.from({length:Math.floor(extra/6)},(_,i)=><path key={i} d={"M0 "+(i*6+3)+"h"+width} className={s.grid}/>)}
            <path d={"M0 "+extra+"h"+width} className={s.guide}/></>}
          <text x={width/2} y={height+25} textAnchor="middle">w = {w}</text>
          <text x={width+12} y={height/2+5}>{r?decimal(h):"?"}</text>
        </g>
      </svg>
      {!!r&&<p>Perimeter {decimal(perimeter)} · area {decimal(area)}</p>}
      <button type="button" onClick={()=>change(0,2*x)} disabled={x>15}>Double width</button>
      <button type="button" onClick={()=>change(4,1-r)}>{r?"Cover measures":"Show measures"}</button>
    </div>;
  }
  return <div className={s.lab}>
    <svg viewBox="0 0 348 178" role="img" aria-label={b+" items at "+x+", "+d+" items at "+a+", charge "+r+(show===2?" per x item":show?" per item":" once")}>
      {[b,d].map((count,i)=><g key={i} transform={"translate(8 "+(i*78+18)+")"}>
        <text y="0">{count} at {i?"y":"x"} = {count} × {i?a:x}</text>
        {Array.from({length:count},(_,j)=><g key={j} transform={"translate("+j*33+" 10)"}>
          <rect width="29" height="34" rx="3" fill={i?"var(--copper)":"var(--jade)"} fillOpacity=".23" stroke="currentColor"/>
          <text x="14" y="23" textAnchor="middle">{i?a:x}</text>
          {(show===1||show===2&&!i)&&<path d="M0 40H29" className={s.span}/>}
        </g>)}
      </g>)}
      <text x="8" y="171">Charge {show===2?b:show?b+d:1} × {r}</text>
    </svg>
    {["Charge once","Charge per item","Only x items"].map((label,i)=><button key={label} type="button" onClick={()=>change(5,i)} aria-pressed={show===i}>{label}</button>)}
  </div>;
}
