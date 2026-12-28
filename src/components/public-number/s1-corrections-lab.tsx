import type {ActivityProps} from "@/lib/public-activities";
import {correctionsTrial,s1CorrectionsLabs,type S1CorrectionsModel} from "@/lib/public-s1-corrections-tools";
import {codeLabel as f} from "@/lib/public-s1-coding-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof correctionsTrial>;
function Repair({t}:{t:Trial}){
  return <>
    {[t.before,t.after].map((data,i)=><g key={i} transform={"translate(0 "+(65+i*104)+")"}>
      <text x="220">{i?"Corrected":"Recorded"} · {data.join(", ")}</text>
      {data.map((x,j)=><rect key={j} data-entry x={70+82*j} y={74-4*x} width="54" height={4*x} fill={j===t.c-1?copper:jade}/>)}
      <path className={s.axis} d="M50 74H390"/>
    </g>)}
    <text x="220" y="278">Sum · {t.initial.sum} to {t.result.sum}</text>
    <text x="220" y="309">Square-sum · {t.initial.squares} to {t.result.squares}</text>
  </>;
}
function Sample({t}:{t:Trial}){
  const X=(x:number)=>44+22*x;
  return <>
    {[t.before,t.after].map((data,i)=>{
      const g=i?t.result:t.initial;
      return <g key={i} transform={"translate(0 "+(58+i*129)+")"}>
        <text x="220">{i?"After":"Before"} · {data.length} values · mean {f(g.mean)}</text>
        <path className={s.axis} d="M44 69H396"/>
        {data.map((x,j)=><circle data-dot key={j} cx={X(x)} cy={58-17*data.slice(0,j).filter(z=>z===x).length} r="7" fill={j===4?copper:jade}/>)}
        <path className={s.span} d={"M"+X(g.mean)+" 70v14"}/>
        <text x="220" y="104">SD ≈ {f(g.sd)}</text>
      </g>;
    })}
    {[0,4,8,12,16].map(x=><text key={x} x={X(x)} y="319">{x}</text>)}
  </>;
}
function Complete({t}:{t:Trial}){
  return <>
    <text x="220" y="62">Known readings · {t.fixed.join(", ")}</text>
    <text x="220" y="105">Five readings with mean {t.c/5}</text>
    <rect x="45" y="123" width={7*t.c} height="29" fill={jade} opacity=".4"/>
    <path className={s.guide} d={"M"+(45+7*t.c)+" 113v102"}/>
    <rect x="45" y="174" width={7*t.initial.sum} height="29" fill={jade}/>
    <rect data-extra x={45+7*Math.min(t.initial.sum,t.result.sum)} y="174" width={7*Math.abs(t.step)} height="29" fill={copper}/>
    <text x="220" y="245">Known {t.initial.sum} {t.step<0?"−":"+"} {Math.abs(t.step)} = {t.result.sum}</text>
    <text x="220" y="281">Target total {t.c}</text>
    <text x="220" y="312">{t.delta===0?"Exact match":t.delta<0?"Short by "+(-t.delta):"Over by "+t.delta}</text>
  </>;
}
function Curve({t}:{t:Trial}){
  const X=(x:number)=>54+21*x;
  const value=(x:number)=>t.pair?x*x+(t.total-x)**2:t.variance(x);
  const target=t.pair?t.required:t.c;
  const lower=t.pair?2*t.centre**2:0,upper=Math.max(target,value(0),value(16));
  const Y=(y:number)=>231-142*(y-lower)/(upper-lower);
  return <>
    <text x="220" y="57">{t.pair?"Target square-sum ":"Variance limit "}{target}</text>
    {!t.pair&&<rect x="54" y={Y(target)} width="336" height={231-Y(target)} fill={jade} opacity=".12"/>}
    <path className={s.axis} d="M54 77V231H390"/>
    <path className={s.other} d={"M54 "+Y(target)+"H390"}/>
    <text x="28" y={Y(target)+5}>{target}</text>
    <polyline className={s.line} points={Array.from({length:81},(_,i)=>X(i/5)+","+Y(value(i/5))).join(" ")}/>
    <circle data-trial className={s.point} cx={X(t.step)} cy={Y(value(t.step))} r="7"/>
    {[0,4,8,12,16].map(x=><text key={x} x={X(x)} y="256">{x}</text>)}
    <text x="220" y="287">{t.pair?"Pair "+t.step+" and "+f(t.other)+" · sum "+t.total:"Extra reading · variance "+f(value(t.step))}</text>
    <text x="220" y="316">{t.pair?"Trial square-sum "+t.trial:t.admissible?"Within limit":"Above limit"}</text>
  </>;
}
export default function S1CorrectionsLab({model,values,change}:ActivityProps<S1CorrectionsModel>){
  const t=correctionsTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],,[,min,max]]=s1CorrectionsLabs[model].fields;
  const note=t.replace?"The marked column changes. Both rows use the same scale.":
    t.edit?"The ticks mark the means. Repeated readings stack vertically. The fifth reading is the one added or removed.":
    t.reverse?"The upper bar shows the required total. The lower bar shows the change from the known sum. A negative trial takes away the marked segment.":
    t.pair?"The curve gives the square-sum against the first value. The partner may be negative. The dashed line gives the target.":
    "The curve gives the new variance for each extra reading. The shaded band includes its upper edge. The slider samples whole numbers.";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption} lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.replace?<Repair t={t}/>:t.edit?<Sample t={t}/>:t.reverse?<Complete t={t}/>:<Curve t={t}/>}
    </RailPlot>
    <p>{note} Figures are rounded where needed.</p>
    <div>
      <button type="button" onClick={()=>change(1,k===3?1:k+1)}>Next sample</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.replace?"Next entry":t.edit?c?"Add value":"Remove value":
        t.reverse?"Raise total":t.pair?"Change gap":"Next limit"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<>
      <p>{t.hint}</p>
      {t.pair?<p>Required sum {t.total}. Required square-sum {t.required}. The current gap is {Math.abs(step-t.other)}.</p>:
      <table>
        <caption>Totals and population statistics</caption>
        <thead><tr><th scope="col">State</th><th scope="col">n</th><th scope="col">Sum</th>
          <th scope="col">Squares</th><th scope="col">SD</th></tr></thead>
        <tbody>{[t.initial,t.result].map((g,i)=><tr key={i}><th scope="row">{i?"After":"Before"}</th>
          <td>{g.n}</td><td>{g.sum}</td><td>{g.squares}</td><td>{f(g.sd)}</td></tr>)}</tbody>
      </table>}
    </>}
    {view===2&&<><p><LessonFormula tex={t.formula}/></p><p data-corrections-report>{t.report}</p></>}
  </div>;
}
