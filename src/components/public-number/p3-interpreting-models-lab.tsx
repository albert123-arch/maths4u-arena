import type {ActivityProps} from "@/lib/public-activities";
import {meaningTrial,p3ModelMeaningLabs,type P3ModelMeaningModel} from "@/lib/public-p3-interpreting-models-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function P3ModelMeaningLab({model,values,change}:ActivityProps<P3ModelMeaningModel>){
  const t=meaningTrial(model,values),fields=p3ModelMeaningLabs[model].fields;
  const px=(v:number)=>62+40*v,py=(v:number)=>256-188*v/t.max;
  const points=Array.from({length:161},(_,n)=>{
    const v=t.dry&&t.j?t.end*(1-((160-n)/160)**2):t.end*n/160;
    return px(v)+","+py(t.f(v));
  });
  const left=Math.max(0,t.time-1),right=Math.min(8,t.time+1);
  return <div className={s.lab}>
    <p><LessonFormula tex={t.formula}/></p>
    <p>{t.note}</p>
    <RailPlot title={t.title} desc={t.caption+". "+t.report} caption={t.caption}
      lo={0} hi={8} probe={t.time} move={n=>change(0,n)}>
      <text x="220" y="49">{t.axis}</text>
      {t.window&&<rect data-observed={t.observed} x="62" y="68" width={40*t.observed} height="188" fill={jade} opacity=".14"/>}
      {[0,1,2,3,4].map(n=>{
        const x=2*n,y=n*t.max/4;
        return <g key={n}>
          <path className={s.grid} d={"M62 "+py(y)+"H382M"+px(x)+" 68V256"}/>
          <text x="30" y={py(y)+6}>{y}</text>
          <text x={px(x)} y="282">{x}</text>
        </g>;
      })}
      <path className={s.axis} d="M62 68V256H382"/>
      {!t.dry&&<path className={s.other} d={"M62 "+py(t.level)+"H382"}/>}
      <polyline points={points.join(" ")} className={s.line}/>
      <path className={s.guide} d={"M"+px(t.time)+" 68V256"}/>
      {t.speed&&t.y!==null&&t.rate!==null&&<path className={s.axis}
        d={"M"+px(left)+" "+py(t.y+t.rate*(left-t.time))+"L"+px(right)+" "+py(t.y+t.rate*(right-t.time))}/>}
      {t.y!==null&&<circle data-measure cx={px(t.time)} cy={py(t.y)} r="7" className={s.point}/>}
      <text x="220" y="312">Time ({t.clock})</text>
    </RailPlot>
    <div>{[1,2].map(n=><button key={n} type="button" aria-pressed={!!values[n]}
      onClick={()=>change(n,1-values[n])}>{fields[n][0]}</button>)}</div>
    <Modes view={t.view} choose={v=>change(3,v)}/>
    {t.view>0&&<p>{t.hint}</p>}
    {t.view===2&&<p data-meaning-report>{t.report} Values are shown to at most four decimal places.</p>}
  </div>;
}
