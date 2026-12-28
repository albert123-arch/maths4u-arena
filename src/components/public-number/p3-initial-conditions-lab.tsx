import type {ActivityProps} from "@/lib/public-activities";
import {initialTrial,initialText,p3InitialConditionsLabs,type P3InitialConditionsModel} from "@/lib/public-p3-initial-conditions-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper} from "./am-vector-plane";
import {CalculusPlot} from "./am-calculus-plot";
import s from "./curve-plane.module.css";

function Branches({t}:{t:ReturnType<typeof initialTrial>}){
  const px=(v:number)=>220+56*v,py=(v:number)=>159-25*v;
  return <>
    <path className={s.axis} d="M52 159H388M220 59V259"/>
    <path className={s.guide} d={"M"+px(t.pole)+" 59V259"}/>
    <text x="220" y="48">y</text><text x="405" y="165">x</text>
    {[-3,-2,-1,0,1,2,3].map(n=><text key={n} x={px(n)} y="284">{n}</text>)}
    {[-1,1].map(dir=>{
      const inside=(t.x0-t.pole)*dir>0;
      const pts=Array.from({length:81},(_,n)=>{
        const x=t.pole+.25*dir+(3*dir-t.pole-.25*dir)*n/80;
        return px(x)+","+py(t.solution(x));
      });
      return <polyline key={dir} data-branch={inside?"selected":"other"} className={inside?s.line:s.other} points={pts.join(" ")}/>;
    })}
    <circle cx={px(t.x0)} cy={py(t.y0)} r="10" stroke="currentColor" strokeWidth="2" fill="none"/>
    {t.y!==null?<circle data-probe-value cx={px(t.x)} cy={py(t.y)} className={s.point} r="6"/>:
      <path d={"M"+(px(t.pole)-7)+" 152l14 14m0 -14l-14 14"} stroke={copper} strokeWidth="3"/>}
  </>;
}

export default function P3InitialConditionsLab({model,values,change}:ActivityProps<P3InitialConditionsModel>){
  const t=initialTrial(model,values),fields=p3InitialConditionsLabs[model].fields;
  const tick=(n:number)=>t.fit?n-4:(n-4)/2;
  return <div className={s.lab}>
    <p><LessonFormula tex={"y'="+t.ode+",\\quad "+t.condition}/></p>
    <p><LessonFormula tex={t.formula}/></p>
    <RailPlot title={t.title} desc={t.report} caption={t.caption} lo={0} hi={8} probe={t.probe} move={v=>change(0,v)} formatTick={tick}>
      {t.interval?<Branches t={t}/>:<CalculusPlot top={63} bottom={263} radius={2} limit={t.branch?7:t.multiplier?12:11} name="y"
        lines={[{value:t.solution,style:"curve"},...(t.branch?[{value:()=>3,style:"chord" as const}]:
          t.verify?[{value:(v:number)=>t.y!+t.actual*(v-t.x),style:"tangent" as const}]:[])]}
        points={[{x:t.x0,y:t.y0,guide:true},t.fit?{x:t.x0,y:t.solution(t.x0)}:{x:t.x,y:t.y!}]}/>}
      <text x="220" y="314">{t.lower}</text>
    </RailPlot>
    <p>{t.explanation}</p>
    <div>{[1,2].map(n=><button key={n} type="button" aria-pressed={!!values[n]}
      onClick={()=>change(n,1-values[n])}>{fields[n][0]}</button>)}</div>
    <Modes view={t.view} choose={v=>change(3,v)}/>
    {t.view>0&&<p>{t.hint}</p>}
    {t.view===2&&<p data-initial-report>{t.report} {t.fit&&"Required "+(t.anchor?"C":"A")+" = "+initialText(t.goal)+"."}</p>}
  </div>;
}
