"use client";

import { useState } from "react";
import { measurementBase, measurementTier, measurementTitles, measureSteps, type MeasureField, type MeasurementTopic } from "@/lib/measurement-index";
import { measurementLessons } from "@/lib/measurement-lessons";
import { initialCase, setups } from "@/lib/measurement-labs";
import { Button } from "./controls";
import { LessonFormats, useLessonCheck } from "./lesson-formats";
import { LessonFormula as M } from "./lesson-formula";
import { useWorkedSteps } from "./lesson-worked-steps";
import { MeasureDrawing } from "./measurement-drawing";
import { useTransfer } from "./measurement-transfer";
import { useMeasurementLab } from "./measurement-lab";
import styles from "./lesson-formats.module.css";
import panel from "./measurement.module.css";

export default function MeasurementLesson({topic,path}:{topic:MeasurementTopic;path:string}) {
  const lesson=measurementLessons[topic];
  const [prediction,predict]=useState<number>();
  const [help,setHelp]=useState<Record<string,boolean>>({});
  const check=useLessonCheck<MeasureField>(measurementBase+topic,"measure");
  const working=useWorkedSteps();
  const lab=useMeasurementLab(topic,reveal("Explain the pattern",(prediction===undefined?"":prediction===setups[topic].answer?
    "Your prediction matches the measurements. ":"Compare your prediction with the two records. ")+lesson.explain));
  const transfer=useTransfer(topic);
  const response=(key:MeasureField)=>check(key,lesson[key],"Exact value without units");

  function reveal(label:string,body:string) {
    return <div className={panel.hint}>
      <Button variant="text" aria-expanded={!!help[label]} onClick={()=>setHelp({...help,[label]:!help[label]})}>
        {help[label]?"Hide · ":""}{label}
      </Button>
      {help[label]&&<p className={styles.finding}>{body}</p>}
    </div>;
  }
  function renderStep(i:number) {
    switch(measureSteps[i][0]){
      case "recall":return <>
        <p>Give exact values. Use fractions where needed. For a circle, type <strong>pi</strong> or <strong>π</strong>. The question gives the unit.</p>
        {response("recall")}
        {reveal("Quick reminder",lesson.reminder)}
      </>;
      case "predict":return <div className={styles.columns}>
        <figure className={styles.figure}>
          <MeasureDrawing topic={topic} index={initialCase(topic)}/>
          <figcaption>{setups[topic].label} · {setups[topic].options[initialCase(topic)]}</figcaption>
        </figure>
        <div>
          <p>{lesson.prediction}</p>
          <div className={styles.actions}>{lesson.choices.map((choice,j)=>
            <Button key={choice} aria-pressed={prediction===j} onClick={()=>predict(j)}>{choice}</Button>)}</div>
          <p>Sketch what you expect to see. Test the idea in the next step.</p>
        </div>
      </div>;
      case "test":return <>
        <p>{lesson.test}</p>
        {lab}
      </>;
      case "method":return <>
        <p>{lesson.example}</p>
        {working(topic,lesson.working)}
        <div className={styles.finding+" "+panel.math}><M tex={lesson.rule}/></div>
      </>;
      case "try":return <>
        <p>{lesson.guided}</p>
        {reveal("Hint",lesson.hint)}
        {response("first")}
        {response("second")}
      </>;
      case "apply":return <>
        <p>Draw and label the situation. Show each calculation and include units in your written answer.</p>
        {response("apply")}
        {transfer}
      </>;
      case "exit":return <>
        {response("exit")}
        {reveal("Common mistake",lesson.mistake)}
        <p>Explain your method to a partner. Which measurement or unit would you check first?</p>
      </>;
    }
  }
  return <LessonFormats path={path} prefix="measure" subject={"0580 · "+measurementTier(topic)}
    title={lesson.title} outcome={lesson.outcome} reference={measurementTitles[topic]} steps={measureSteps} renderStep={renderStep}/>;
}
