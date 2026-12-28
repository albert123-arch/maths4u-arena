import type {ActivityProps} from "@/lib/public-activities";
import {relationshipTrial,p3LineRelationshipsLabs,type P3LineRelationshipsModel} from "@/lib/public-p3-line-relationships-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes} from "./am-vector-plane";
import {TurnButtons,VectorScene} from "./p3-vector-scene";
import s from "./curve-plane.module.css";

export default function P3LineRelationshipsLab({model,values,change}:ActivityProps<P3LineRelationshipsModel>){
  const t=relationshipTrial(model,values),fields=p3LineRelationshipsLabs[model].fields;
  return <div className={s.lab}>
    <p><LessonFormula tex={t.first}/></p>
    <p><LessonFormula tex={t.second}/></p>
    <VectorScene title={t.title} desc={t.report} caption={t.view===2?t.kind:"Turn and compare the two lines"} scene={t.scene}
      turn={t.turn} move={v=>change(0,v)}/>
    <TurnButtons turn={t.turn} change={v=>change(0,v)}/>
    <div>{[1,2].map(n=><button key={n} type="button" aria-pressed={!!values[n]}
      onClick={()=>change(n,1-values[n])}>{fields[n][0]}</button>)}</div>
    <Modes view={t.view} choose={v=>change(3,v)}/>
    {t.view>0&&<p>{t.hint}</p>}
    {t.view===2&&<p data-pair-report>{t.report} The arrows indicate directions. Use the equations for exact step lengths.</p>}
  </div>;
}
