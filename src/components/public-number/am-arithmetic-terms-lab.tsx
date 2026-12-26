import type {ActivityProps} from "@/lib/public-activities";
import {arithmeticExperiment,indexCases,termPairs,stepPlans,type AmArithmeticTermsModel} from "@/lib/public-am-arithmetic-terms-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Data=ReturnType<typeof arithmeticExperiment>;
const green="var(--jade)",copper="var(--copper)";

function Jumps({d}:{d:Data}){
  return <g>
    <text x="220" y="29" textAnchor="middle">Start at {d.a} · add {d.d} each time</text>
    {d.terms.map((v,i)=>{
      const x=i<5?40+90*i:400-90*(i-5),y=i<5?96:220,last=i===d.n-1;
      return <g key={i} data-tile={i+1}>
        {i>0&&<path data-jump={i} className={s.span} d={i===5?"M400 120V192m-6 -7l6 7 6 -7":i<5?
          "M"+(x-60)+" "+y+"h27m-7 -6l7 6 -7 6":"M"+(x+60)+" "+y+"h-27m7 -6l-7 6 7 6"}/>}
        <rect x={x-29} y={y-23} width="58" height="46" rx="6" fill={last?copper:green} fillOpacity="0.12"
          stroke={last?copper:green} strokeWidth={last?3:1.5}/>
        <text x={x} y={y+6} textAnchor="middle">{i===0||d.mode?v:"?"}</text>
        <text x={x} y={i<5?y-34:y+51} textAnchor="middle">{i+1}</text>
      </g>;
    })}
    <text x="220" y={d.n<=5?168:318} textAnchor="middle">{d.n} {d.n===1?"position":"positions"} · {d.mode?d.n-1:"?"} {d.n===2?"gap":"gaps"}</text>
  </g>;
}

function Positions({d}:{d:Data}){
  // Round outwards so the axis labels cannot reveal the term being predicted.
  const low=5*(Math.ceil(Math.min(...d.terms,d.find?d.target:0,0)/5)-1);
  const high=5*(Math.floor(Math.max(...d.terms,d.find?d.target:0,0)/5)+1);
  const x=(i:number)=>d.size===1?220:70+337*(i-1)/(d.size-1);
  const y=(v:number)=>244-(v-low)*146/(high-low);
  const clues=d.pair?[d.i,d.j]:[1,d.size];
  const label=d.pair?"Position "+d.i+" gives "+d.left+" · position "+d.j+" gives "+d.right:
    d.plan?d.plan.label+" · positions 1 to "+d.plan.limit:"First term "+d.a+" · difference "+d.d;
  return <g>
    <text x="220" y="26" textAnchor="middle">{label}</text>
    <text x="220" y="59" textAnchor="middle">{d.find?"Target value · "+d.target:d.plan?"Start at "+d.a+" · change by "+d.d+" "+d.plan.unit:"Find the value at position "+d.n}</text>
    <path d="M58 83V262H421" className={s.axis}/>
    <path className={s.guide} opacity="0.4" d={"M58 "+y(0)+"H421"}/>
    {[...new Set([low,high])].map(v=><text key={v} x="51" y={y(v)+5} textAnchor="end" style={{fontSize:14}}>{v}</text>)}
    {d.find&&<path data-goal={d.target} className={s.guide} style={{stroke:copper}} d={"M58 "+y(d.target)+"H421"}/>}
    {d.terms.map((v,index)=>{
      const i=index+1,known=clues.includes(i),show=d.mode||d.find||d.pair&&known||!d.pair&&(i===1||i!==d.n);
      const hot=d.find?v===d.target:d.n===i;
      return <g key={i} data-position={i}>
        {show?<circle data-point={v} cx={x(i)} cy={y(v)} r={hot||known?6:4} fill={hot?copper:green}
          stroke={hot?copper:green} strokeWidth="1.5"/>:null}
        {!show&&hot&&<text x={x(i)} y={Math.abs(y(0)-180)<18?131:183} textAnchor="middle">?</text>}
        {(!d.find&&hot||known)&&<text x={x(i)} y="285" textAnchor="middle">{i}</text>}
      </g>;
    })}
    <text x="220" y="319" textAnchor="middle">Position in the progression</text>
    <text x="220" y="357" textAnchor="middle">{d.find?d.mode===2?d.all?"All positions":d.member?"Position "+d.n:"No matching position":"Which position matches?":
      d.pair?"Difference · "+(d.mode?d.d:"?"):"Term · "+(d.mode===2&&d.valid?d.value:d.valid?"?":"outside range")}</text>
  </g>;
}

export default function AmArithmeticTermsLab({model,values,change}:ActivityProps<AmArithmeticTermsModel>){
  const d=arithmeticExperiment(model,values);
  const col=d.count||d.rule?2:1,high=d.count?10:d.pair?20:16;
  const cases=d.find?indexCases.length:d.pair?termPairs.length:stepPlans.length;
  return <div className={s.lab}>
    <svg viewBox={"0 0 440 "+(d.count?d.n<=5?192:342:383)} role="img" aria-label={d.mode===2?d.report:
      d.count?d.n+" positions in order":d.find?"Target "+d.target+" against separate terms":"Arithmetic progression at integer positions"}>
      {d.count?<Jumps d={d}/>:<Positions d={d}/>}
    </svg>
    <div>
      {d.find?<>
        <button type="button" disabled={d.v<=-5} onClick={()=>change(1,d.v-1)}>Lower target</button>
        <button type="button" disabled={d.v>=5} onClick={()=>change(1,d.v+1)}>Raise target</button>
      </>:<>
        <button type="button" disabled={d.n===1} onClick={()=>change(col,d.n-1)}>Previous position</button>
        <button type="button" disabled={d.n===high} onClick={()=>change(col,d.n+1)}>Next position</button>
      </>}
      {d.count||d.rule?<button type="button" disabled={!d.d} onClick={()=>change(1,-d.d)}>Reverse difference</button>:
        <button type="button" onClick={()=>change(0,d.u%cases+1)}>{d.find?"Next case":d.pair?"Next pair":"Next situation"}</button>}
    </div>
    <div>{["Explore","Explain","Check term"].map((l,i)=>
      <button type="button" key={l} aria-pressed={d.mode===i} onClick={()=>change(values.length-1,i)}>{l}</button>)}</div>
    {!!d.mode&&d.reason.map((tex,i)=><p key={i}><LessonFormula tex={tex}/></p>)}
    {d.mode===2&&<p data-term-result={d.find?d.all?"all":d.member?d.n:"none":d.valid?d.value:"outside"}>{d.report}</p>}
  </div>;
}
