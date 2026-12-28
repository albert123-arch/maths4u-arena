import type {ActivityProps} from "@/lib/public-activities";
import {standardIntegralsTrial,type P3StandardIntegralsModel} from "@/lib/public-p3-standard-integrals-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,jade,copper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type WindowProps={x:number;f:(z:number)=>number;F:(z:number)=>number;extent:number;primitive:boolean;radius?:number};

export function AccumulationPlot({x,f,F,extent,primitive,radius=1}:WindowProps){
  const X=(z:number)=>220+150*z/radius,Y=(v:number)=>165-111*v/extent;
  const g=primitive?F:f;
  const curve=(a:number,b:number)=>Array.from({length:161},(_,i)=>{
    const z=a+(b-a)*i/160;
    return (i?"L":"M")+X(z)+" "+Y(g(z));
  }).join("");
  const slope=f(x),h=Math.min(radius*.23,extent*.23/Math.max(.001,Math.abs(slope)));
  const a=Math.max(x-h,-radius),b=Math.min(x+h,radius);
  return <>
    {[-1,0,1].map(n=><g key={n}>
      <path d={"M70 "+Y(n*extent)+"H370M"+X(n*radius)+" 54V276"} className={n?s.grid:s.axis}/>
      <text x="48" textAnchor="end" y={Y(n*extent)+6}>{n*extent}</text>
      <text x={X(n*radius)} y="302">{n*radius}</text>
    </g>)}
    <text x="395" y="170">x</text><text x="220" y="44">{primitive?"F(x)":"f(x)"}</text>
    {!primitive&&<path data-fill d={curve(0,x)+"L"+X(x)+" 165L220 165Z"} fill={x<0?copper:jade} opacity=".24"/>}
    <path className={s.line} d={curve(-radius,radius)}/>
    <path className={s.guide} d={"M"+X(x)+" 165V"+Y(g(x))}/>
    {primitive&&<path className={s.span} data-slope d={"M"+X(a)+" "+Y(F(x)+slope*(a-x))+"L"+X(b)+" "+Y(F(x)+slope*(b-x))}/>}
    <circle cx={X(x)} cy={Y(g(x))} r="6" className={s.point}/>
  </>;
}

export default function P3StandardIntegralsLab({model,values,change}:ActivityProps<P3StandardIntegralsModel>){
  const t=standardIntegralsTrial(model,values);
  return <div className={s.lab}>
    <p><LessonFormula tex={"f(x)="+t.expression}/></p>
    <RailPlot title={t.title} desc={[t.expression,t.report].join(". ")} caption={t.caption}
      lo={-8} hi={8} probe={t.probe} move={v=>change(0,v)} formatTick={n=>n/8}>
      <AccumulationPlot {...t}/>
      <text x="220" y="325">{t.label}</text>
    </RailPlot>
    <p>{t.primitive?"The short tangent has slope f(x). Compare the change in height from zero.":
      "The shade shows the region between the limits. For x below zero the integration runs left."}</p>
    <div>
      <button type="button" onClick={()=>change(1,1-t.i)}>Change function</button>
      <button type="button" onClick={()=>change(2,1-t.j)}>{t.primitive?"Show integrand":"Show primitive"}</button>
    </div>
    <Modes view={t.view} choose={v=>change(3,v)}/>
    {t.view>0&&<><p>{t.hint}</p><p><LessonFormula tex={"F(x)="+t.formula+"+C"}/></p></>}
    {t.view===2&&<p data-integral-report>{t.report} Values are rounded to at most four decimal places.</p>}
  </div>;
}
