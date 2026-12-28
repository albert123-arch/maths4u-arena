import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {modulusGraphsTrial,p3ModulusGraphsLabs,type P3ModulusGraphsModel} from "@/lib/public-p3-modulus-graphs-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof modulusGraphsTrial>;
function Distance({t}:{t:Trial}){
  const x=(v:number)=>220+17*v;
  return <>
    <text x="220" y="64">Centre · {t.h}</text>
    <path className={s.guide} d={"M"+x(t.h)+" 83V244"}/>
    <path className={s.axis} d="M24 167H416"/>
    {Array.from({length:23},(_,i)=><path key={i} d={"M"+x(i-11)+" 161v12"} className={s.axis}/>)}
    {[t.step,t.reflect].map((v,i)=><g key={i}>
      <path stroke={i?copper:jade} strokeWidth="4" fill="none" d={"M"+x(t.h)+" "+(i?208:126)+"H"+x(v)+"V167"}/>
      <circle data-distance={Math.abs(t.h-v)} cx={x(v)} cy={i?208:126} r="7" fill={i?copper:jade}/>
      <text x={x(v)} y={i?241:104}>{v}</text>
    </g>)}
    <text x="220" y="282">Distance · {Math.abs(t.step-t.h)}</text>
    <text x="220" y="316">Height after scaling · {t.y}</text>
  </>;
}
function Graph({t}:{t:Trial}){
  const id=useId(),limit=t.level?8:t.range?6:4;
  const top=t.level?6:t.fold?12:16,bottom=t.branches?-2:-top;
  const X=(x:number)=>222+168*x/limit,Y=(y:number)=>281-224*(y-bottom)/(top-bottom);
  const pt=(x:number,y=t.f(x))=>X(x)+" "+Y(y);
  const ticks=t.branches?[0,4,8,12,16]:[bottom,bottom/2,0,top/2,top];
  return <>
    <defs><clipPath id={id}><rect x="48" y="50" width="348" height="238"/></clipPath></defs>
    {Array.from({length:9},(_,i)=>(i-4)*limit/4).map((x,i)=><g key={i}>
      <path className={x?s.grid:s.axis} d={"M"+X(x)+" 57V281"}/>
      {(!t.range||i%2===0)&&<text x={X(x)} y="310">{x}</text>}
    </g>)}
    {ticks.map(y=><g key={y}>
      <path className={y?s.grid:s.axis} d={"M54 "+Y(y)+"H390"}/>
      <text x="43" textAnchor="end" y={Y(y)+6}>{y}</text>
    </g>)}
    <text x="416" y={Y(0)+6}>x</text><text x="222" y="44">y</text>
    <g clipPath={"url(#"+id+")"}>
      {t.fold&&<path className={s.other} d={"M"+pt(-limit,t.inside(-limit))+"L"+pt(limit,t.inside(limit))}/>}
      {t.range&&<path className={s.other} d={"M54 "+Y(t.v)+"H390"}/>}
      {[ -limit,limit ].map(x=><path key={x} d={"M"+pt(t.h,t.v)+"L"+pt(x)} data-branch={x<0?t.left:t.right}
        className={s.line} opacity={t.branches&&(t.step-t.h)*x<0?.28:1}/>)}
      <circle cx={X(t.h)} cy={Y(t.v)} r="6" className={s.partner} data-corner={t.label}/>
      {t.level?<><path className={s.other} d={"M54 "+Y(t.step)+"H390"}/>
        {t.hits.map(x=><circle key={x} className={s.point} cx={X(x)} cy={Y(t.step)} r="6" data-level-input={x}/>)}</>:<>
        <path className={s.guide} d={"M"+pt(t.step,0)+"L"+pt(t.step)+"H"+X(0)}/>
        {t.fold&&t.inside(t.step)<0&&<>
          <path className={s.guide} d={"M"+pt(t.step,0)+"L"+pt(t.step,t.inside(t.step))}/>
          <circle className={s.dot} r="5" cx={X(t.step)} cy={Y(t.inside(t.step))} data-negative={t.inside(t.step)}/>
        </>}
        <circle className={s.point} cx={X(t.step)} cy={Y(t.y)} r="6" data-height={t.y}/>
      </>}
    </g>
  </>;
}
export default function P3ModulusGraphsLab({model,values,change}:ActivityProps<P3ModulusGraphsModel>){
  const t=modulusGraphsTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],[,first,last],[,min,max]]=p3ModulusGraphsLabs[model].fields;
  const note=t.distance?"The upper segment reaches your input. The lower segment reaches its reflection in the centre.":
    t.fold?"The dashed line shows the original linear expression. The solid graph keeps every non-negative height and folds the rest upwards.":
    t.branches?"The stronger ray contains the selected input. Both rays meet at x = "+t.label+".":
    t.range?"The dashed line passes through the corner. Follow the probe to check which heights occur.":
    "The dashed horizontal line marks the chosen level. Dots on that line show where it meets the solid graph.";
  return <div className={s.lab}>
    <p><LessonFormula tex={"f(x)="+t.expression}/></p>
    <RailPlot title={t.title} desc={[t.title,t.expression,t.caption,t.report].join(". ")} caption={t.caption} lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.distance?<Distance t={t}/>:<Graph t={t}/>}
    </RailPlot>
    <p>{note}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?first:k+1)}>{t.distance?"Next centre":t.range||t.level?"Next multiplier":"Next gradient"}</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.distance?"Next scale":t.level?"Next corner":t.range?"Shift up":"Next constant"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<><p>{t.hint}</p><p><LessonFormula tex={t.formula}/></p></>}
    {view===2&&<p data-modulus-report>{t.report}</p>}
  </div>;
}
