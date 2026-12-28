import type {ActivityProps} from "@/lib/public-activities";
import {scalarTrial,p3ScalarProductsLabs,type P3ScalarProductsModel} from "@/lib/public-p3-scalar-products-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes} from "./am-vector-plane";
import {TurnButtons,VectorScene} from "./p3-vector-scene";
import s from "./curve-plane.module.css";

export default function P3ScalarProductsLab({model,values,change}:ActivityProps<P3ScalarProductsModel>){
  const t=scalarTrial(model,values),fields=p3ScalarProductsLabs[model].fields;
  return <div className={s.lab}>
    <p><LessonFormula tex={t.formula}/></p>
    <VectorScene title={t.title} desc={t.report} caption={t.caption} scene={t.scene}
      turn={t.turn} move={v=>change(0,v)}/>
    <TurnButtons turn={t.turn} change={v=>change(0,v)}/>
    <div>{[1,2].map(n=><button key={n} type="button" aria-pressed={!!values[n]}
      onClick={()=>change(n,1-values[n])}>{fields[n][0]}</button>)}</div>
    <Modes view={t.view} choose={v=>change(3,v)}/>
    {t.view>0&&<p>{t.hint}</p>}
    {t.view===2&&<p data-scalar-report>{t.report} Read angles from the calculation. A tilted view can distort them. Values are rounded to at most four decimal places.</p>}
  </div>;
}
