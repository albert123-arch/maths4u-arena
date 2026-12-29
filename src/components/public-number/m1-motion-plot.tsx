import {useEffect,useId,useState} from "react";
import type {Activity,ActivityProps} from "@/lib/public-activities";
import {motionValue as f,type MotionState,type TimeCurve} from "@/lib/public-m1-motion";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export function MotionPlot({activity,trial:d,values,change}:{
  activity:Activity;trial:MotionState;values:number[];change:ActivityProps["change"];
}){
  const clip=useId(),[running,setRunning]=useState(false);
  const fields=activity.fields,last=fields[0][2];
  const stop=()=>setRunning(false);
  const move=(n:number)=>{stop();change(0,n)};
  useEffect(()=>{
    if(!running)return;
    const timer=window.setTimeout(()=>{
      if(d.probe>=last-1)setRunning(false);
      if(d.probe<last)change(0,d.probe+1);
    },650);
    return ()=>window.clearTimeout(timer);
  },[running,d.probe,change,last]);
  const play=()=>{
    if(running)return stop();
    if(d.probe===last)change(0,0);
    setRunning(true);
  };
  const track=(x:number)=>64+312*(x-d.left)/(d.right-d.left);
  const X=(t:number)=>64+312*t/d.end,Y=(v:number)=>290-176*(v-d.low)/(d.high-d.low);
  const path=(curve:TimeCurve,from=0,to=d.end)=>Array.from({length:121},(_,n)=>{
    const t=from+(to-from)*n/120;
    return (n?"L":"M")+X(t).toFixed(2)+" "+Y(curve(t)).toFixed(2);
  }).join("");
  const height=d.trace(d.t),tangent=(t:number)=>height+(t-d.t)*(d.gradient??0);
  return <div className={s.lab}>
    <p><LessonFormula tex={d.formula}/></p>
    <RailPlot title={d.title} desc={d.report} caption={d.caption} lo={0} hi={last} probe={d.probe}
      formatTick={n=>f(n*d.end/last)+" s"} move={move}>
      <defs><clipPath id={clip}><rect x="63" y="112" width="314" height="180"/></clipPath></defs>
      <path d="M64 54H376" className={s.axis}/>
      {[d.left,d.right].map(p=><g key={p}>
        <path d={"M"+track(p)+" 48v12"} className={s.axis}/>
        <text x={track(p)} y="87">{f(p)}</text>
      </g>)}
      <text x="220" y="87">Position (m)</text>
      {d.left*d.right<=0&&<path d={"M"+track(0)+" 42v24"} className={s.axis}/>}
      <circle data-position={f(d.position)} cx={track(d.position)} cy="54" r="7" className={s.point}/>
      {d.otherPosition!==undefined&&<circle cx={track(d.otherPosition)} cy="54" r="10" stroke={jade} strokeWidth="3" fill="none"/>}
      {[0,1,2,3,4].map(n=>{
        const v=d.low+(d.high-d.low)*n/4,t=d.end*n/4;
        return <g key={n}>
          <path className={s.grid} d={"M64 "+Y(v)+"H376M"+X(t)+" 114V290"}/>
          <text x="53" y={Y(v)+6} textAnchor="end">{f(v)}</text>
          <text x={X(t)} y="318">{f(t)}</text>
        </g>;
      })}
      <path className={s.axis} d={"M64 114V290M64 "+Y(0)+"H376"}/>
      <g clipPath={"url(#"+clip+")"}>
        {d.areas?.map(({from,to})=><path key={from} data-motion-area d={path(d.trace,from,to)+"L"+X(to)+" "+Y(0)+"H"+X(from)+"Z"}
          fill={d.trace((from+to)/2)<0?copper:jade} opacity=".24"/>)}
        {d.second&&<path d={path(d.second)} className={s.other}/>}
        <path d={path(d.trace)} className={s.line}/>
        {d.gradient!=null&&<path data-tangent d={path(tangent)} className={s.other}/>}
        {d.chord&&d.t>0&&<path data-chord d={"M64 "+Y(d.trace(0))+"L"+X(d.t)+" "+Y(height)} className={s.other}/>}
        <path className={s.guide} d={"M64 "+Y(height)+"H"+X(d.t)+"V"+Y(0)}/>
      </g>
      <circle cx={X(d.t)} cy={Y(height)} className={s.point} r="6"/>
    </RailPlot>
    <p>{d.guide}</p>
    <div><button type="button" onClick={play}>{running?"Pause clock":"Run clock"}</button>
      {[1,2].map(n=><button key={n} type="button" aria-pressed={!!values[n]}
        onClick={()=>{stop();change(n,1-values[n])}}>{fields[n][0]}</button>)}</div>
    <Modes view={d.view} choose={v=>change(3,v)}/>
    {d.view>0&&<p>{d.hint}</p>}
    {d.view===2&&<p data-motion-report>{d.report}</p>}
  </div>;
}
