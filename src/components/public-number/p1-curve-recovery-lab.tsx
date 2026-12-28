import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {fitLabel as f,p1CurveRecoveryLabs,recoveryTrial,type P1CurveRecoveryModel} from "@/lib/public-p1-curve-recovery-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof recoveryTrial>;
const X=(z:number)=>220+42*z;
const xs=Array.from({length:337},(_,i)=>i/42-4);
function Curve({t}:{t:Trial}){
  const id=useId(),domain=xs.filter(t.valid);
  const values=domain.filter(z=>!t.branch||Math.abs(z-t.constraint.boundary)>.23).map(t.value);
  const high=Math.max(5,t.height,...values),low=Math.min(-5,t.height,...values);
  const size=158/(high-low),Y=(z:number)=>70+size*(high-z);
  const points=(fn:(z:number)=>number)=>domain.map(z=>X(z)+","+Y(fn(z))).join(" ");
  const anchor=Y(t.height);
  const input=t.branch?t.constraint.condition:t.parameter?"slope "+f(t.m):"";
  return <>
    <text x="220" y="49">{t.point?"Target ":"Known "}{t.anchor}{input?" · "+input:""}</text>
    <defs><clipPath id={id}><rect x="31" y="60" width="378" height="179"/></clipPath></defs>
    <g clipPath={"url(#"+id+")"}>
      <path d={"M46 "+Y(0)+"H394M220 60V239"} className={s.grid}/>
      {t.point&&<polyline points={points(t.base)} className={s.guide}/>}
      {t.branch&&<path d={"M"+X(t.constraint.boundary)+" 60V239"} className={s.guide} data-boundary/>}
      <polyline fill="none" className={s.line} points={points(t.value)}/>
      {t.parameter&&<path d={"M"+X(t.h-1)+" "+Y(t.height-t.m)+"L"+X(t.h+1)+" "+Y(t.height+t.m)}
        stroke={copper} strokeWidth="3" data-gradient/>}
      {t.move&&t.y!==null&&<path d={"M"+X(t.h)+" "+anchor+"H"+X(t.x)+"V"+Y(t.y)} className={s.guide}/>}
      <circle cx={X(t.h)} cy={anchor} r="10" fill="none" stroke={copper} strokeWidth="3" data-target/>
      {t.y!==null?<circle data-height cx={X(t.x)} cy={Y(t.y)} r="5.5" className={s.dot}/>:
        <path d={"M"+X(t.x)+" 80V222"} stroke={copper} strokeDasharray="3 3" strokeWidth="3"/>}
    </g>
    {[-4,-3,-2,-1,0,1,2,3,4].map(x=><text key={x} x={X(x)} y="261">{x}</text>)}
    <text x="220" y="289">{t.y===null?t.other?"Separate branch":"Excluded input":"Height "+f(t.y)+" · slope "+f(t.g!)}</text>
    <text x="220" y="316">{t.point?t.adjust:
      t.move?"Change in height "+f(t.y!-t.height):(t.parameter?"a = "+f(t.a)+" · ":"")+"C = "+f(t.constant)}</text>
  </>;
}
function Contact({t}:{t:Trial}){
  const angle=-Math.atan(t.m)*180/Math.PI;
  return <>
    <text x="220" y="51">Tangent intercept {f(t.c)}</text>
    <path className={s.grid} d="M78 158H362M220 66V250"/>
    <g transform={"translate(220 158) rotate("+angle+")"}>
      <path d="M-89 0H89" className={s.line}/>
      <path d="M0 -86V86" className={s.other} data-normal/>
      <path d="M17 0V-17H0" className={s.axis}/>
      <circle r="5" className={s.dot}/>
    </g>
    <text x="220" y="274">Contact {t.anchor} · C = {f(t.constant)}</text>
    <text x="220" y="307">Tangent {f(t.m)} · normal {t.normal===null?"vertical":f(t.normal)}</text>
  </>;
}

export default function P1CurveRecoveryLab({model,values,change}:ActivityProps<P1CurveRecoveryModel>){
  const t=recoveryTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],[,,last],[,min,max]]=p1CurveRecoveryLabs[model].fields;
  const action=t.touch?"Change intercept":t.parameter?"Change slope":"Change height";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)} formatTick={v=>t.point?v:v/2}>
      {t.touch?<Contact t={t}/>:<Curve t={t}/>}
    </RailPlot>
    <p>{t.touch?"The two lines are centred on their contact point. The right angle marks the normal to the tangent.":
      t.branch?"The dashed line marks the boundary of the given interval. The ring marks the known point.":
      t.parameter?"The short line shows the required gradient at the fixed point.":
      t.move?"The dashed path shows the change from the ring to the dot.":"Move the solid curve to meet the ring. The dashed graph has C = 0."} Values are rounded where needed.</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?1:k+1)}>Next case</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{action}</button>
      {t.point&&<button type="button" onClick={()=>change(0,t.target)}>Fit point</button>}
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{t.hint}</p>}
    {view===2&&<>
      <p><LessonFormula tex={t.formula}/></p>
      <p data-recovery-report>{t.report}</p>
    </>}
  </div>;
}
