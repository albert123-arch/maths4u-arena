"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {course,publicLessonsFor,powerReaders} from "@/lib/public-lesson";
import { createPortal } from "react-dom";
import type { ExplorerBlock } from "@/lib/classroom-presentation-model";
import type { SquareExample } from "@/lib/square-model";
import type { StudyLesson } from "@/lib/study-lesson-model";
import { investigations } from "@/lib/number-investigations";
import { lessonMaterials, tier } from "@/lib/number-path";
import { LessonFormats, useLessonCheck } from "./lesson-formats";
import DecimalColumns from "./number-decimal-columns";
import { LessonFormula as M } from "./lesson-formula";
import { StudyExplorer } from "./study-explorer";
import { YourTurn } from "./study-your-turn";
import { Button, Input, Select } from "./controls";
import { MathContent } from "./ui";
import type { StudySessionState } from "./study-checkpoint-progress";
import styles from "./lesson-formats.module.css";

const steps=[
  ["start","What do you already know?",0,5],
  ["predict","Make a prediction",5,10],
  ["test","Change one thing and compare",10,23],
  ["method","Work through an example",23,33],
  ["guide","Try the method",33,43],
  ["apply","Solve a new problem",43,55],
  ["exit","Explain your reasoning",55,60],
] as const;

// An explorer owns its own controls. Move the same mounted region between the
// article and the dialog instead of recreating it and losing the experiment.
function region() {
  const host=document.createElement("div");
  return {host,attach:(el:HTMLDivElement|null)=>{if(el) el.appendChild(host);}};
}

function InterestComparison() {
  return <div data-investigation="0">
    <StudyExplorer block={{kind:"percentagesLab",id:"interest-comparison",lab:"interest",title:"Compare yearly balances",
      controls:[
        {key:"p",label:"Principal ($)",min:500,max:3000,step:100,value:1000},
        {key:"r",label:"Annual rate (%)",min:1,max:12,step:1,value:6},
        {key:"n",label:"Complete years",min:1,max:8,step:1,value:4},
      ]}}/>
  </div>;
}

function Notebook() {
  const [note,write]=useState("");
  const [trials,save]=useState<string[]>([]);
  return <>
    <label>What changed? Record the setting and the result.
      <Input maxLength={120} value={note} onChange={e=>write(e.target.value)}/>
    </label>
    <div className={styles.actions}>
      <Button disabled={!note.trim() || trials.includes(note.trim())} onClick={()=>{
        save([...trials.slice(-1),note.trim()]);write("");
      }}>Record trial</Button>
      <Button variant="text" onClick={()=>{write("");save([]);}}>Clear notes</Button>
    </div>
    {!!trials.length && <table className={styles.table}>
      <caption>Last two observations</caption>
      <tbody>{trials.map((value,i)=><tr key={value}><th scope="row">{i+1}</th><td>{value}</td></tr>)}</tbody>
    </table>}
  </>;
}

export default function NumberPathLesson({id,path,study,examples,session}:{
  id:string;path:string;study:StudyLesson;examples:SquareExample[];session:StudySessionState;
}) {
  const lesson=investigations[id];
  const level=(section:Parameters<typeof tier>[0])=>lesson.tier==="Extended"?lesson.tier:tier(section);
  const {labs,checks,examples:methods,keys,errors}=useMemo(()=>lessonMaterials(study),[study]);
  const [regions]=useState(()=>steps.map(region));
  const [prediction,setPrediction]=useState("");
  const [model,pick]=useState(0);
  const [idx,choose]=useState(0);
  const [shown,reveal]=useState(0);
  const [exercise,select]=useState(1);
  const [help,show]=useState(0);
  const check=useLessonCheck<"apply">(id,"path");
  const example=examples[methods[idx].block.index];
  const lines=example.steps ?? [example.solution];
  const caution=errors.find(x=>x.section===checks.at(-1)?.section) ?? errors.at(-1);
  const prompt=(i:number)=>{
    const {block,section}=checks[i];
    return <div data-path-check={i} key={block.id}>
      <small>{level(section)} · {section.title}</small>
      <YourTurn check={block} lessonId={id} session={session} teachingCopy/>
    </div>;
  };
  const cards=[
    <>
      <MathContent html={keys[0].block.html}/>
      {prompt(0)}
    </>,
    <>
      <p>{lesson.prediction}</p>
      <label>My prediction and reason
        <Input value={prediction} maxLength={160} onChange={e=>setPrediction(e.target.value)}/>
      </label>
    </>,
    <div key="test" className={styles.stack}>
      <p>{lesson.prediction}</p>
      {prediction && <div className={styles.finding}>Your prediction · {prediction}</div>}
      {labs.length>1 && <label>Experiment
        <Select value={model} onChange={e=>pick(+e.target.value)}>{labs.map(({section},i)=>
          <option value={i} key={i}>{i+1} · {level(section)} · {section.title}</option>)}</Select>
      </label>}
      {labs.map(({block,section},i)=><div hidden={i!==model} key={i} data-investigation={i}>
        <small>{level(section)} · {section.title}</small>
        <StudyExplorer block={block as ExplorerBlock}/>
      </div>)}
      {id==="igcse-0580-operations-decimal-add-subtract" && <DecimalColumns/>}
      {(id==="igcse-0580-money-simple-interest" || id==="igcse-0580-money-compound-interest") && <InterestComparison/>}
      <Notebook/>
    </div>,
    <div key="method" className={styles.stack}>
      <label>Worked example
        <Select value={idx} onChange={e=>{choose(+e.target.value);reveal(0);}}>
          {methods.map(({section,block},i)=><option value={i} key={i}>{i+1} · {level(section)} · {examples[block.index].title}</option>)}
        </Select>
      </label>
      <MathContent html={example.question}/>
      <ol className={styles.working} aria-live="polite">
        {lines.slice(0,shown).map((line,i)=><li key={i}><MathContent html={line}/></li>)}
      </ol>
      <div className={styles.actions}>
        <Button disabled={shown===lines.length} onClick={()=>reveal(shown+1)}>Next step</Button>
        <Button disabled={shown===lines.length} onClick={()=>reveal(lines.length)}>Show all steps</Button>
        <Button variant="text" onClick={()=>reveal(0)}>Replay example</Button>
      </div>
    </div>,
    <div key="guide" className={styles.stack}>
      <label>Guided question
        <Select value={exercise} onChange={e=>select(+e.target.value)}>{checks.slice(1,-1).map(({section,block},i)=>
          <option value={i+1} key={block.id}>{i+1} · {level(section)} · {block.title ?? section.title}</option>)}</Select>
      </label>
      {checks.slice(1,-1).map(({block},i)=><div key={block.id} hidden={i+1!==exercise}>{prompt(i+1)}</div>)}
    </div>,
    <>
      <p>{lesson.prompt}</p>
      {lesson.tex && <M tex={lesson.tex}/>}
      {check("apply","Your answer","Exact value, without units")}
      <div className={styles.actions}>
        {help<3 && <Button onClick={()=>show(help+1)}>{["Give me a hint","Another hint","Show a similar example"][help]}</Button>}
        {!!help && <Button variant="text" onClick={()=>show(0)}>Hide hints</Button>}
      </div>
      <div aria-live="polite">{lesson.hints.slice(0,help).map((line,i)=><p key={i}><strong>{i===2?"Example":"Hint "+(i+1)}</strong> · {line}</p>)}</div>
    </>,
    <>
      {prompt(checks.length-1)}
      {caution && <details className={styles.finding}><summary>Check for a common mistake</summary><MathContent html={caution.block.html}/></details>}
      <p>Compare your explanation with your prediction. Which observation supports your conclusion?</p>
    </>,
  ];
  const launches=powerReaders.some(key=>id==="igcse-0580-powers-"+key)
    ?course.filter(item=>item.id==="roots"):publicLessonsFor(id);
  const launch=launches[0];
  return <>
    {launch&&<div className={styles.actions}>
      {launches.map((item,index)=><Link key={item.id} className={index?"button secondary":"button"}
        href={item.path+"#"+item.anchor+"/60"} prefetch={false}>{item.name} · Start 60 min lesson →</Link>)}
      <Link className="button secondary" href={launch.path} prefetch={false}>Public lessons</Link>
    </div>}
    <LessonFormats prefix="path" path={path} subject={"0580 · "+lesson.tier} title={lesson.objective}
      outcome={lesson.prediction} reference={lesson.objective} steps={steps} summaryHref={path+"?view=revision"}
      renderStep={i=><div ref={regions[i].attach} data-path-step={i}/>}/>
    {cards.map((card,i)=>createPortal(card,regions[i].host,steps[i][0]))}
  </>;
}
