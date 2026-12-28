import type {ActivityProps} from "@/lib/public-activities";
import {integrateFractionsTrial,type P3IntegrateFractionsModel} from "@/lib/public-p3-integrate-fractions-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot} from "./am-vector-plane";
import s from "./curve-plane.module.css";

import {AccumulationPlot} from "./p3-standard-integrals-lab";

export default function P3IntegrateFractionsLab({model,values,change}:ActivityProps<P3IntegrateFractionsModel>){
  const t=integrateFractionsTrial(model,values);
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
      <button type="button" onClick={()=>change(1,1-t.i)}>Change sign</button>
      <button type="button" onClick={()=>change(2,1-t.j)}>{t.primitive?"Show integrand":"Show primitive"}</button>
    </div>
    <Modes view={t.view} choose={v=>change(3,v)}/>
    {t.view>0&&<><p>{t.hint} The displayed interval avoids all poles.</p><p><LessonFormula tex={"f(x)="+t.rewrite}/></p><p><LessonFormula tex={"F(x)="+t.formula+"+C"}/></p></>}
    {t.view===2&&<p data-integral-report>{t.report} Values are rounded to at most four decimal places.</p>}
  </div>;
}
