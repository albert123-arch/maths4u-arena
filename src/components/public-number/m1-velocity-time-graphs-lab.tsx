import {useState} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {graphFeedback,velocityTrial,m1VelocityGraphsLabs,type M1VelocityGraphsModel} from "@/lib/public-m1-velocity-time-graphs-tools";
import {MotionPlot} from "./m1-motion-plot";
import s from "./curve-plane.module.css";

const times=[0,2,4,6,8],speeds=[-6,-3,0,3,6];
function BuildGraph(){
  const [points,setPoints]=useState([0,0,0,0,0]),[checked,setChecked]=useState(false);
  const change=(k:number,v:number)=>{setPoints(points.map((p,n)=>n===k?v:p));setChecked(false)};
  return <details className={s.lab}>
    <summary>Build a graph from instructions</summary>
    <p>Start at rest. Increase velocity by 3 m/s each second for 2 s. Hold that velocity for 2 s.
      Reach −3 m/s at 6 s, then stop at 8 s. Use constant acceleration on each stage.</p>
    <svg role="img" aria-label={"Your velocity graph at two-second intervals in m/s: "+points.join(", ")}
      viewBox="0 0 440 245" textAnchor="middle">
      <text x="220" y="22">Velocity (m/s) against time (s)</text>
      {times.map((t,k)=><g key={t}>
        <path d={"M64 "+(125-13*speeds[k])+"H376"} className={speeds[k]?s.grid:s.axis}/>
        <path d={"M"+(64+t*39)+" 47V203"} className={t?s.grid:s.axis}/>
        <text x="47" y={131-13*speeds[k]}>{speeds[k]}</text>
        <text x={64+t*39} y="232">{t}</text>
      </g>)}
      <polyline points={points.map((p,k)=>(64+78*k)+","+(125-13*p)).join(" ")} className={s.line}/>
      {points.map((p,k)=><circle key={k} cx={64+78*k} cy={125-13*p} r="6" className={s.point}/>)}
    </svg>
    <p>Choose the velocity in m/s at each time.</p>
    <div>{times.map((t,k)=><label key={t} style={{display:"inline-grid",padding:"0 3px"}}>
      {t} s<select aria-label={"Velocity at "+t+" s"} style={{minHeight:44,minWidth:50}} value={points[k]}
        onChange={e=>change(k,Number(e.target.value))}>{speeds.map(v=><option key={v}>{v}</option>)}</select>
    </label>)}</div>
    <button type="button" onClick={()=>setChecked(true)}>Check graph</button>
    <button type="button" onClick={()=>{setPoints([0,0,0,0,0]);setChecked(false)}}>Clear graph</button>
    <p role="status">{checked?graphFeedback(points):""}</p>
  </details>;
}

export default function M1VelocityGraphsLab({model,values,change}:ActivityProps<M1VelocityGraphsModel>){
  const d=velocityTrial(model,values);
  return <>
    <MotionPlot key={model} activity={m1VelocityGraphsLabs[model]} trial={d} values={values} change={change}/>
    {d.stages&&<BuildGraph/>}
  </>;
}
