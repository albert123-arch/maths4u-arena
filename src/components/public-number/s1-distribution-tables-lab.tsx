import type {ActivityProps} from "@/lib/public-activities";
import {distributionTablesTrial,ratioText as p,s1DistributionTablesLabs,type S1DistributionTablesModel} from "@/lib/public-s1-distribution-tables-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof distributionTablesTrial>;
function Grouping({t}:{t:Trial}){
  return <>
    <text x="220" y="56">Eight equally likely tickets</text>
    {t.tickets.map((v,i)=><g key={i} transform={"translate("+(45+i*50)+" 95)"}>
      <rect data-keep={t.accepts(v)} x="-21" y="-21" width="42" height="42" stroke={t.accepts(v)?jade:"currentColor"}
        strokeWidth={t.accepts(v)?3:1} rx="4" fill={jade} fillOpacity={t.accepts(v) ? .22 : .01}/>
      <text y="6">{v}</text>
    </g>)}
    {t.labels.map((v,i)=><g key={v} transform={"translate("+(220+(i-(t.labels.length-1)/2)*66)+" 0)"}>
      <rect x="-19" y={238-26*t.freq[i]} width="38" height={26*t.freq[i]} fill={t.accepts(v)?jade:copper} opacity={t.accepts(v)?1:.45}/>
      <text y={228-26*t.freq[i]}>{p(t.freq[i],8)}</text>
      <text y="265">{v}</text>
    </g>)}
    <path className={s.axis} d="M19 238H421"/>
    <text x="220" y="309">Selected · {t.kept} of 8 = {p(t.kept,8)}</text>
  </>;
}
function CheckTable({t}:{t:Trial}){
  return <>
    <text x="220" y="55">{t.c?"Last entry fixed at "+p(2*t.c,10):"Last entry fills the remainder"}</text>
    {t.candidate.map((v,i)=><g key={i} transform={"translate("+(88+i*132)+" 0)"}>
      <text y="92">x = {t.values[i]}</text>
      <rect data-bounds={v>=0&&v<=10} x="-28" y={195-8*Math.max(0,v)} width="56" height={8*Math.abs(v)} fill={v<0||v>10?copper:jade}/>
      <text y="268">{p(v,10)}</text>
    </g>)}
    <path className={s.axis} d="M26 195H414"/>
    <text x="220" y="312">Sum · {p(t.mass,10)} · {t.valid?"valid":t.bounds?"check the sum":"check entries"}</text>
  </>;
}
function Balance({t}:{t:Trial}){
  const x=(v:number)=>38+(v+3)*364/9;
  const anchor=x(t.m.first/10);
  return <>
    <text x="220" y="56">Each block · 1/10</text>
    <path className={s.axis} d="M26 218H414"/>
    {t.values.map((v,i)=><g key={v} transform={"translate("+x(v)+" 0)"}>
      {Array.from({length:t.weights[i]},(_,j)=><rect data-mass={v} key={j} x="-16" y={204-14*j} width="32" height="12" fill={jade}/>)}
      <path d="M0 211V224" stroke="currentColor" strokeWidth="2"/>
      <text y="257">{v}</text>
    </g>)}
    <path d={"M"+anchor+" 219l-12 17h24Z"} fill={copper}/>
    <text x="220" y="287">Mean · {t.m.mean}</text>
    <text x="220" y="316">Variance · {t.m.variance}</text>
  </>;
}
function Cards({t}:{t:Trial}){
  return <>
    <text x="220" y="55">Table {t.k+1} · score unit {t.unit}</text>
    {t.values.map((v,i)=><g key={i} transform={"translate("+(95+i*125)+" 0)"}>
      <rect x="-30" y={169-t.weights[i]*39} width="60" height={t.weights[i]*39} fill={jade}/>
      <text y={158-t.weights[i]*39}>{p(t.weights[i],4)}</text>
      <text y="195">{v}</text>
    </g>)}
    <path className={s.axis} d="M37 169H403"/>
    <rect x="40" y="212" width="360" height="69" rx="8" fill={copper} fillOpacity=".09" stroke={copper} strokeWidth="2"/>
    <text x="220" y="239">Proposed mean · {t.proposed.mean}</text>
    <text x="220" y="266">Proposed variance · {t.proposed.variance}</text>
    <text x="220" y="315" data-fit={t.view===2&&t.correct}>{t.view===2?(t.correct?"Both match":"Try another card"):"Check both values"}</text>
  </>;
}
function Recover({t}:{t:Trial}){
  return <>
    <text x="220" y="56">Redistribute ten equal units</text>
    {t.weights.map((v,i)=><g key={i} transform={"translate(0 "+(101+i*48)+")"}>
      <text x="57" y="6">x = {t.values[i]}</text>
      {Array.from({length:v},(_,j)=><rect key={j} x={105+j*25} y="-13" width="22" height="26" fill={i===1?copper:jade}/>)}
      <text x="386" y="6">{p(v,10)}</text>
    </g>)}
    <path d="M45 248H395" className={s.axis}/>
    <path d={"M"+(45+t.target*7)+" 232v32"} stroke={copper} strokeWidth="3"/>
    <circle data-mean={t.m.first} cx={45+t.m.first*7} cy="248" r="7" fill={jade}/>
    <text x="220" y="286">Trial mean · {t.m.mean}</text>
    <text x="220" y="316">Target mean · {p(t.target,10)}</text>
  </>;
}
export default function S1DistributionTablesLab({model,values,change}:ActivityProps<S1DistributionTablesModel>){
  const t=distributionTablesTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],[,first,last],[,min,max]]=s1DistributionTablesLabs[model].fields;
  const note=t.groups?"Framed tickets meet the rule. Each bar combines every ticket with that score. The fraction above it gives the probability.":
    t.verify?"The line is zero. A bar below it means a negative probability. Check individual entries even when the table adds to one.":
    t.balance?"The triangle marks the mean. The three scores share a number line. Move the two outer weights to change the centre and the spread.":
    t.match?"Read the bars and the table, then choose a card. Check values reveals whether both the mean and the variance match.":
    "The middle mass stays fixed. Move units between zero and five. The dot shows the mean on a scale from zero to five. The vertical line marks the target.";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.view===2?t.report:note].join(". ")} caption={t.caption} lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.groups?<Grouping t={t}/>:t.verify?<CheckTable t={t}/>:t.balance?<Balance t={t}/>:t.match?<Cards t={t}/>:<Recover t={t}/>}
    </RailPlot>
    <p>{note}</p>
    <table>
      <caption>{t.verify?"Proposed table":"Probability distribution"}</caption>
      <thead><tr><th scope="col">x</th>{t.values.map(v=><th key={v} scope="col">{v}</th>)}</tr></thead>
      <tbody><tr><th scope="row">P(X = x)</th>{t.weights.map((v,i)=><td key={i}>{p(v,t.denominator)}</td>)}</tr></tbody>
    </table>
    <div>
      {t.match&&<button type="button" onClick={()=>change(0,step===hi?lo:step+1)}>Next card</button>}
      <button type="button" onClick={()=>change(1,k===last?first:k+1)}>{t.groups?"Next pack":t.verify?"Change first":t.balance?"Change right":
        t.match?"Next table":"Change middle"}</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.groups?"Next comparison":t.verify?"Change final rule":t.balance?"Shift scores":
        t.match?"Change unit":"Next target"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{t.hint}</p>}
    {view===2&&<><p><LessonFormula tex={t.formula}/></p><p data-distribution-report>{t.report}</p></>}
  </div>;
}
