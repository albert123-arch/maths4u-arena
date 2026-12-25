import type {ActivityProps} from "@/lib/public-activities";
import {deadline9,jobPlan9,type FixedWork9Model} from "@/lib/public-s9-inverse-proportion-tools";
import s from "./curve-plane.module.css";
export default function FixedWork9Lab({model,values:v,change}:ActivityProps<FixedWork9Model>){
  if(model==="s9Deadline"){
    const {duration,previous,count,report}=deadline9(v);
    const k=350/Math.max(v[4],duration,previous??0);
    const target=(v[5]?"Before ":"By ")+v[4]+" days";
    return <div className={s.lab}>
      <p>{target} · {v[3]} m</p>
      <svg role="img" aria-label={target+(v[6]?". "+report:". Compare the smallest team with one fewer painter.")} viewBox="0 0 410 230">
        {[duration,previous].map((d,i)=>d!==null&&<g key={i} transform={"translate(22 "+(32+i*92)+")"}>
          <text>{v[6]?(count-i)+" workers · "+Number(d.toFixed(3))+" days":i?"One fewer":"Smallest suitable team"}</text>
          <rect y="14" width={k*d} height="32" className={i?s.span:s.line}/>
        </g>)}
        <path d={"M"+(22+k*v[4])+" 42v151"} className={s.guide}/>
        <text x="22" y="218">Dashed line · deadline</text>
      </svg>
      <button type="button" aria-pressed={!!v[5]} onClick={()=>change(5,1-v[5])}>Strict deadline</button>
      <button type="button" aria-pressed={!!v[6]} onClick={()=>change(6,1-v[6])}>Test staffing</button>
      {!!v[6]&&<p>{report}</p>}
    </div>;
  }
  const {time,report}=jobPlan9(v),kx=307/Math.max(v[0],v[2]),ky=216/Math.max(v[1],time);
  const label="Original "+v[0]+" × "+v[1]+" · new "+v[2]+" × "+(v[4]?Number(time.toFixed(3)):"?");
  return <div className={s.lab}>
    <p>{label}</p>
    <svg role="img" aria-label={"Compare products. "+label} viewBox="0 0 420 326">
      <path className={s.axis} d="M54 30V274H394"/>
      <text x="10" y="21">Time</text><text x="215" y="310" textAnchor="middle">Rate or team size</text>
      <rect x="54" y={274-ky*v[1]} width={kx*v[0]} height={ky*v[1]} className={s.line}/>
      <rect x="54" y={274-ky*time} width={kx*v[2]} height={ky*time} className={s.other}/>
    </svg>
    <button type="button" aria-pressed={!!v[4]} onClick={()=>change(4,1-v[4])}>Reveal time</button>
    {!!v[4]&&<p>{report}</p>}
  </div>;
}
