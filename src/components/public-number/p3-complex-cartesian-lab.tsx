import type {ActivityProps} from "@/lib/public-activities";
import {cartesianTrial,p3ComplexCartesianLabs,type P3ComplexCartesianModel} from "@/lib/public-p3-complex-cartesian-tools";
import {LessonFormula} from "../lesson-formula";
import {ArgandPlane} from "./p3-argand-plane";
import {Modes,RailPlot,X,Y} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function P3ComplexCartesianLab({model,values,change}:ActivityProps<P3ComplexCartesianModel>){
  const t=cartesianTrial(model,values),fields=p3ComplexCartesianLabs[model].fields;
  const x=X(t.a),y=Y(t.b),u=X(t.answer[0]),v=Y(t.answer[1]);
  return <div className={s.lab}>
    <p><LessonFormula tex={t.formula}/></p>
    <RailPlot title={t.title} desc={t.report} caption={t.caption} lo={0} hi={6} probe={t.probe}
      move={p=>change(0,p)} formatTick={p=>p-3}>
      <ArgandPlane>
        {t.parts?<path className={s.guide} d={"M220 "+y+"H"+x+"V178"}/>:<>
          <path className={s.line} d={"M220 178L"+x+" "+y}/>
          <path className={s.guide} d={(t.move||t.reflect?"M"+x+" "+y:"M220 178")+"L"+u+" "+v}/>
          <circle r="9" cx={x} cy={y} fill="none" stroke="currentColor" strokeWidth="2"/>
        </>}
      </ArgandPlane>
      <circle data-result cx={u} cy={v} className={s.point} r="6"/>
    </RailPlot>
    <p>{t.explanation}</p>
    <div>{[1,2].map(n=><button key={n} type="button" aria-pressed={!!values[n]}
      onClick={()=>change(n,1-values[n])}>{fields[n][0]}</button>)}</div>
    <Modes view={t.view} choose={v=>change(3,v)}/>
    {t.view>0&&<p>{t.hint}</p>}
    {t.view===2&&<p data-cartesian-report>{t.report}</p>}
  </div>;
}
