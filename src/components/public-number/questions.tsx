import { Text } from "./text";
import { type Card, fullLesson, hour, section, groups } from "@/lib/public-number-deck";
import { assess, inputGuide, type Result } from "@/lib/public-number-tools";
import { Bookmark } from "./book";
import s from "./show.module.css";

export type Attempt={values?:string[];result?:Result;shown?:number;hint?:boolean};
const workedMethods=[
  ["Read a tally", "A diagonal closes a group of five. With four complete groups and three more strokes, count ~4\\times5+3=23~. Check by regrouping into pairs. One stroke is left over."],
  ["Classify a card", "Try each definition separately. For example, ~36=6^2=2\\times18~. It is natural, an even integer, square and rational. It is not prime because 6 divides it. It lies between ~3^3~ and ~4^3~."],
  ["Use a factor pair", "With 28 counters you can make rows of 4 with no spare counters. So 4 is a factor of 28 and 28 is a multiple of 4. Each complete row contains two pairs, making the total even."],
  ["Test an exact value", "A rational number can be written as a fraction of integers with a non-zero denominator. For example, ~0.125=\\frac{125}{1000}=\\frac18~. A repeating decimal is rational too. In contrast, ~\\sqrt{10}~ is irrational because 10 is a positive integer that is not a square."],
  ["Compare in a common form", "Write ~\\frac34~ as 0.75. It lies to the right of 0.7, so it is greater. The symbols ~>~, ~\\geq~ and ~\\ne~ are all true. Read in the other direction, ~0.7<\\frac34~."],
  ["Read a large number", "Split ~7\\,005\\,000\\,012~ into groups of three from the right. The groups stand for billions, millions, thousands and units. Read it as seven billion, five million and twelve. The silent thousands still take three places."],
];
type Props={card:Card;attempt:Attempt;patch:(partial:Attempt)=>void;check:boolean;marked:boolean;toggle:()=>void};
export function Question({card:q,attempt,patch,check,marked,toggle}:Props){
  const {shown=0,values=q.choices?[]:q.answer.split(",").map(()=>""),result,hint}=attempt;
  const change=(values:string[])=>patch({values,result:undefined});
  return <>
    <div className={s.row}>
      <div className={s.kicker}>{section(q.n).title} · Q{String(q.n).padStart(2,"0")}</div>
      <Bookmark label="question" on={marked} toggle={toggle}/>
    </div>
    <h1>{q.title}</h1>
    <p className={s.ask}><Text value={q.prompt}/></p>
    {q.n<58&&<details className={s.method}>
      <summary>Worked example · {workedMethods[groups.indexOf(section(q.n))][0]}</summary>
      <p><Text value={workedMethods[groups.indexOf(section(q.n))][1]}/></p>
    </details>}
    {check&&<form className={s.check} onSubmit={e=>{e.preventDefault();patch({result:assess(q,values)});}}>
      <div className={s.row}><h3>Self-check</h3><details><summary>Input help</summary>{inputGuide[q.format]}</details></div>
      {q.choices?<div className={s.options} role="group" aria-label="Answer cards">
        {q.choices.map(opt=><button type="button" key={opt} aria-pressed={values.includes(opt)}
          onClick={()=>change(values.includes(opt)?values.filter(v=>v!==opt):[...values,opt])}><Text value={opt}/></button>)}
      </div>:<div className={s.fields}>
        {values.map((v,i)=><label key={i}>{q.n===1?"Row "+"ABC"[i]:values.length>1?"Value "+(i+1):q.format==="words"?"In words":q.format==="digits"?"In digits":q.format==="simplest"?"Fraction in lowest terms":"Your answer"}
          <input type="text" autoComplete="off" inputMode={q.format==="digits"?"numeric":"text"} placeholder={q.format==="simplest"?"a/b":""}
            value={v} maxLength={140} onChange={e=>change(values.map((old,k)=>k===i?e.target.value:old))}/>
        </label>)}
      </div>}
      <div className={s.actions}><button className={s.solid} type="submit">Check</button>
        <button type="button" onClick={()=>patch({hint:!hint})}>{hint?"Hide hint":"Hint"}</button>
        <button type="button" onClick={()=>patch({hint:false,result:undefined,values:undefined})}>Try again</button></div>
      <div role="status" aria-live="polite">
        {result&&<p data-correct={result.correct} className={s.result}>{!result.correct&&<strong>Try again. </strong>}{result.message}</p>}
        {hint&&result?.message!==q.hint&&<p className={s.hint}>{q.hint}</p>}
      </div>
    </form>}
    {shown>0&&<div className={s.solution} data-working aria-live="polite">
      <h3>Worked solution</h3>
      {q.steps.slice(0,shown).map((line,i)=><p key={i}><b>{i+1}</b><span><Text value={line}/></span></p>)}
    </div>}
  </>;
}

export function Plan({open}:{open:(n:number)=>void}){
  return <div className={s.plan}>{groups.map((group,i)=>{
    const from=groups.slice(0,i).reduce((sum,item)=>sum+item.min,0);
    const t=from+group.min;
    return <button key={group.title} onClick={()=>open(group.picks[0])}><b>{from}–{t} min</b><span>{group.title}<small>{group.aim} · Q{group.picks.join(", ")}</small></span></button>;
  })}</div>;
}

export function Notes({notes,write}:{notes:string;write:(v:string)=>void}){
  return <div className={s.info}>
    <h3>Number families</h3>
    <p>Natural numbers start at 1 here. Integers also include zero and negative whole numbers. Every integer is rational because it can be written over 1.</p>
    <p>An even integer is divisible by 2. An odd integer is one more than an even integer. A prime is greater than 1 and has exactly two positive divisors.</p>
    <p><Text value="Squares have the form ~n^2~ and cubes have the form ~n^3~ for an integer ~n~. Zero is both. A factor divides exactly. A multiple is made by multiplying by an integer."/></p>
    <h3>Exact values</h3>
    <p><Text value={"A rational number is ~\\frac{a}{b}~ with integers ~a,b~ and ~b\\ne0~. Its decimal stops or eventually repeats. A real number with neither property is irrational."}/></p>
    <p>A positive integer has a rational square root exactly when it is a perfect square. A number and its reciprocal multiply to 1. Zero has no reciprocal.</p>
    <h3>Order and place value</h3>
    <p>Read the number line from left to right. Equal values satisfy both ≤ and ≥. Compare quantities in the same units. Read three-digit groups from billions through millions and thousands to units. Keep three zeros for each empty middle group.</p>
    <label>My notes for this screen<textarea rows={4} value={notes} onChange={e=>write(e.target.value)} maxLength={3000}/></label>
    <small>Notes and drawings stay in this tab until you reload.</small>
  </div>;
}

export function List({open,attempts,reset,full,n,marks}:{open:(n:number,full:boolean)=>void;attempts:Record<number,Attempt>;reset:()=>void;full:boolean;n:number;marks:number[]}){
  return <div className={s.info}>
    <div className={s.actions}>
      <button onClick={()=>open(0,full)}>Objectives</button>
      <button onClick={()=>open(58,full)}>Exit</button>
      <button onClick={reset}>Reset checks</button>
    </div>
    <small>● Included in 60 min &nbsp; ✓ Correct &nbsp; ◇ Saved</small>
    {groups.map((g,i)=><div key={g.title}>
      <h3>{g.title}</h3>
      {fullLesson.filter(q=>q.n>=g.start&&q.n<(groups[i+1]?.start??61)).map(q=>
        <button className={s.listRow} key={q.n} aria-current={n===q.n} onClick={()=>open(q.n,full||!hour.includes(q.n))}>
          <span>{q.n} {hour.includes(q.n)?"●":""}</span>{q.title}
          <span>{marks.includes(q.n)?"◇ ":""}{attempts[q.n]?.result?.correct?"✓":attempts[q.n]?.result?"↻":""}</span>
        </button>)}
    </div>)}
  </div>;
}
