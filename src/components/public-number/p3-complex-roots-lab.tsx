import type {ActivityProps} from "@/lib/public-activities";
import {complexRootsTrial,p3ComplexRootsLabs,type P3ComplexRootsModel} from "@/lib/public-p3-complex-roots-tools";
import {cartesian} from "@/lib/public-p3-complex";
import {LessonFormula} from "../lesson-formula";
import {ArgandPlane} from "./p3-argand-plane";
import {Modes,RailPlot,X,Y,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function P3ComplexRootsLab({model,values,change}:ActivityProps<P3ComplexRootsModel>){
  const t=complexRootsTrial(model,values),fields=p3ComplexRootsLabs[model].fields;
  const x=X(t.a),y=Y(t.b),u=X(t.q[0]),v=Y(t.q[1]);
  return <div className={s.lab}>
    <p><LessonFormula tex={t.rule}/></p>
    <RailPlot title={t.title} desc={t.report} caption={t.caption} lo={0} hi={6} probe={t.probe}
      move={p=>change(0,p)} formatTick={p=>p-3}>
      <ArgandPlane>
        <path className={s.guide} d={"M"+x+" "+y+"L"+u+" "+v}/>
        <circle r="9" cx={x} cy={y} fill="none" stroke="currentColor" strokeWidth="2"/>
        <circle cx={u} cy={v} className={s.point} r="6"/>
        {t.cubic&&<rect data-real-root x={X(t.u)-6} y="172" width="12" height="12" fill={jade}/>}
      </ArgandPlane>
    </RailPlot>
    <p>{t.note}</p>
    <div>{[1,2].map(n=><button key={n} type="button" aria-pressed={!!values[n]}
      onClick={()=>change(n,1-values[n])}>{fields[n][0]}</button>)}</div>
    <Modes view={t.view} choose={v=>change(3,v)}/>
    {t.view>0&&<p>{t.hint}</p>}
    {t.view===2&&<>
      <p><LessonFormula tex={t.opposite||t.trial?"("+cartesian(t.p,true)+")^2="+cartesian(t.square,true):
        "z_1="+cartesian(t.p,true)+",\\quad z_2="+cartesian(t.q,true)}/></p>
      <p data-complex-roots-report>{t.report}</p>
    </>}
  </div>;
}
