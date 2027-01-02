import type {ActivityProps} from "@/lib/public-activities";
import {trigAreaTrial,type P2TrigonometricIntegralsModel} from "@/lib/public-p2-trigonometric-integrals-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot} from "./am-vector-plane";
import {AccumulationPlot} from "./p3-standard-integrals-lab";
import s from "./curve-plane.module.css";

export default function P2TrigonometricIntegralsLab({model,values,change}:ActivityProps<P2TrigonometricIntegralsModel>){
  const t=trigAreaTrial(model,values),lobes=model==="p2ProductArea";
  return <div className={s.lab}>
    <p><LessonFormula tex={"f(x)="+t.expression}/></p>
    <RailPlot title={t.title} desc={[t.expression,t.report].join(". ")} caption={t.caption}
      lo={0} hi={8} probe={t.probe} move={v=>change(0,v)} formatTick={n=>n/8}>
      <AccumulationPlot {...t}/>
      <text x="220" y="325">{t.label}</text>
    </RailPlot>
    <p>{t.primitive?"This primitive starts at zero. Its tangent slope is the original integrand.":
      t.absolute?"From 0 to x, each shaded part now adds to the area.":"Only the shaded interval from 0 to x counts. Parts below the axis subtract."}</p>
    <div>
      <button type="button" onClick={()=>change(1,1-t.i)}>{lobes?"Change frequency":model==="p2TanSquare"?"Change angle":"Change weight"}</button>
      <button type="button" onClick={()=>change(2,1-t.j)}>{lobes?t.absolute?"Show signed":"Reflect below axis":t.primitive?"Show integrand":"Show primitive"}</button>
    </div>
    <Modes view={t.view} choose={v=>change(3,v)}/>
    {t.view>0&&<><p>{t.hint}</p><p><LessonFormula tex={"f(x)="+t.rewrite}/></p></>}
    {t.view===2&&<p data-area-report>{t.report} Values use up to four decimal places.</p>}
  </div>;
}
