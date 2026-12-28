import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {integralLabel as f,powerTrial,p1PowerIntegralsLabs,type P1PowerIntegralsModel} from "@/lib/public-p1-power-integrals-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof powerTrial>;
function Plots({t}:{t:Trial}){
  const id=useId(),X=(x:number)=>220+54*x;
  const fn=t.family?t.rule.F:t.rule.f;
  const pts=Array.from({length:217},(_,i)=>i/36-3);
  const scale=84/(Math.max(...pts.map(z=>Math.abs(fn(z))))+(t.family?4:0));
  const Y=(z:number,c=0)=>148-scale*(fn(z)+c);
  const path=(c:number)=>pts.map(z=>X(z)+","+Y(z,c)).join(" ");
  const low=Math.min(t.x,t.u),high=Math.max(t.x,t.u);
  return <>
    <text x="220" y="48">{t.family?"Constant "+f(t.c):"From "+f(t.u)+" to "+f(t.x)}</text>
    <defs><clipPath id={id}><rect x="34" y="60" width="372" height="176"/></clipPath></defs>
    <g clipPath={"url(#"+id+")"}>
      <path className={s.axis} d="M50 148H390M220 60V236"/>
      {t.family?<polyline points={path(0)} className={s.guide}/>:<>
        {Array.from({length:108},(_,i)=>{
          const z=low+(high-low)*(i+.5)/108;
          return <rect key={i} x={X(z)-(high-low)/4} y={Math.min(148,Y(z))} width={(high-low)/2}
            height={Math.abs(Y(z)-148)} fill={fn(z)<0?copper:jade} opacity=".45"/>;
        })}
        {[t.x,t.u].map((v,i)=><path key={i} d={"M"+X(v)+" 148V"+Y(v)} className={s.guide}/>)}
      </>}
      <polyline points={path(t.constant)} className={s.line}/>
      {t.family&&<path data-tangent d={"M"+X(t.x-.6)+" "+(Y(t.x,t.c)+.6*t.slope*scale)+"L"+X(t.x+.6)+" "+(Y(t.x,t.c)-.6*t.slope*scale)} stroke={copper} strokeWidth="3"/>}
      <circle cx={X(t.x)} cy={Y(t.x,t.constant)} r="5.5" className={s.dot}/>
    </g>
    {[-3,-2,-1,0,1,2,3].map(x=><text x={X(x)} key={x} y="260">{x}</text>)}
    {t.family?<text x="220" y="302">Height {f(t.top)} · slope {f(t.slope)}</text>:<>
      <text x="220" y="288">F at bounds · {f(t.base)} to {f(t.top)}</text>
      <text x="220" y="314">Upper minus lower = {f(t.difference)}</text>
    </>}
  </>;
}
function Reverse({t}:{t:Trial}){
  const rev=t.power&&!!t.c;
  const labels=t.m===0?["Old power −1","Adding 1 gives 0","Division by zero","Use another method"]:
    rev?["Start with "+f(t.coefficient!),"Multiply by "+f(t.m),"Power drops to "+f(t.n),"Recovered factor "+t.mult]:
    ["Power "+f(t.n)+" becomes "+f(t.m),"Inner slope "+f(t.a),"Divide "+t.mult+" by "+f(t.m*t.a),"New coefficient "+f(t.coefficient!)];
  return <>{labels.map((title,i)=><g key={i} transform={"translate(220 "+(76+70*i)+")"}>
    <rect x="-166" y="-21" width="332" height="42" rx="8" stroke={i===3?copper:jade} fill="none" strokeWidth="2"/>
    <text y="6">{title}</text>
    {i<3&&<path className={s.axis} d="M0 21V45l-6 -8M0 45l6 -8"/>}
  </g>)}</>;
}
function Window({t}:{t:Trial}){
  const scale=156/Math.max(t.partial(t.step),t.total??0);
  return <>
    <text x="220" y="49">{t.end.tail?"From 1 towards infinity":"From near zero to 1"}</text>
    <path d="M40 234H400" className={s.axis}/>
    {Array.from({length:t.step},(_,i)=>{
      const h=t.partial(i+1)*scale;
      return <rect key={i} x={51+44*i} y={234-h} width="27" height={h} data-partial fill={jade}/>;
    })}
    {t.finite&&<path data-limit className={s.guide} d="M40 78H400"/>}
    {Array.from({length:8},(_,i)=><text key={i} x={64+44*i} y="257">{i+1}</text>)}
    <text x="220" y="284">Partial integral {f(t.partial(t.step))}</text>
    <text x="220" y="311">{t.finite?"Limit "+f(t.total!):"No finite limit"}</text>
  </>;
}
export default function P1PowerIntegralsLab({model,values,change}:ActivityProps<P1PowerIntegralsModel>){
  const t=powerTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],[,,last],[,min,max]]=p1PowerIntegralsLabs[model].fields;
  const action=t.family?"Change constant":t.power?c?"Integrate":"Differentiate":t.inner?"Change power":t.limit?"Change factor":"Move lower limit";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)} formatTick={v=>t.family||t.directed?v/2:v}>
      {t.family||t.directed?<Plots t={t}/>:t.limit?<Window t={t}/>:<Reverse t={t}/>}
    </RailPlot>
    <p>{t.limit?"The bars show successive cutoff stages. The dashed line appears for a finite limit. The vertical scale adjusts.":
      t.family?"The dashed graph has zero constant. The short line is the tangent.":
      t.directed?"The shaded strips show positive and negative heights. The dot marks the upper limit.":
      "Use positive bases for this experiment. Add an arbitrary constant to the integral."} Values are rounded where needed.</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?1:k+1)}>Next case</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{action}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{t.hint}</p>}
    {view===2&&<>
      <p><LessonFormula tex={t.formula}/></p>
      <p data-integral-report>{t.report}</p>
    </>}
  </div>;
}
