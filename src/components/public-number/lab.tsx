import { useRef, useState, type PointerEvent } from "react";
import { LessonFormula as MathText } from "../lesson-formula";
import type {Card,NumberModel as Model} from "@/lib/public-lesson";
import {factorLabs,isFactorModel,factorResult} from "@/lib/public-factor-tools";
import {isPrimeModel,primeLabs,primeResult} from "@/lib/public-prime-tools";
import {isPowerModel,powerLabs,powerResult} from "@/lib/public-power-tools";
import {activities,isActivity} from "@/lib/public-activities";
import {ActivityLab} from "./activity-lab";
import {PowerLab} from "./power-lab";
import {PrimeLab} from "./prime-lab";
import {FactorLab} from "./factor-lab";
import { decimal, groupsOf, labels, limits, places, spoken } from "@/lib/public-number-tools";
import s from "./show.module.css";

const labNames:Record<Model,string>={
  tally:"Tally workshop",labels:"Number cards",pairs:"Pair the counters",fraction:"Fraction strips",
  line:"Compare two points",digits:"Place value columns",root:"Square root explorer"
};
const count=(n:number)=>Array.from({length:n},(_,i)=>i);
export const experiments:Record<Model,[string,string,string]>={
  tally:["How many bundles of five can you see?","Change a row by one mark. Watch what happens at the fifth mark.","Why does crossing four strokes represent five objects?"],
  labels:["Which labels fit this integer at the same time?","Slide through zero. Try 1, 2, 8 and 64. Predict before checking.","Why can an integer belong to more than one family?"],
  pairs:["Will any counter be left over?","Change each group by one. Predict the total before joining the groups.","What happens to two unpaired counters when the groups are joined?"],
  fraction:["Will the decimal stop or repeat?","Change the denominator. Compare equal fractions, then check their decimal expansions.","Which prime factors remain in the denominator after cancelling?"],
  root:["Which two square sizes frame this value?","Move one tile at a time from a complete square to the next.","When does the square root land exactly on an integer?"],
  line:["Which point is further right?","Drag either point, try equal values, then swap their positions.","How many signs describe the comparison from A to B?"],
  digits:["Which group is silent when you read this number?","Select a digit, then add or subtract one place unit. Use Edit to try a new reading.","Why must a silent middle group still be written in digits?"]
};

function Axis({min,max,y}:{min:number;max:number;y:number}){
  const spacing=max-min>50?15:Math.ceil((max-min)/10);
  const first=Math.ceil(min/spacing)*spacing;
  return <g stroke="currentColor">
    <path d={'M36 '+y+'h448l-8 -5m8 5l-8 5'} fill="none" strokeWidth="2"/>
    {count(Math.floor((max-first)/spacing)+1).map(i=>{
      const value=first+i*spacing,x=40+valueOffset(value,min,max);
      return <g key={i}><path d={'M'+x+' '+(y-5)+'v10'}/><text x={x} y={y+27} stroke="none" fill="currentColor" fontSize="15" textAnchor="middle">{value}</text></g>;
    })}
  </g>;
}
const valueOffset=(v:number,lo:number,hi:number)=>434*(v-lo)/(hi-lo);
function position(e:PointerEvent<SVGSVGElement>){
  const svg=e.currentTarget,pt=svg.createSVGPoint();
  pt.x=e.clientX;pt.y=e.clientY;
  const matrix=svg.getScreenCTM();
  return matrix?pt.matrixTransform(matrix.inverse()):{x:0,y:0};
}
type LabProps={card:Card;values:number[];update:(values:number[])=>void;guide:()=>void};
export function Lab({card,values,update,guide}:LabProps){
  const {model,seed}=card;
  const factorMode=isFactorModel(model),primeMode=isPrimeModel(model),powerMode=isPowerModel(model);
  const activity=isActivity(model);
  const info=activity?activities[model]:powerMode?powerLabs[model]:primeMode?primeLabs[model]:factorMode?factorLabs[model]:
    {title:labNames[model],guide:experiments[model]};
  const [show,setShow]=useState(false),[editing,edit]=useState(false),[unit,select]=useState(0);
  const [draft,write]=useState<string[]>([]),[joined,join]=useState(false);
  const drag=useRef<number|null>(null);
  const fields=limits(model,model==="cycles"||powerMode?(editing?draft.map(Number):values):seed);
  const [a,b]=values;
  function change(i:number,n:number){
    const copy=values.slice();
    const [,low,high,step]=fields[i];
    copy[i]=Number(Math.max(low,Math.min(high,Math.round(n/step)*step)).toFixed(2));
    if(i===0&&(model==="stack"||model==="odds"))copy[1]=Math.min(copy[1],limits(model,copy)[1][2]);
    update(copy); setShow(false);
  }
  const [,low,high]=fields[0];
  const factor=model==="labels"?labels(a):null;
  const div=model==="fraction"?decimal(a,b):null;
  const side=model==="root"?Math.floor(Math.sqrt(a)):0;
  const exact=side*side===a;
  const place=10**unit;
  const move=(e:PointerEvent<SVGSVGElement>)=>{
    const {x,y}=position(e);
    if(drag.current===null){
      if(model==="line")drag.current=Math.abs(x-40-valueOffset(a,low,high))===Math.abs(x-40-valueOffset(b,low,high))?(y<100?0:1):
        Math.abs(x-40-valueOffset(a,low,high))<Math.abs(x-40-valueOffset(b,low,high))?0:1;
      else if(model==="tally")drag.current=Math.min(2,Math.max(0,Math.floor(y/62)));
      else if(model==="pairs")drag.current=y<100?0:1;
      else drag.current=0;
    }
    const i=drag.current;
    if(model==="tally")change(i,(x-55)/12.5);
    if(model==="pairs")change(i,(x-30)/15);
    if(model==="line"||model==="labels")change(i,low+(x-40)*(high-low)/434);
    if(model==="fraction")change(0,(x-32)/450*Math.ceil(30/b)*b);
    if(model==="root"){
      if(y>172)change(0,((x-40)/43.4)**2);
      else if(x>=68&&x<218&&y>=12&&y<162){
        const i=Math.floor((x-68)/15),j=Math.floor((y-12)/15),r=Math.max(i,j);
        change(0,r*r+(i>j?j:r+i)+1);
      }
    }
  };
  const answer=()=>{
    if(activity)return activities[model].result(values);
    if(powerMode)return powerResult(model,values);
    if(primeMode)return primeResult(model,values);
    if(factorMode)return factorResult(model,values,seed);
    if(factor)return <>{factor.names.join(" · ")}<br/>{a>0?"Positive factors of "+a+" · "+factor.factors.join(", "):a===0?"Every positive integer divides zero.":"Parity also applies to negative integers."}</>;
    if(div)return <><MathText tex={"\\frac{"+a+"}{"+b+"}="+div.whole+(div.digits||div.repeat?".":"")+div.digits+(div.repeat?"\\overline{"+div.repeat+"}":"")}/> · {div.repeat?"Recurring":"Terminating"}</>;
    if(model==="digits")return spoken(a);
    if(model==="pairs")return <>{a} + {b} = {a+b} · {Math.floor((a+b)/2)} complete pairs · {(a+b)%2} left over</>;
    if(model==="tally")return values.map((v,i)=><div key={i}>{"ABC"[i]} · {Math.floor(v/5)} × 5 + {v%5} = {v}</div>);
    if(model==="root")return <><MathText tex={exact?"\\sqrt{"+a+"}="+side:side+"<\\sqrt{"+a+"}<"+(side+1)}/> · {exact?"Rational":"Irrational"}</>;
    return <>{a} {a===b?"=":a>b?">":"<"} {b} · All valid signs {a===b?"=, ≤, ≥":a>b?">, ≥, ≠":"<, ≤, ≠"}</>;
  };
  const x=(v:number)=>40+valueOffset(v,low,high);
  const valid=fields.every(([,min,max,step],i)=>{
    const v=Number(draft[i]);
    return !!draft[i]?.trim()&&v>=min&&v<=max&&Math.abs(v/step-Math.round(v/step))<1e-7;
  });
  return <div className={s.lab} data-lab={model}>
    <div className={s.row}><h3>{info.title}</h3><button onClick={guide}>Lab guide</button></div>
    <p>{model==="digits"&&seed[0]===0?"Use Edit to build the reading. Which group stays empty?":info.guide[0]}</p>
    {activity?<ActivityLab model={model} values={values} change={change}/>:powerMode?<PowerLab model={model} values={values} change={change}/>:primeMode?<PrimeLab model={model} values={values} change={change}/>:factorMode?<FactorLab model={model} values={values} seed={seed} change={change}/>:model==="digits"?<div className={s.columns}>
      <div>{groupsOf(a).map((group,i)=><div key={i}><small>{places[i]}</small><div>{group.split("").map((digit,j)=>{
        const power=11-3*i-j;
        return <button key={j} disabled={power>9} aria-pressed={unit===power} aria-label={digit+" in place 10 to the power "+power} onClick={()=>select(power)}>{power>9?"":digit}</button>;
      })}</div></div>)}</div>
      <div className={s.row}><button disabled={a<place} onClick={()=>change(0,a-place)}>− {place.toLocaleString("en-GB")}</button>
      <strong>{Math.floor(a/place)%10} × <MathText tex={"10^{"+unit+"}"}/></strong>
      <button disabled={a+place>high} onClick={()=>change(0,a+place)}>+ {place.toLocaleString("en-GB")}</button></div>
    </div>:<svg role="img" aria-label={labNames[model]+" · "+values.join(", ")} viewBox={model==="root"?"0 0 520 239":"0 0 520 196"} className={s.model}
      onPointerDown={e=>{if(!e.isPrimary)return;e.currentTarget.setPointerCapture(e.pointerId);move(e);}}
      onPointerMove={e=>{if(e.isPrimary&&drag.current!==null&&e.currentTarget.hasPointerCapture(e.pointerId))move(e);}}
      onLostPointerCapture={()=>drag.current=null} onPointerUp={()=>drag.current=null} onPointerCancel={()=>drag.current=null}>
      {model==="tally"&&values.map((n,i)=><g key={i} transform={"translate(0 "+(i*62+10)+")"}>
        <text x="18" y="32" fontSize="22" fontWeight="bold" fill="currentColor">{"ABC"[i]}</text>
        {count(n).map(k=><path key={k} transform={"translate("+(59+Math.floor(k/5)*63)+" 0)"} d={k%5===4?"M-5 42L41 5":"M"+(k%5*12)+" 6v36"}
          stroke={k%5===4?"var(--copper)":"var(--jade)"} strokeWidth="4" strokeLinecap="round"/>)}
      </g>)}
      {model==="pairs"&&(joined?[a+b]:values).map((n,i)=><g key={i}>
        {count(n).map(k=>{
          const cx=37+(k%30)*15,cy=joined?58+Math.floor(k/30)*78:52+i*88;
          return <g key={k}>{k%2===0&&k+1<n&&<rect x={cx-7} y={cy-14} width="29" height="28" rx="9" stroke="var(--muted)" fill="var(--tint)"/>}
            <circle cx={cx} cy={cy} r="5.7" fill={(joined?k<a:i===0)?"var(--jade)":"var(--copper)"}/></g>;
        })}
      </g>)}
      {(model==="line"||model==="labels")&&<>
        <Axis y={91} min={low} max={high}/>
        {values.map((v,i)=><g key={i} fill={i?"var(--copper)":"var(--jade)"}>
          <path d={"M"+x(v)+" 91v"+(i?54:-42)} stroke="currentColor" strokeDasharray="4 3"/>
          <circle cx={x(v)} cy={i?145:49} r="9"/>
          <text x={Math.min(463,Math.max(57,x(v)))} y={i?178:27} fontSize="20" fontWeight="bold" textAnchor="middle">{values.length>1?"AB"[i]+"  ":""}{v}</text>
        </g>)}
        {factor&&<g fontSize="19" fill="currentColor" textAnchor="middle">
          <text x="260" y="153">Even or odd?  ·  Square or cube?</text>
          <text x="260" y="178">How many positive factors?</text>
        </g>}
      </>}
      {model==="fraction"&&(()=>{
        const total=Math.ceil(30/b)*b,w=450/total;
        return <g>
          <text x="257" y="37" textAnchor="middle" fill="currentColor" fontSize="22">{a} parts · {b} per whole</text>
          {count(total).map(j=><rect key={j} x={32+j*w} y={67} width={w-1} height={52} fill={j<a?"var(--jade)":"var(--edge)"}/>)}
          {count(total/b+1).map(k=><g key={k}><path d={"M"+(32+k*b*w)+" 58v69"} stroke="currentColor" strokeWidth="1.5"/>
            {(k%Math.ceil(total/b/10)===0||k===total/b)&&<text x={32+k*b*w} y={153} textAnchor="middle" fontSize="15" fill="currentColor">{k}</text>}</g>)}
        </g>;
      })()}
      {model==="root"&&<>
        {count(100).map(k=>{
          const col=k%10,row=Math.floor(k/10),used=col<side&&row<side;
          const border=col===side&&row<side?row:row===side&&col<=side?side+col:100;
          return <rect key={k} x={68+col*15} y={12+row*15} width="13" height="13" rx="2"
            fill={used?"var(--jade)":border<a-side*side?"var(--copper)":"var(--edge)"}/>;
        })}
        <text x="268" y="69" fill="currentColor" fontSize="27" fontWeight="bold">{a} tiles</text>
        <text x="268" y="102" fill="currentColor" fontSize="21">{side} × {side} square</text>
        <text x="268" y="134" fill="var(--copper)" fontSize="21">{a-side*side} left over</text>
        <Axis min={0} max={10} y={199}/><circle cx={40+Math.sqrt(a)*43.4} cy="199" r="7" fill="var(--jade)"/>
      </>}
    </svg>}
    {model==="pairs"&&<button aria-pressed={joined} onClick={()=>join(!joined)}>{joined?"Separate groups":"Join groups"}</button>}
    {editing?<form className={s.edit} onSubmit={e=>{e.preventDefault();if(valid){update(draft.map(Number));setShow(false);edit(false);}}}>
      {fields.map(([name,min,max,step],i)=><label key={name}>{name}<input type="number" min={min} max={max} step={step} required value={draft[i]??""} onChange={e=>write(draft.map((v,k)=>k===i?e.target.value:v))}/></label>)}
      <button className={s.solid} disabled={!valid}>Apply</button><button type="button" onClick={()=>edit(false)}>Cancel</button>
    </form>:model!=="digits"&&model!=="sieve"&&fields.map(([name,min,max,step],i)=><label className={s.slider} key={name}>
      <span>{name}</span><input type="range" aria-label={name} min={min} max={max} step={step} value={values[i]} onChange={e=>change(i,+e.target.value)}/><output>{model==="tally"&&card.n===1&&!show?"?":values[i]}</output>
    </label>)}
    <div className={s.actions}>
      {!editing&&<button onClick={()=>{write(values.map(String));edit(true);}}>Edit</button>}
      <button className={s.solid} aria-expanded={show} onClick={()=>setShow(!show)}>{show?"Hide result":"Check model"}</button>
      <button onClick={()=>{update(seed);setShow(false);join(false);select(0);edit(false);}}>Reset</button>
    </div>
    {show&&<div className={s.result} role="status">{answer()}</div>}
  </div>;
}
