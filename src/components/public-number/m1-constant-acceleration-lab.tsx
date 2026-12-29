import {useEffect,useState} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {motionValue as f} from "@/lib/public-m1-motion";
import {accelerationTrial,m1ConstantAccelerationLabs,type M1ConstantAccelerationModel} from "@/lib/public-m1-constant-acceleration-tools";
import {LessonFormula} from "../lesson-formula";
import {MotionPlot} from "./m1-motion-plot";
import {Modes,RailPlot,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Props=ActivityProps<M1ConstantAccelerationModel>;
function Flight({model,values,change}:Props){
  const [start,setStart]=useState<number|null>(null),[frame,setFrame]=useState(0);
  const d=accelerationTrial(model,start===null?values:[frame,...values.slice(1)]);
  const end=d.end;
  useEffect(()=>{
    if(start===null)return;
    let id=0;
    const step=(now:number)=>{
      const n=Math.max(0,(now-start)*12/(1000*end));
      if(n>=12){setStart(null);change(0,12);return}
      setFrame(n);
      id=requestAnimationFrame(step);
    };
    id=requestAnimationFrame(step);
    return ()=>cancelAnimationFrame(id);
  },[start,end,change]);
  const move=(n:number)=>{setStart(null);change(0,n)};
  function play(){
    if(start!==null){move(Math.round(frame));return}
    const initial=values[0]===12?0:values[0];
    setFrame(initial);setStart(performance.now()-initial*end*1000/12);
  }
  const X=(t:number)=>166+232*t/end,Y=(h:number)=>282-209*h/d.top;
  const y=Y(d.height(d.t)),dy=-Math.sign(d.v)*d.up*Math.max(8,Math.abs(d.v));
  const points=Array.from({length:121},(_,n)=>n*end/120).map(t=>X(t)+","+Y(d.height(t))).join(" ");
  return <div className={s.lab}>
    <p><LessonFormula tex={d.formula}/></p>
    <RailPlot title={d.title} desc={d.report} caption={d.caption} lo={0} hi={12} probe={d.probe}
      formatTick={n=>f(n*end/12)+" s"} move={move}>
      <path className={s.axis} d="M35 282H102M166 73V282H398"/>
      <path className={s.grid} d="M65 73V282"/>
      {[0,.5,1].map(n=><g key={n}>
        <path className={s.grid} d={"M166 "+Y(d.top*n)+"H398M"+X(end*n)+" 73V282"}/>
        <text x="148" textAnchor="end" y={Y(d.top*n)+6}>{f(d.top*n)}</text>
        <text x={X(end*n)} y="314">{f(end*n)}</text>
      </g>)}
      {d.h0>0&&<path d={"M36 "+Y(d.h0)+"H94V282H36Z"} fill="currentColor" opacity=".14"/>}
      <polyline points={points} className={s.line}/>
      {d.times&&<>
        <path d={"M166 "+Y(d.goal)+"H398"} className={s.guide}/>
        {d.valid.map(t=><circle data-target key={t} cx={X(t)} cy={Y(d.goal)} r="9" fill={paper} stroke="currentColor" strokeWidth="2"/>)}
      </>}
      <path className={s.guide} d={"M65 "+y+"H102M166 "+y+"H"+X(d.t)+"V282"}/>
      <circle data-height={f(d.height(d.t))} cx="65" cy={y} r="9" className={s.point}/>
      <circle cx={X(d.t)} cy={y} r="5" className={s.point}/>
      {Math.abs(d.v)>.01&&<path data-travel={dy>0?"down":"up"} d={"M89 "+y+"v"+dy+"l-4 "+(-Math.sign(dy)*5)+"m4 "+Math.sign(dy)*5+"l4 "+(-Math.sign(dy)*5)}
        stroke={copper} strokeWidth="3" fill="none"/>}
    </RailPlot>
    <p>{d.guide}</p>
    <div><button type="button" onClick={play}>{start===null?"Run flight":"Pause flight"}</button>
      {[1,2].map(n=><button key={n} type="button" aria-pressed={!!values[n]}
        onClick={()=>{setStart(null);change(n,1-values[n])}}>{m1ConstantAccelerationLabs[model].fields[n][0]}</button>)}</div>
    <Modes view={d.view} choose={v=>change(3,v)}/>
    {d.view>0&&<p>{d.hint}</p>}
    {d.view===2&&<p data-motion-report>{d.report}</p>}
  </div>;
}
export default function M1ConstantAccelerationLab(props:Props){
  const {model,values,change}=props,d=accelerationTrial(model,values);
  if(d.vertical)return <Flight key={model} {...props}/>;
  return <MotionPlot key={model} activity={m1ConstantAccelerationLabs[model]} trial={d} values={values} change={change}/>;
}
