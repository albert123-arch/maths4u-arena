import type {ActivityProps} from "@/lib/public-activities";
import {complexAngleTrial,p3ComplexAnglesLabs,type P3ComplexAnglesModel} from "@/lib/public-p3-modulus-and-argument-tools";
import {LessonFormula} from "../lesson-formula";
import {ArgandPlane} from "./p3-argand-plane";
import {Modes,RailPlot,X,Y,jade,copper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function P3ComplexAnglesLab({model,values,change}:ActivityProps<P3ComplexAnglesModel>){
  const t=complexAngleTrial(model,values),fields=p3ComplexAnglesLabs[model].fields;
  const x=X(t.a[0]),y=Y(t.a[1]),u=X(t.b[0]),v=Y(t.b[1]);
  const arc=t.angle??0,r=Math.min(30,16*t.distance);
  const points=Array.from({length:65},(_,n)=>{
    const angle=n*arc/64;
    return (x+r*Math.cos(angle))+","+(y-r*Math.sin(angle));
  });
  return <div className={s.lab}>
    <p><LessonFormula tex={t.formula}/></p>
    <RailPlot title={t.title} desc={t.report} caption={t.caption} lo={0} hi={fields[0][2]} probe={t.probe}
      move={p=>change(0,p)} formatTick={p=>t.polar?((p>0)!==!!t.j?"π":"−π"):p-4}>
      <ArgandPlane>
        {t.polar&&<circle cx="220" cy="178" r={24*t.distance} className={s.grid}/>}
        <path className={s.guide} d={"M"+x+" "+y+"H"+u+"V"+v}/>
        <path className={s.line} d={"M"+x+" "+y+"L"+u+" "+v}/>
        {t.step&&<>
          <path d={"M"+x+" "+y+"h48"} stroke={jade} strokeWidth="2"/>
          <circle cx={x} cy={y} r="10" fill="none" stroke="currentColor" strokeWidth="2"/>
        </>}
        {!t.length&&arc!==0&&<polyline data-turn={Math.sign(arc)} points={points.join(" ")} fill="none" stroke={copper} strokeWidth="3"/>}
        <circle className={s.point} cx={u} cy={v} r="6"/>
      </ArgandPlane>
    </RailPlot>
    <p>{t.step?"From the ring to the dot. ":""}Argument interval {t.convention}. Values shown to at most four decimal places.</p>
    <div>{[1,2].map(n=><button key={n} type="button" aria-pressed={!!values[n]}
      onClick={()=>change(n,1-values[n])}>{fields[n][0]}</button>)}</div>
    <Modes view={t.view} choose={v=>change(3,v)}/>
    {t.view>0&&<p>{t.hint}</p>}
    {t.view===2&&<p data-angle-report>{t.report}</p>}
  </div>;
}
