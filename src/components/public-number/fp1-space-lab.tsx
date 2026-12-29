import type {Activity,ActivityProps} from "@/lib/public-activities";
import type {Scene} from "@/lib/public-p3-space";
import {LessonFormula} from "../lesson-formula";
import {Modes} from "./am-vector-plane";
import {TurnButtons,VectorScene} from "./p3-vector-scene";
import s from "./curve-plane.module.css";

type Trial={
  title:string;formula:string;report:string;caption:string;scene:Scene;guide:string;hint:string;
};

// Keep the camera separate from the mathematical controls. A rotation never changes the answer.
export function FurtherSpaceLab({trial:t,activity,values,change}:{
  trial:Trial;activity:Activity;values:number[];change:ActivityProps["change"];
}){
  const [turn,step,flag,view]=values;
  const [[name,lo,hi,by],[toggle,min,max,increment]]=activity.fields.slice(1);
  return <div className={s.lab}>
    <p><LessonFormula tex={t.formula}/></p>
    <VectorScene title={t.title} desc={t.guide+" "+t.report} caption={t.caption} scene={t.scene}
      turn={turn} move={v=>change(0,v)}/>
    <p>{t.guide}</p>
    <TurnButtons turn={turn} change={v=>change(0,v)}/>
    <div>
      <button type="button" disabled={step<=lo} onClick={()=>change(1,step-by)}>Decrease {name}</button>
      <button type="button" disabled={step>=hi} onClick={()=>change(1,step+by)}>Increase {name}</button>
      {min===0&&max===1?
        <button type="button" aria-pressed={!!flag} onClick={()=>change(2,1-flag)}>{toggle}</button>:
        <>
          <button type="button" disabled={flag<=min} onClick={()=>change(2,flag-increment)}>Decrease {toggle}</button>
          <button type="button" disabled={flag>=max} onClick={()=>change(2,flag+increment)}>Increase {toggle}</button>
        </>}
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{t.hint}</p>}
    {view===2&&<p data-space-report>{t.report}</p>}
  </div>;
}
