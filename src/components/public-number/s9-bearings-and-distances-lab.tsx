import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {fix9Labs,signal9,type Fix9Model} from "@/lib/public-s9-bearings-and-distances-tools";
import s from "./curve-plane.module.css";
export default function Fix9Lab({model,values:v,change}:ActivityProps<Fix9Model>){
  const clip=useId();
  if(model==="s9Flight"){
    const [cm,km,mm]=v,k=360/Math.max(cm*10,mm);
    const label=cm+" cm represents "+km+" km";
    return <div className={s.lab}>
      <svg role="img" viewBox="0 0 410 188" aria-label={label+". Flight line "+mm+" mm"}>
        <text x="20" y="26">{label}</text>
        <path d={"M20 54h"+cm*10*k} className={s.line}/>
        {Array.from({length:cm+1},(_,i)=><path key={i} d={"M"+(20+i*10*k)+" 43v22"} className={s.axis}/>)}
        <text x="20" y="108">Route · {mm} mm</text>
        <path d={"M20 140h"+mm*k} className={s.other}/>
        {[20,20+mm*k].map(x=><circle key={x} cx={x} cy="140" r="5" className={s.point}/>)}
      </svg>
      <button type="button" aria-pressed={!!v[3]} onClick={()=>change(3,1-v[3])}>Measure route</button>
      {!!v[3]&&<p>{fix9Labs.s9Flight.result(v)}</p>}
    </div>;
  }
  const {u,v:w,fix,span,scale,label,report}=signal9(v);
  const left=Math.min(0,fix?.x??0),right=Math.max(span,fix?.x??0);
  const k=Math.min(305/(right-left),216/Math.max(1,Math.abs(fix?.y??0)));
  const x=205-(left+right)*k/2,y=180-(fix?.y??0)*k/2;
  return <div className={s.lab}>
    <p>{label}</p><p>1 cm represents {scale} km</p>
    <svg viewBox="0 0 410 352" role="img" aria-label={label+" with north up, "+(v[4]?"both rays":"first ray")}>
      <defs><clipPath id={clip}><rect x="8" y="8" width="394" height="336"/></clipPath></defs>
      <path className={s.axis} d={"M"+x+" "+y+"h"+k*span}/>
      {[u,w].map((r,i)=>{
        const p=x+i*k*span;
        return <g key={i}>
          <path className={s.guide} d={"M"+p+" "+y+"v-42m-6 7 6-7 6 7"}/>
          <text x={p} y={y-46} textAnchor="middle">N</text>
          {(!i||!!v[4])&&<path className={i?s.other:s.line} clipPath={"url(#"+clip+")"} d={"M"+p+" "+y+"l"+600*r.x+" "+600*r.y}/>}
          <circle className={s.dot} cx={p} cy={y} r="4"/>
          <text x={p+(i?12:-12)} y={y+22} textAnchor="middle">{i?"B":"A"}</text>
        </g>;
      })}
      {fix&&!!v[4]&&!!v[5]&&<g><circle className={s.point} cx={x+k*fix.x} cy={y+k*fix.y} r="6"/>
        <text x={x+k*fix.x+10} y={y+k*fix.y}>P</text></g>}
    </svg>
    <button type="button" aria-pressed={!!v[4]} onClick={()=>change(4,1-v[4])}>Second ray</button>
    <button type="button" aria-pressed={!!v[5]} onClick={()=>change(5,1-v[5])}>Test fix</button>
    {!!v[5]&&<p>{v[4]?report:"Show the second ray to test the fix."}</p>}
  </div>;
}
