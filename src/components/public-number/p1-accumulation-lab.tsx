import type {ActivityProps} from "@/lib/public-activities";
import {accumulationTrial,levelLabel as f,p1AccumulationLabs,type P1AccumulationModel} from "@/lib/public-p1-accumulation-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof accumulationTrial>;
function Steps({t}:{t:Trial}){
  const labels=["Second derivative "+f(t.second(t.x)),"Slope "+f(t.slope(t.x)),"Height "+f(t.height(t.x))];
  return <>{labels.map((line,i)=><g key={i} data-stage transform={"translate(220 "+(89+i*94)+")"}>
    <rect x="-136" y="-21" width="272" height="42" fill={paper} stroke={i===1?copper:jade} strokeWidth="2" rx="10"/>
    <text y="6">{line}</text>
    {i<2&&<>
      <path className={s.axis} d="M-92 21V67l-8 -9M-92 67l8 -9"/>
      <text x="25" y="53">Integrate · {i?"B = "+f(t.B):"A = "+f(t.A)}</text>
    </>}
  </g>)}</>;
}
function Data({t}:{t:Trial}){
  const points=Array.from({length:169},(_,i)=>i/28-3);
  const X=(x:number)=>220+54*x;
  const H=t.height,values=points.map(H);
  const lo=Math.min(0,...values),hi=Math.max(0,...values),Y=(z:number)=>223-142*(z-lo)/(hi-lo);
  return <>
    <path d={"M44 "+Y(0)+"H396M220 66V239"} className={s.grid}/>
    <polyline points={points.map(z=>X(z)+","+Y(H(z))).join(" ")} className={s.line}/>
    {t.turn&&<path className={s.guide} d={"M"+(X(t.h)-34)+" "+Y(H(t.h))+"h68"}/>}
    {(t.turn?[t.h]:[t.l,t.r]).map(z=><circle key={z} data-anchor cx={X(z)} cy={Y(H(z))} r="10" fill="none" stroke={copper} strokeWidth="3"/>)}
    <circle cx={X(t.x)} cy={Y(H(t.x))} r="5" className={s.dot}/>
    <text x="220" y="270">{t.constants}</text>
    <text x="220" y="308">Height {f(H(t.x))} · slope {f(t.slope(t.x))}</text>
  </>;
}
function Integral({t}:{t:Trial}){
  const lo=Math.min(t.intercept-6*t.m,0),hi=Math.max(t.intercept+6*t.m,t.c);
  const Y=(z:number)=>226-149*(z-lo)/(hi-lo);
  return <>
    <path className={s.grid} d={"M46 "+Y(0)+"H394M220 64V238"}/>
    <path className={s.line} d={"M58 "+Y(t.intercept-6*t.m)+"L382 "+Y(t.intercept+6*t.m)}/>
    <path d={"M43 "+Y(t.c)+"H397"} stroke={copper} strokeDasharray="7 5" strokeWidth="3" data-goal/>
    <circle cx={220+27*t.step} cy={Y(t.total)} r="6" className={s.dot}/>
    <text x="220" y="270">{t.equation} · trial {f(t.total)}</text>
    <text x="220" y="308">{t.outcome}</text>
  </>;
}
function Running({t}:{t:Trial}){
  const X=(x:number)=>57+54*x,Y=(r:number)=>159-10*r;
  return <>
    <path className={s.axis} d="M57 67V238M57 159H381"/>
    {Array.from({length:t.step*10},(_,i)=>{
      const rate=t.flux.rate((i+.5)/20);
      return <rect key={i} x={X(i/20)} y={Math.min(159,Y(rate))} width="2.7" height={Math.abs(rate)*10} fill={rate<0?copper:jade} opacity=".42"/>;
    })}
    <polyline className={s.line} points={Array.from({length:121},(_,i)=>X(i/20)+","+Y(t.flux.rate(i/20))).join(" ")}/>
    <circle cx={X(t.x)} cy={Y(t.flux.rate(t.x))} r="6" className={s.dot}/>
    <text x="220" y="270">Gain {f(t.increase)} · loss {f(t.loss)}</text>
    <text x="220" y="308">Net {f(t.net)} · amount {f(t.level)}</text>
  </>;
}
export default function P1AccumulationLab({model,values,change}:ActivityProps<P1AccumulationModel>){
  const t=accumulationTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],[,,last],[,min,max]]=p1AccumulationLabs[model].fields;
  const action=t.parameter?"Change target":t.rate?"Change start":"Change height";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.given,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)} formatTick={z=>t.parameter?z:z/2}>
      <text x="220" y="49">{t.given}</text>
      {t.initial?<Steps t={t}/>:t.parameter?<Integral t={t}/>:t.rate?<Running t={t}/>:<Data t={t}/>}
    </RailPlot>
    <p>{t.initial?"Read down from the second derivative to the value at the selected input.":
      t.parameter?"The solid graph gives the integral against k. The dashed line marks the target. Trial values are integers.":
      t.rate?"The dot shows the current rate. Shading below the axis counts as a loss.":
      "Rings show the required data. The dot is the moving probe."} Values are rounded where needed.</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?1:k+1)}>{t.initial?"Change slope":"Next case"}</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{action}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{t.hint}</p>}
    {view===2&&<>
      <p><LessonFormula tex={t.formula}/></p>
      <p data-accumulation-report>{t.report}</p>
    </>}
  </div>;
}
