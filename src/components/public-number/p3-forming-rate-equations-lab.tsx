import type {ActivityProps} from "@/lib/public-activities";
import {rateTrial,rateText,p3RateEquationsLabs,type P3RateEquationsModel} from "@/lib/public-p3-forming-rate-equations-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function P3RateEquationsLab({model,values,change}:ActivityProps<P3RateEquationsModel>){
  const t=rateTrial(model,values),fields=p3RateEquationsLabs[model].fields;
  const px=(n:number)=>62+320*(n-t.lo)/(t.hi-t.lo),py=(n:number)=>256-188*(n-t.yMin)/(t.yMax-t.yMin);
  const points=Array.from({length:161},(_,n)=>{
    const x=t.lo+(t.hi-t.lo)*n/160;
    return px(x)+","+py(t.f(x));
  });
  return <div className={s.lab}>
    <p><LessonFormula tex={t.formula}/></p>
    <p>{t.note}</p>
    <RailPlot title={t.title} desc={t.xName+" on the horizontal axis. "+t.yName+" on the vertical axis. "+t.report}
      caption={t.caption} lo={0} hi={8} probe={t.probe} move={n=>change(0,n)} formatTick={n=>t.lo+t.step*n}>
      <text x="220" y="49">{t.yName}</text>
      {[0,1,2,3,4].map(n=>{
        const x=t.lo+2*n*t.step,y=t.yMin+n*(t.yMax-t.yMin)/4;
        return <g key={n}>
          <path className={s.grid} d={"M62 "+py(y)+"H382M"+px(x)+" 68V256"}/>
          <text x="32" y={py(y)+6}>{rateText(y)}</text>
          <text x={px(x)} y="282">{x}</text>
        </g>;
      })}
      <path className={s.axis} d={"M62 68V256M62 "+py(0)+"H382"}/>
      <polyline points={points.join(" ")} className={s.line}/>
      <path className={s.guide} d={"M62 "+py(t.y)+"H"+px(t.x)+"V256"}/>
      {t.reference!==null&&<circle cx={px(t.reference)} cy={py(t.f(t.reference))} r="12" fill="none" stroke="currentColor" strokeWidth="2"/>}
      <circle cx={px(t.x)} cy={py(t.y)} r="7" className={s.point}/>
      <text x="220" y="312">{t.xName}</text>
    </RailPlot>
    <div>{[1,2].map(n=><button key={n} type="button" aria-pressed={!!values[n]}
      onClick={()=>change(n,1-values[n])}>{fields[n][0]}</button>)}</div>
    <Modes view={t.view} choose={v=>change(3,v)}/>
    {t.view>0&&<p>{t.hint}</p>}
    {t.view===2&&<p data-rate-report>{t.report} {t.inverse&&"Speeds are rounded to at most four decimal places."}</p>}
  </div>;
}
