"use client";

import { useState } from "react";
import Link from "next/link";
import {course} from "@/lib/public-lesson";
import type { NumberPilot, NumberPrompt } from "@/lib/number-lesson-index";
import { numberLessons, numberSupport } from "@/lib/number-lessons";
import { Button } from "./controls";
import { LessonFormats, useLessonCheck } from "./lesson-formats";
import { LessonFormula as M } from "./lesson-formula";
import { useWorkedSteps } from "./lesson-worked-steps";
import { NumberLab, startTrial } from "./number-lab";
import styles from "./lesson-formats.module.css";

export default function NumberLesson({pilot,path}:{pilot:NumberPilot;path:string}) {
  const {topic,id,prefix}=pilot;
  const lesson=numberLessons[topic];
  const [prediction,predict]=useState("");
  const [experiment,setExperiment]=useState(()=>startTrial(topic));
  const [transfer,expand]=useState(false);
  const [help,show]=useState(0);
  const working=useWorkedSteps();
  const check=useLessonCheck<NumberPrompt>(id,prefix);
  const support=(step:string,level=1)=>numberSupport(id,pilot.version,step,level)?.text;
  const ask=(key:NumberPrompt)=>check(key,...lesson.prompts[key]);

  function renderStep(index:number) {
    switch (pilot.steps[index][0]) {
      case "recall": return <>
        <p>{lesson.opening}</p>
        {ask("recall")}
        <aside className={styles.finding}><strong>Key words</strong><p>{support("recall")}</p></aside>
      </>;
      case "predict": return <>
        <p>{lesson.predict}</p>
        <div className={styles.actions} role="group" aria-label="Your prediction">
          {lesson.choices.map(choice=><Button key={choice} aria-pressed={choice===prediction} onClick={()=>predict(choice)}>{choice}</Button>)}
        </div>
        <p>Give a reason for your choice. What evidence would make you change your mind?</p>
      </>;
      case "test": return <NumberLab explanation={support("test")} topic={topic} state={experiment} set={setExperiment} prediction={prediction}/>;
      case "method": return <>
        <p>{lesson.example}</p>
        {working(topic,lesson.working)}
      </>;
      case "guide": return <>
        <p>{lesson.guide}</p>
        {ask("first")}
        {ask("second")}
        <Button aria-expanded={transfer} onClick={()=>expand(!transfer)}>{transfer?"Hide challenge":"Try without the model"}</Button>
        {transfer && <div className={styles.finding}>
          <p>{lesson.transfer[0]}</p>
          <M tex={lesson.transfer[1]}/>
          {ask("transfer")}
        </div>}
      </>;
      case "apply": return <>
        <p>{lesson.apply}</p>
        {ask("apply")}
        <div className={styles.actions}>
          {help<3 && <Button onClick={()=>show(help+1)}>{["Give me a hint","Another hint","Show a similar example"][help]}</Button>}
          {!!help && <Button variant="text" onClick={()=>show(0)}>Hide hints</Button>}
        </div>
        <div aria-live="polite">{Array.from({length:help},(_,i)=><p key={i}><strong>{i===2?"Example":"Hint "+(i+1)}</strong> · {support("apply",i+1)}</p>)}</div>
      </>;
      case "exit": return <>
        <p>{lesson.exit}</p>
        {ask("exit")}
        <aside className={styles.finding}><strong>Check your reasoning</strong><p>{support("exit")}</p></aside>
      </>;
    }
  }
  const launch=course.find(item=>item.topic===topic);
  return <>
    {launch && pilot.version==="1.2.0" && <div className={styles.actions}>
      <Link className="button" href={launch.path+"#"+launch.anchor+"/60"} prefetch={false}>{launch.name} · Start 60 min lesson →</Link>
      <Link className="button secondary" href={launch.path} prefetch={false}>Public lessons</Link>
    </div>}
    <LessonFormats {...pilot} path={path} renderStep={renderStep}/>
  </>;
}
