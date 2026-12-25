import type {ActivityProps} from "@/lib/public-activities";
import {scaleCard9,type ScaleArea9Model} from "@/lib/public-s9-scale-and-area-factors-of-enlargement-tools";
import s from "./curve-plane.module.css";

export default function ScaleArea9Lab({values:v,change}:ActivityProps<ScaleArea9Model>){
  const {w,h,W,H,k,l,p,area,report}=scaleCard9(v);
  const scale=Math.min(308/W,182/H),x=(i:number)=>38+36*i,y=(i:number)=>200-2.72*i;
  const indexes=Array.from({length:8},(_,i)=>i+1);
  const plot=!!v[5]&&!!v[4];
  return <div className={s.lab}>
    <p>Original · {w} × {h} cm · {p} cm around · {area} cm²</p>
    {plot?<svg viewBox="0 0 360 250" role="img" aria-label={"Perimeter and area factors at length factor "+k+". Solid line rises in equal steps, curved line through square numbers."}>
      {[0,16,32,48,64].map(a=><g key={a}><path className={s.grid} d={"M38 "+y(a)+"H330"}/><text x="6" y={y(a)+6}>{a}</text></g>)}
      <path className={s.axis} d="M38 24V200H332"/>
      <path d={"M"+x(k)+" 24V200"} className={s.guide}/>
      <path d={"M"+x(1)+" "+y(1)+"L"+x(8)+" "+y(8)} className={s.line}/>
      <path d={"M"+x(1)+" "+y(1)+" Q"+x(4.5)+" "+y(8)+" "+x(8)+" "+y(64)} className={s.other}/>
      {indexes.map(i=><g key={i}>
        <text x={x(i)} y="221" textAnchor="middle">{i}</text>
        <circle cx={x(i)} cy={y(i*i)} r={k===i?7:4} className={s.point}/>
        <circle cx={x(i)} cy={y(i)} r={k===i?6:4} className={s.partner}/>
      </g>)}
      <text x="182" y="245" textAnchor="middle">Length factor</text>
    </svg>:<svg viewBox="0 0 360 244" role="img" aria-label={k+" copies across and "+l+" rows of "+w+" by "+h+" rectangles"}>
      <g transform={"translate("+(180-W*scale/2)+" "+(118-H*scale/2)+")"}>
        <rect width={W*scale} height={H*scale} className={s.line}/>
        <rect width={w*scale} height={h*scale} fill="var(--copper)" opacity=".38"/>
        {indexes.filter(i=>i<k).map(i=><path key={i} className={s.guide} d={"M"+(i*w*scale)+" 0v"+H*scale}/>)}
        {indexes.filter(i=>i<l).map(i=><path key={i} className={s.guide} d={"M0 "+(i*h*scale)+"h"+W*scale}/>)}
      </g>
      <text x="180" y="236" textAnchor="middle">{k} across · {l} rows</text>
    </svg>}
    {plot&&<p>Solid · perimeter factor / dashed · area factor</p>}
    <button type="button" aria-pressed={!!v[4]} onClick={()=>change(4,1-v[4])}>{v[4]?"Unlink factors":"Link factors"}</button>
    <button type="button" disabled={!v[4]} onClick={()=>change(5,1-v[5])}>{plot?"Show tiles":"Plot factors"}</button>
    <button type="button" aria-pressed={!!v[6]} onClick={()=>change(6,1-v[6])}>Check sizes</button>
    {!!v[6]&&<p>{W} × {H} cm · {report}</p>}
  </div>;
}
