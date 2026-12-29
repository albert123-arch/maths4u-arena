import {useEffect,useState} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {pulleyTrial,m1PulleyModelsLabs,type M1PulleyModelsModel} from "@/lib/public-m1-pulley-models-tools";
import {motionValue as f} from "@/lib/public-m1-motion";
import {Force,ForcePlane} from "./m1-force-plane";
import {copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function M1PulleyModelsLab({model,values,change}:ActivityProps<M1PulleyModelsModel>){
  const [start,setStart]=useState<number|null>(null),[frame,setFrame]=useState(0);
  const playing=start!==null&&model==="m1PulleyFloor";
  const d=pulleyTrial(model,playing?[frame,...values.slice(1)]:values);
  const {hit,peak}=d;
  useEffect(()=>{
    if(!playing)return;
    let id=0;
    function step(now:number){
      const t=(now-start!)/1800;
      if(t>=peak){setStart(null);change(0,12);return}
      setFrame(t<hit?8*Math.max(0,t)/hit:8+4*(t-hit)/(peak-hit));
      id=requestAnimationFrame(step);
    }
    id=requestAnimationFrame(step);
    return ()=>cancelAnimationFrame(id);
  },[playing,start,hit,peak,change]);
  const move=(n:number,v:number)=>{setStart(null);change(n,v)};
  function play(event:{timeStamp:number}){
    if(playing){move(0,Math.round(d.probe));return}
    setFrame(0);setStart(event.timeStamp);
  }
  const tick=(n:number)=>d.floor?f(d.timeAt(n))+" s":d.drop?f((n+1)/4)+" m":(d.pair?2+n+2*d.j:1+n/2)+" kg";
  const x=d.plane?306:220,y=74,r=22,flight=d.floor||d.drop;
  const ax=d.plane?142:x-r,ay=d.ramp?169.5:d.table?52:flight?216-70*d.rise/d.h:153;
  const bx=x+r,by=flight?135+70*d.fall/d.h:183;
  const left=d.ramp?"M142 169.5L292.8 56.4":d.table?"M142 52H306":
    d.slack?"M198 "+ay+" Q"+(198-55*Math.sqrt(Math.max(0,(d.rise-d.fall)/d.h)))+" "+((ay+y)/2)+" 198 74":"M198 "+ay+" V74";
  const wrap=d.table?"":d.ramp?"A22 22 0 0 1 306 52":"A22 22 0 0 1 220 52";
  return <>
    <ForcePlane activity={m1PulleyModelsLabs[model]} trial={d} values={values} change={move} tick={tick} guide={d.guide}>
      {d.plane&&<path d={d.ramp?"M36 271.5L301 72.75":"M36 70H290"} className={s.axis}/>}
      <circle cx={x} cy={y} r={r} stroke={jade} fill={paper} strokeWidth="2"/>
      <circle cx={x} cy={y} r="4" className={s.dot}/>
      <path data-string={d.slack?"slack":"taut"} d={left+wrap+"A22 22 0 0 1 "+bx+" 74V"+by}
        stroke={copper} fill="none" strokeWidth="3"/>
      {flight&&<path d="M207 223H287" className={s.axis}/>}
      {["A","B"].map((name,n)=><g key={name} transform={"translate("+(n?bx:ax)+" "+(n?by:ay)+")"}>
        <rect width="34" height="36" x="-17" y="-18" rx="4" fill={paper} stroke={jade} strokeWidth="2"
          transform={!n&&d.ramp?"rotate(-36.87)":undefined}/>
        <text y="6">{name}</text>
        <text x={n?79:d.plane?-63:-86} y="6">{f(n?d.B:d.A)} kg</text>
      </g>)}
      {d.plane&&<>
        <text x="120" y={d.ramp?101:132}>Friction on A</text>
        <text x="120" y={d.ramp?127:159}>{f(d.friction)} N</text>
        <Force x={d.ramp?157:142} y={d.ramp?192:97} angle={(d.ramp?36.87:0)+(d.friction<0?180:0)}
          length={Math.abs(d.friction)*3} label=""/>
      </>}
      <text x={d.ramp?276:220} y="254">{d.state} · T = {f(d.T)} N</text>
      <text x="220" y="284">{d.floor?"A speed = "+f(d.speed)+" m/s":"a = "+f(d.a)+" m/s²"}</text>
      <text x="220" y="313">{d.floor?"Rise = "+f(d.rise)+" m · fall = "+f(d.fall)+" m":
        d.drop?"Landing speed = "+f(d.v)+" m/s":d.plane?"Friction limit = "+f(d.limit)+" N":"Driving force = "+f(d.drive)+" N"}</text>
    </ForcePlane>
    {d.floor&&<div className={s.lab}><div>
      <button type="button" onClick={play}>{playing?"Pause":"Play motion"}</button>
      <button type="button" onClick={()=>move(0,8)}>Landing</button>
      <button type="button" onClick={()=>move(0,12)}>Highest point</button>
    </div></div>}
  </>;
}
