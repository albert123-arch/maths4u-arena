import type { PilotItem } from "@/lib/tutor-coach";
import { SelfCheck, type Attempt } from "./self-check";
export type { Attempt } from "./self-check";
import { Text } from "./text";
import {type Card,sectionIndex} from "@/lib/public-lesson";
import {useDeck} from "./deck-context";
import { Bookmark } from "./book";
import s from "./show.module.css";

type Props={card:Card;tutor?:PilotItem;attempt:Attempt;patch:(partial:Attempt)=>void;check:boolean;marked:boolean;toggle:()=>void};
export function Question({card:q,attempt,patch,check,marked,toggle,tutor}:Props){
  const {groups,examples}=useDeck();
  const index=sectionIndex(groups,q.n),example=examples[index];
  const {shown=0}=attempt;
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
    {check&&<SelfCheck card={q} attempt={attempt} patch={patch} tutor={tutor}/>}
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
