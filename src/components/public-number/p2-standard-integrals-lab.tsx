import type {ActivityProps} from "@/lib/public-activities";
import {netChangeTrial,type P2StandardIntegralsModel} from "@/lib/public-p2-standard-integrals-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot} from "./am-vector-plane";
import {AccumulationPlot} from "./p3-standard-integrals-lab";
import s from "./curve-plane.module.css";

export default function P2StandardIntegralsLab({values,change}:ActivityProps<P2StandardIntegralsModel>){
  const t=netChangeTrial(values);
  return <div className={s.lab}>
    <p><LessonFormula tex={"F'(x)=f(x)=\\pi\\cos(\\pi x)"}/></p>
    <RailPlot title={t.primitive?"Track the final height":"Measure the signed change"}
      desc={(t.primitive?"Primitive and tangent. ":"Rate and shaded interval. ")+t.report} caption={t.caption}
      lo={-8} hi={8} probe={t.probe} move={v=>change(0,v)} formatTick={n=>n/8}>
      <AccumulationPlot {...t} extent={4}/>
      <text x="220" y="325">{t.label}</text>
    </RailPlot>
    <p>{t.primitive?"Change the initial height. Does the tangent slope change?":
      "Read from 0 to x. For a rightward move, shading below the axis subtracts from the total. Moving left reverses the signs."}</p>
    <div>
      <button type="button" onClick={()=>change(1,(t.initial+1)%3)}>Change start</button>
      <button type="button" onClick={()=>change(2,1-values[2])}>{t.primitive?"Show rate":"Show primitive"}</button>
    </div>
    <Modes view={t.view} choose={v=>change(3,v)}/>
    {t.view>0&&<><p>All three curves have the same derivative. The starting value disappears when you subtract the initial height.</p>
      <p><LessonFormula tex={"F(x)="+t.initial+"+\\sin(\\pi x)"}/></p></>}
    {t.view===2&&<p data-net-report>{t.report} Readings use up to four decimal places.</p>}
  </div>;
}
