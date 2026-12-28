import type {ActivityProps} from "@/lib/public-activities";
import {ratioText as p} from "@/lib/public-s1-distribution-tables-tools";
import {inverseApplicationsTrial,s1InverseApplicationsLabs,type S1InverseApplicationsModel} from "@/lib/public-s1-inverse-applications-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof inverseApplicationsTrial>;
function Unknown({t}:{t:Trial}){
  return <>
    <text x="220" y="54">Last score · integer above 2</text>
    {t.base.map((v,i)=><g key={i} transform={"translate("+(94+126*i)+" 0)"}>
      <text y="95">{p(t.table[i],10)}</text>
      <rect x="-47" y="111" width="94" height="50" stroke={i===2?copper:jade} strokeWidth="2" fill={jade} fillOpacity=".13"/>
      <text y="143">{v}</text>
    </g>)}
    <path d="M37 222H403" className={s.axis}/>
    <path d={"M"+(37+6.1*t.target)+" 197v50"} stroke={copper} strokeWidth="3"/>
    <circle cx={37+6.1*t.m.first} cy="222" r="8" fill={jade} data-trial={t.m.first}/>
    <text x="220" y="279">Trial mean · {t.m.mean}</text>
    <text x="220" y="313">Target · {p(t.target,10)}</text>
  </>;
}
function MapScores({t}:{t:Trial}){
  return <>
    <text x="220" y="56">{t.transform?"Old and new scores":"Gross and net tokens"}</text>
    {t.base.map((v,i)=><g key={i} transform={"translate(0 "+(111+i*62)+")"}>
      <text x="59" y="6">{t.transform?t.source[i]:t.prizes[i]}</text>
      <path className={s.axis} d="M86 0H187m-10 -7l10 7l-10 7"/>
      <rect x="211" y="-23" width="85" height="46" stroke={v<0?copper:jade} strokeWidth="2" fill={v<0?copper:jade} fillOpacity=".13"/>
      <text data-output={v} x="253" y="6">{v}</text>
      <text x="368" y="6">{p(t.weights[i],10)}</text>
    </g>)}
    <text x="220" y="284">Mean · {t.m.mean}   /   variance · {t.m.variance}</text>
    <text x="220" y="317">{t.transform?"Distinct outputs · "+t.values.length:"Loss · "+p(t.loss,10)+"   /   profit · "+p(t.gain,10)}</text>
  </>;
}
function Games({t}:{t:Trial}){
  return <>
    <text x="220" y="56">Net scores and their weights</text>
    {[t.left,t.right].map((g,i)=><g key={i} transform={"translate(0 "+(98+i*130)+")"}>
      <text x="220" data-game={i} y="0">{i?"B":"A"} · {g.net[0]} with {p(g.weights[0],4)}   /   {g.net[1]} with {p(g.weights[1],4)}</text>
      <text x="220" y="32">Mean {g.m.mean} · variance {g.m.variance}</text>
      <text x="89" y="73">Loss · {p(g.losses,4)}</text>
      <rect x="172" y="53" width="228" height="26" fill="none" stroke="currentColor"/>
      <rect x="172" y="53" width={57*g.losses} height="26" fill={copper}/>
    </g>)}
  </>;
}
function Cutoff({t}:{t:Trial}){
  const x=(v:number)=>65+310*(v-t.base[0])/(t.base[2]-t.base[0]);
  const centre=x(t.m.first/10);
  return <>
    <text x="220" y="57">{t.event} the mean</text>
    {t.values.map((v,i)=><g key={i} transform={"translate("+x(v)+" 0)"}>
      <rect data-include={t.accepts(v)&&t.counts[i]>0} x="-28" y={223-15*t.counts[i]} width="56" height={15*t.counts[i]}
        fill={jade} opacity={t.accepts(v)?1:.25}/>
      <text y={212-15*t.counts[i]}>{p(t.counts[i],10)}</text>
      <text y="253">{v}</text>
    </g>)}
    <path className={s.axis} d="M25 223H415"/>
    <path d={"M"+centre+" 225l-10 12h20Z"} fill={copper}/>
    <text x="220" y="286">Mean · {t.m.mean}</text>
    <text x="220" y="316">Selected probability · {p(t.kept,10)}</text>
  </>;
}
export default function S1InverseApplicationsLab({model,values,change}:ActivityProps<S1InverseApplicationsModel>){
  const t=inverseApplicationsTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],[,first,last],[,min,max]]=s1InverseApplicationsLabs[model].fields;
  const note=t.solve?"The probabilities sit above their scores. The dot is the trial mean on a scale from zero to six. The line marks the target.":
    t.transform?"Multiply by "+step+" and add "+k+". The right column keeps each original probability beside the new score.":
    t.entry?"The left column gives the prize. The box shows the gain after paying the fee. The right column shows the probability.":
    t.compare?"A bar shows the chance of a strictly negative gain. Both use the same scale, from zero to one.":
    "The triangle marks the mean. Solid bars satisfy the condition and the fraction above each bar gives its probability.";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption} lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.solve?<Unknown t={t}/>:t.compare?<Games t={t}/>:t.threshold?<Cutoff t={t}/>:<MapScores t={t}/>}
    </RailPlot>
    <p>{note}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?first:k+1)}>{t.solve?"Next weights":t.transform?"Change offset":t.entry?"Next prizes":
        t.compare?"Change A":"Next scores"}</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.solve?"Next target":t.transform?"Next input":t.entry?"Next weights":
        t.compare?"Change B":"Next condition"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<>
      <p>{t.hint}</p>
      {!t.compare&&<table>
        <caption>{t.entry?"Net gain":"Score distribution"}</caption>
        <thead><tr><th scope="col">Score</th><th scope="col">Probability</th></tr></thead>
        <tbody>{t.values.map((v,i)=>t.counts[i]>0&&<tr key={v}><th scope="row">{v}</th><td>{p(t.counts[i],t.m.total)}</td></tr>)}</tbody>
      </table>}
    </>}
    {view===2&&<><p><LessonFormula tex={t.formula}/></p><p data-rewards-report>{t.report}</p></>}
  </div>;
}
