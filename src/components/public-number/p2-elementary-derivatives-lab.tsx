import type {ActivityProps} from "@/lib/public-activities";
import {p2GradientTrial,p2ElementaryDerivativesLabs,type P2ElementaryDerivativesModel} from "@/lib/public-p2-elementary-derivatives-tools";
import {slopeRead} from "@/lib/public-p3-elementary-derivatives-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot} from "./am-vector-plane";
import {SlopeDiagram} from "./p3-elementary-derivatives-lab";
import s from "./curve-plane.module.css";

export default function P2ElementaryDerivativesLab({model,values,change}:ActivityProps<P2ElementaryDerivativesModel>){
  const t=p2GradientTrial(model,values),[[,lo,hi]]=p2ElementaryDerivativesLabs[model].fields;
  const pole=Math.PI/(2*Math.abs(t.k)),layer=t.tan?2:1;
  return <div className={s.lab}>
    <p><LessonFormula tex={t.expression}/></p>
    <RailPlot title={t.title} desc={[t.expression,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={t.probe} move={v=>change(0,v)}>
      <SlopeDiagram x={t.x} y={t.y} m={t.m} value={t.value}
        bounds={t.tan?[-1.6,1.6,-4,4]:[-2,2,-4,4]} breaks={t.tan?[-pole,pole]:[]}
        other={t.overlay?t.gradient:undefined}/>
      <text x="220" y="320">{t.label}</text>
    </RailPlot>
    <p>{t.tan?"Angles are in radians. Vertical lines mark the excluded inputs.":
      "Inner value "+slopeRead(t.u)+", inner rate "+slopeRead(t.du)+"."}
      {t.overlay&&" The coloured dashed curve shows the derivative."}</p>
    <div>
      {t.tan?<button type="button" onClick={()=>change(1,(t.i+1)%4)}>Next rate</button>:
        <button type="button" onClick={()=>change(2,1-t.j)}>Swap function</button>}
      <button type="button" aria-pressed={t.overlay} onClick={()=>change(layer,1-values[layer])}>Toggle derivative</button>
    </div>
    <Modes view={t.view} choose={v=>change(3,v)}/>
    {t.view>0&&<><p>{t.hint}</p><p><LessonFormula tex={t.formula}/></p></>}
    {t.view===2&&<p data-gradient-report>{t.report} Readings use up to four decimal places.</p>}
  </div>;
}
