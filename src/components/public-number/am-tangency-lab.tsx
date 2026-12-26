import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {tangencyData,type AmTangencyModel} from "@/lib/public-am-tangency-tools";
import s from "./curve-plane.module.css";

export default function AmTangencyLab({model,values,change}:ActivityProps<AmTangencyModel>){
  const id=useId();
  const t=tangencyData(model,values);
  const {a,m,k,B,C,D,width,height,threshold,pivot,difference}=t;
  const X=(x:number)=>236+174*x/width,Y=(y:number)=>134-106*y/height;
  const plot=difference?t.delta.f:t.f;
  const left=plot(-width),right=plot(width);
  const path="M62 "+Y(left)+" Q236 "+Y(2*plot(0)-(left+right)/2)+" 410 "+Y(right);
  const title=difference?"Difference y = "+t.delta.expression:"Curve y = "+t.curveText+" · Line y = "+t.lineText;
  return <div className={s.lab}>
    <p><strong>{title}</strong></p>
    <svg viewBox="0 0 450 271" role="img" aria-label={title+". "+t.report}>
      <defs><clipPath id={id}><rect x="62" y="28" width="348" height="212"/></clipPath></defs>
      {[-1,-0.5,0,0.5,1].map(p=><g key={p}>
        <path className={s.grid} d={"M"+X(p*width)+" 28v212 M62 "+Y(p*height)+"h348"}/>
        <text x={X(p*width)} y="262" textAnchor="middle">{p*width}</text>
        {Math.abs(p)===1&&<text x="54" y={Y(p*height)+5} textAnchor="end">{p*height}</text>}
      </g>)}
      <path className={s.axis} d="M62 134h356l-6 -5m6 5l-6 5 M236 240V13l-5 7m5 -7l5 7"/>
      <text x="424" y="139">x</text><text x="247" y="19">y</text>
      <g clipPath={"url(#"+id+")"}>
        <path className={s.line} d={path}/>
        {!difference&&<path className={s.other} d={"M62 "+Y(t.line(-width))+"L410 "+Y(t.line(width))}/>}
        {t.onCurve.map(({x,y})=><path key={x} className={s.guide} opacity=".55" d={"M"+X(x)+" "+Y(difference?0:y)+"V240"}/>)}
      </g>
      {t.onCurve.map(({x,y})=><circle key={x} data-meet={x} className={s.point} cx={X(x)} cy={Y(difference?0:y)} r="6"/>)}
      {pivot&&!difference&&<rect x={X(pivot.x)-8} y={Y(pivot.y)-8} width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none"/>}
    </svg>
    {pivot&&<p>Pivot ({pivot.x}, {pivot.y}) · line intercept {k}</p>}
    <div>
      <button type="button" aria-pressed={difference} onClick={()=>change(values.length-1,Number(!difference))}>{difference?"Show both graphs":"Show difference"}</button>
      {model==="amParallel"?<>
        <button type="button" onClick={()=>change(4,k-1)} disabled={k-1< -33}>Lower line</button>
        <button type="button" onClick={()=>change(4,threshold)}>Move to tangency</button>
        <button type="button" onClick={()=>change(4,k+1)} disabled={k+1>33}>Raise line</button>
      </>:pivot?<>
        <button type="button" onClick={()=>change(3,m-1)} disabled={m<=-6}>Decrease gradient</button>
        <button type="button" onClick={()=>change(3,m+1)} disabled={m>=6}>Increase gradient</button>
      </>:<button type="button" onClick={()=>change(3,-m)} disabled={!m}>Reverse gradient</button>}
    </div>
    <table><caption>Curve minus line · {t.delta.expression} = 0</caption>
      <thead><tr><th scope="col">a</th><th scope="col">b − m</th><th scope="col">c − k</th><th scope="col">D</th></tr></thead>
      <tbody><tr><td>{a}</td><td>{B}</td><td>{C}</td><td>{D}</td></tr></tbody>
    </table>
  </div>;
}
