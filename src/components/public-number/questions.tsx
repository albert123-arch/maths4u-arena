import {useEffect,useRef,useState} from "react";
import { Text } from "./text";
import {type Card,sectionIndex} from "@/lib/public-lesson";
import {useDeck} from "./deck-context";
import { assess, inputGuide, usesExpressionCheck, type Result } from "@/lib/public-number-tools";
import {isSequencesModel} from "@/lib/public-sequences-tools";
import { Bookmark } from "./book";
import s from "./show.module.css";

export type Attempt={values?:string[];result?:Result;shown?:number;hint?:boolean};
type Props={card:Card;attempt:Attempt;patch:(partial:Attempt)=>void;check:boolean;marked:boolean;toggle:()=>void};
export function Question({card:q,attempt,patch,check,marked,toggle}:Props){
  const {groups,examples}=useDeck();
  const index=sectionIndex(groups,q.n),example=examples[index];
  const {shown=0,values=q.choices?[]:q.answer.split(",").map(()=>""),result,hint}=attempt;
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
    <div className={s.row}>
      <div className={s.kicker}>{groups[index].title} · Q{String(q.n).padStart(2,"0")}</div>
      <Bookmark label="question" on={marked} toggle={toggle}/>
    </div>
    <h1>{q.title}</h1>
    <p className={s.ask}><span data-nosnippet=""><Text value={q.prompt}/></span></p>
    {example&&<details className={s.method}>
      <summary>Worked example · {example[0]}</summary>
      <p><Text value={example[1]}/></p>
    </details>}
    {check&&<form className={s.check} onSubmit={e=>{e.preventDefault();void submit();}}>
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
    </form>}
    {shown>0&&<div className={s.solution} data-working aria-live="polite">
      <h3>Worked solution</h3>
      {q.steps.slice(0,shown).map((line,i)=><p key={i}><b>{i+1}</b><span><Text value={line}/></span></p>)}
    </div>}
  </>;
}

export function Plan({open}:{open:(n:number)=>void}){
  const {groups}=useDeck();
  return <div className={s.plan}>{groups.map((group,i)=>{
    const from=groups.slice(0,i).reduce((sum,item)=>sum+item.min,0);
    const t=from+group.min;
    return <button key={group.title} onClick={()=>open(group.picks[0])}><b>{from}–{t} min</b><span>{group.title}<small><Text value={group.aim}/> · Q{group.picks.join(", ")}</small></span></button>;
  })}</div>;
}

export function Notes({notes,write}:{notes:string;write:(v:string)=>void}){
  const {notes:method}=useDeck();
  return <div className={s.info}>
    {method?method.map(([title,line])=><section key={title}><h3>{title}</h3><p><Text value={line}/></p></section>):<>
    <h3>Number families</h3>
    <p>Natural numbers start at 1 here. Integers also include zero and negative whole numbers. Every integer is rational because it can be written over 1.</p>
    <p>An even integer is divisible by 2. An odd integer is one more than an even integer. A prime is greater than 1 and has exactly two positive divisors.</p>
    <p><Text value="Squares have the form ~n^2~ and cubes have the form ~n^3~ for an integer ~n~. Zero is both. A factor divides exactly. A multiple is made by multiplying by an integer."/></p>
    <h3>Exact values</h3>
    <p><Text value={"A rational number is ~\\frac{a}{b}~ with integers ~a,b~ and ~b\\ne0~. Its decimal stops or eventually repeats. A real number with neither property is irrational."}/></p>
    <p>A positive integer has a rational square root exactly when it is a perfect square. A number and its reciprocal multiply to 1. Zero has no reciprocal.</p>
    <h3>Order and place value</h3>
    <p>Read the number line from left to right. Equal values satisfy both ≤ and ≥. Compare quantities in the same units. Read three-digit groups from billions through millions and thousands to units. Keep three zeros for each empty middle group.</p>
    </>}
    <label>My notes for this screen<textarea rows={4} value={notes} onChange={e=>write(e.target.value)} maxLength={3000}/></label>
    <small>Notes and drawings stay in this tab until you reload.</small>
  </div>;
}

export function List({open,attempts,reset,full,n,marks}:{open:(n:number,full:boolean)=>void;attempts:Record<number,Attempt>;reset:()=>void;full:boolean;n:number;marks:number[]}){
  const {groups,fullLesson,hour}=useDeck();
  return <div className={s.info}>
    <div className={s.actions}>
      <button onClick={()=>open(0,full)}>Objectives</button>
      <button onClick={()=>open(groups.at(-1)!.start,full)}>Exit</button>
      <button onClick={reset}>Reset checks</button>
    </div>
    <small>● Included in 60 min &nbsp; ✓ Correct &nbsp; ◇ Saved</small>
    {groups.map((g,i)=><div key={g.title}>
      <h3>{g.title}</h3>
      {fullLesson.filter(q=>q.n>=g.start&&q.n<(groups[i+1]?.start??Infinity)).map(q=>
        <button className={s.listRow} key={q.n} aria-current={n===q.n} onClick={()=>open(q.n,full||!hour.includes(q.n))}>
          <span>{q.n} {hour.includes(q.n)?"●":""}</span>{q.title}
          <span>{marks.includes(q.n)?"◇ ":""}{attempts[q.n]?.result?.correct?"✓":attempts[q.n]?.result?"↻":""}</span>
        </button>)}
    </div>)}
  </div>;
}
