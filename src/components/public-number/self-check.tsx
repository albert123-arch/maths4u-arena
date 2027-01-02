"use client";

import dynamic from "next/dynamic";
import type { Card } from "@/lib/public-lesson";
import type { PilotItem } from "@/lib/tutor-coach";
import {useEffect,useRef,useState} from "react";
import { Text } from "./text";
import { assess, inputGuide, usesExpressionCheck, type Result } from "@/lib/public-number-tools";
import {isSequencesModel} from "@/lib/public-sequences-tools";
import s from "./show.module.css";

const TutorPanel = dynamic(() => import("../tutor-panel"));
export type Attempt={values?:string[];result?:Result;shown?:number;hint?:boolean};
export function SelfCheck({card:q,attempt,patch,tutor}:{
  card:Card; attempt:Attempt; patch:(partial:Attempt)=>void; tutor?:PilotItem;
}){
  const {values=q.choices?[]:q.answer.split(",").map(()=>""),result,hint}=attempt;
  const sequenceRule=q.format==="expression"&&isSequencesModel(q.model);
  const request=useRef(0);
  const [busy,checking]=useState(false);
  useEffect(()=>()=>{request.current++;},[]);
  function change(values:string[]){
    request.current++;
    checking(false);
    patch({values,result:undefined});
  }
  async function submit(){
    if(!usesExpressionCheck(q)||!values[0]?.trim()){
      patch({result:assess(q,values)});
      return;
    }
    const id=++request.current;
    checking(true);
    try{
      const {assessExpression}=await import("@/lib/public-expression-check");
      if(id===request.current)patch({result:assessExpression(q,values)});
    }catch{
      if(id===request.current)patch({result:{correct:false,message:"The expression checker could not load. Please retry."}});
    }finally{
      if(id===request.current)checking(false);
    }
  }
  return <>
    <form className={s.check} onSubmit={e=>{e.preventDefault();void submit();}}>
      <div className={s.row}><h3>Self-check</h3><details><summary>Input help</summary>{sequenceRule?"Write the rule in n. Use 3n or 3*n for multiplication, n^2 for a square and brackets for a group. Equivalent expressions are accepted.":inputGuide[q.format]}</details></div>
      {q.choices?<div className={s.options} role="group" aria-label="Answer cards">
        {q.choices.map(opt=><button type="button" key={opt} aria-pressed={values.includes(opt)}
          onClick={()=>change(values.includes(opt)?values.filter(v=>v!==opt):[...values,opt])}><Text value={opt}/></button>)}
      </div>:<div className={s.fields}>
        {values.map((v,i)=><label key={i}>{q.format==="product"?"Product of primes":q.model==="tally"&&q.n===1?"Row "+"ABC"[i]:values.length>1?"Value "+(i+1):q.format==="bearing"?"Three-figure bearing":q.format==="words"?"In words":q.format==="digits"?"In digits":q.format==="simplest"?"Fraction in lowest terms":"Your answer"}
          <input type="text" autoComplete="off" inputMode={q.format==="digits"||q.format==="bearing"?"numeric":"text"} placeholder={q.format==="bearing"?"Three digits":sequenceRule?"e.g. 3(n+1)":q.format==="collected"?"e.g. 6x^2 - 5":q.format==="reduced"?"e.g. (x+1)/(2x)":q.format==="factorised"?"e.g. 3x(2x - 5)":q.format==="expression"?"e.g. 3(x+1)":q.format==="product"?"e.g. 2^3 × 5":q.format==="simplest"?"a/b":""}
            value={v} maxLength={140} onChange={e=>change(values.map((old,k)=>k===i?e.target.value:old))}/>
        </label>)}
      </div>}
      <div className={s.actions}><button className={s.solid} type="submit" disabled={busy}>{busy?"Checking…":"Check"}</button>
        <button type="button" onClick={()=>patch({hint:!hint})}>{hint?"Hide hint":"Hint"}</button>
        <button type="button" onClick={()=>{request.current++;checking(false);patch({hint:false,result:undefined,values:undefined});}}>Try again</button></div>
      <div role="status" aria-live="polite">
        {result&&<p data-correct={result.correct} className={s.result}>{!result.correct&&<strong>Try again. </strong>}{result.message===q.hint?<Text value={q.hint}/>:result.message}</p>}
        {hint&&result?.message!==q.hint&&<p className={s.hint}><Text value={q.hint}/></p>}
      </div>
    </form>
    {tutor && <TutorPanel item={tutor}/>}
  </>;
}
