import type {ActivityProps} from "@/lib/public-activities";
import {lanes9,type Circumference9Model} from "@/lib/public-s9-circumference-of-a-circle-tools";
import s from "./curve-plane.module.css";

export default function Circumference9Lab({values:v,change}:ActivityProps<Circumference9Model>){
  const [r,gap,laps,t,show]=v,{inner,outer,extra}=lanes9(v),angle=t*Math.PI/180;
  return <div className={s.lab}>
    <svg viewBox="0 0 420 292" role="img" aria-label={"Radii "+r+" m and "+(r+gap)+" m. "+laps+" full laps then "+t+" degrees."}>
      <g transform="translate(210 146)">
        <path className={s.other} d={"M0 -126V0L"+126*Math.sin(angle)+" "+(-126*Math.cos(angle))}/>
        {[128*r/(r+gap),128].map((radius,i)=><g key={i}>
          <circle r={radius} className={s.axis} opacity=".42"/>
          {!!t&&<circle r={radius} transform="rotate(-90)" pathLength="360" strokeDasharray={t+" 360"} className={i?s.span:s.line}/>}
          <circle r="5" cx={radius*Math.sin(angle)} cy={-radius*Math.cos(angle)} fill={i?"var(--copper)":"var(--jade)"}/>
        </g>)}
      </g>
    </svg>
    <p>{laps} full laps + {t}° · radii {r} m and {r+gap} m</p>
    <p>Inner {inner.toFixed(2)} m · outer {outer.toFixed(2)} m</p>
    {!!show&&<p>Extra distance ≈ {extra.toFixed(2)} m (rounded separately)</p>}
    <button type="button" onClick={()=>change(3,t===360?0:Math.min(360,t+90))}>{t===360?"Clear turn":"Quarter turn"}</button>
    <button type="button" onClick={()=>change(2,laps+1)} disabled={laps===20}>Add lap</button>
    <button type="button" aria-pressed={!!show} onClick={()=>change(4,1-show)}>Show difference</button>
  </div>;
}
