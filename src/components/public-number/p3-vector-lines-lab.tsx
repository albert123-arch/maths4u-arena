import type {ActivityProps} from "@/lib/public-activities";
import {lineTrial,p3VectorLinesLabs,type P3VectorLinesModel} from "@/lib/public-p3-vector-lines-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes} from "./am-vector-plane";
import {TurnButtons,VectorScene} from "./p3-vector-scene";
import s from "./curve-plane.module.css";

export default function P3VectorLinesLab({model,values,change}:ActivityProps<P3VectorLinesModel>){
  const t=lineTrial(model,values),fields=p3VectorLinesLabs[model].fields;
  return <div className={s.lab}>
    <p><LessonFormula tex={t.formula}/></p>
    <VectorScene title={t.title} desc={t.report} caption={t.caption} scene={t.scene}
      turn={t.turn} move={v=>change(0,v)}/>
    <div>
      <button type="button" aria-label="Decrease parameter" disabled={t.j===0} onClick={()=>change(2,t.j-1)}>−</button>
      <strong> {t.position} </strong>
      <button type="button" aria-label="Increase parameter" disabled={t.j===6} onClick={()=>change(2,t.j+1)}>+</button>
      <button type="button" aria-pressed={!!t.i} onClick={()=>change(1,1-t.i)}>{fields[1][0]}</button>
    </div>
    <TurnButtons turn={t.turn} change={v=>change(0,v)}/>
    <Modes view={t.view} choose={v=>change(3,v)}/>
    {t.view>0&&<p>{t.hint}</p>}
    {t.view===2&&<p data-line-report>{t.report}</p>}
  </div>;
}
