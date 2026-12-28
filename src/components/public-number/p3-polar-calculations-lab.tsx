import type {ActivityProps} from "@/lib/public-activities";
import {polarTrial,p3PolarCalculationsLabs,type P3PolarCalculationsModel} from "@/lib/public-p3-polar-calculations-tools";
import {LessonFormula} from "../lesson-formula";
import {ArgandPlane} from "./p3-argand-plane";
import {Modes,RailPlot,X,Y,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function P3PolarCalculationsLab({model,values,change}:ActivityProps<P3PolarCalculationsModel>){
  const t=polarTrial(model,values),fields=p3PolarCalculationsLabs[model].fields;
  const x=X(t.a[0]),y=Y(t.a[1]),u=X(t.b[0]),v=Y(t.b[1]);
  const from=t.multiply||t.divide?t.alpha:0;
  const trail=Array.from({length:121},(_,n)=>{
    const a=from+(t.angle-from)*n/120;
    const r=t.wrap?6+14*n/120:Math.min(t.r,t.radius)*15;
    return (220+r*Math.cos(a))+","+(178-r*Math.sin(a));
  });
  return <div className={s.lab}>
    <p><LessonFormula tex={t.formula}/></p>
    <RailPlot title={t.title} desc={t.report} caption={t.caption} lo={0} hi={12} probe={t.probe}
      move={p=>change(0,p)} formatTick={p=>p?"π":"−π"}>
      <ArgandPlane>
        <circle cx="220" cy="178" r={24*t.radius} className={s.grid}/>
        {t.convert?<path className={s.guide} d={"M220 178H"+u+"V"+v}/>:<>
          <path className={s.guide} d={"M220 178L"+x+" "+y}/>
          <circle cx={x} cy={y} r="10" fill="none" stroke="currentColor" strokeWidth="2"/>
        </>}
        {t.roots&&<>
          <path className={s.guide} d={"M220 178L"+(440-u)+" "+(356-v)}/>
          <circle data-other-root cx={440-u} cy={356-v} r="5" fill="none" stroke={jade} strokeWidth="3"/>
        </>}
        <path className={s.line} d={"M220 178L"+u+" "+v}/>
        <polyline points={trail.join(" ")} fill="none" stroke={copper} strokeWidth="3"/>
        <circle data-polar-dot className={s.point} cx={u} cy={v} r="6"/>
      </ArgandPlane>
    </RailPlot>
    <p>{t.convert?"The dot represents z. ":t.roots?"Large ring for z, solid dot for the selected root. ":
      "The ring marks z. The dot marks the result. "}Drag to change the starting angle. Values shown to at most four decimal places.</p>
    <div>{[1,2].map(n=><button key={n} type="button" aria-pressed={!!values[n]}
      onClick={()=>change(n,1-values[n])}>{fields[n][0]}</button>)}</div>
    <Modes view={t.view} choose={v=>change(3,v)}/>
    {t.view>0&&<p>{t.hint}</p>}
    {t.view===2&&<p data-polar-report>{t.report}</p>}
  </div>;
}
