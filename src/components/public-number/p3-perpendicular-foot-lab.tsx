import type {ActivityProps} from "@/lib/public-activities";
import {footTrial,p3FootLabs,type P3FootModel} from "@/lib/public-p3-perpendicular-foot-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes} from "./am-vector-plane";
import {TurnButtons,VectorScene} from "./p3-vector-scene";
import s from "./curve-plane.module.css";

export default function P3FootLab({model,values,change}:ActivityProps<P3FootModel>){
  const t=footTrial(model,values),fields=p3FootLabs[model].fields;
  return <div className={s.lab}>
    <p><LessonFormula tex={t.formula}/></p>
    <p>{t.data}</p>
    <VectorScene title={t.title} desc={t.report} caption={t.caption} scene={t.scene}
      turn={t.turn} move={v=>change(0,v)}/>
    <TurnButtons turn={t.turn} change={v=>change(0,v)}/>
    {fields[1][2]>1&&<div>
      <button type="button" disabled={t.i===0} onClick={()=>change(1,t.i-1)}>Move {model==="p3FootLimits"?"P":"Q"} back</button>
      <button type="button" disabled={t.i===fields[1][2]} onClick={()=>change(1,t.i+1)}>Move {model==="p3FootLimits"?"P":"Q"} forward</button>
    </div>}
    <div>{(fields[1][2]>1?[2]:[1,2]).map(n=><button key={n} type="button" aria-pressed={!!values[n]}
      onClick={()=>change(n,1-values[n])}>{fields[n][0]}</button>)}</div>
    <Modes view={t.view} choose={v=>change(3,v)}/>
    {t.view>0&&<p>{t.hint}</p>}
    {t.view===2&&<p data-foot-report>{t.report} Displayed values are rounded to at most four decimal places.</p>}
  </div>;
}
