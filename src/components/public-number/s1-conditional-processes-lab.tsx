import type {ActivityProps} from "@/lib/public-activities";
import {ratioText as p} from "@/lib/public-s1-distribution-tables-tools";
import {conditionalProcessesTrial,s1ConditionalProcessesLabs,type S1ConditionalProcessesModel} from "@/lib/public-s1-conditional-processes-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof conditionalProcessesTrial>;
function Routes({t}:{t:Trial}){
  const factor=227/Math.max(...t.mix);
  return <>
    <text x="220" y="55">{t.transfer?"Marks in destination · "+t.stock+" of 4":"Source shares · A "+p(t.step,5)+" and B "+p(5-t.step,5)}</text>
    <text x="220" y="90">{t.transfer?"After marked":"A"} · {t.a.join(", ")}   /   {t.transfer?"plain":"B"} · {t.b.join(", ")}</text>
    {t.mix.map((w,i)=><g key={i} transform={"translate(0 "+(136+51*i)+")"}>
      {t.transfer&&i===t.at&&<rect data-observed={i} x="16" y="-23" width="408" height="46" stroke={copper} fill="none" strokeWidth="2"/>}
      <text x="60" y="6">X = {i}</text>
      <rect data-source-a={t.wa[i]} x="103" y="-13" width={factor*t.wa[i]} height="26" fill={jade}/>
      <rect x={103+factor*t.wa[i]} y="-13" width={factor*t.wb[i]} height="26" fill={copper}/>
      <text x="378" y="6">{p(w,t.m.total)}</text>
    </g>)}
    <text x="220" y="285">{t.transfer?"Marked transfer given "+t.at+" · "+t.posterior:"Weight units · "+t.m.total}</text>
    <text x="220" y="315">Overall mean · {t.m.mean}</text>
  </>;
}
function Range({t}:{t:Trial}){
  return <>
    <text x="220" y="55">Original weights out of ten</text>
    {t.weights.map((v,i)=><g key={i} transform={"translate("+(74+i*97)+" 0)"}>
      <rect data-retain={t.keep(i)} x="-28" y={212-27*v} width="56" height={27*v} fill={t.keep(i)?jade:copper} opacity={t.keep(i)?1:.27}/>
      <text y={201-27*v}>{v}</text>
      <text y="239">{i}</text>
      {t.keep(i)&&<text y="274">{p(v,t.m.total)}</text>}
    </g>)}
    <path className={s.axis} d="M27 212H413"/>
    <text x="220" y="314">Retained weight · {t.m.total} of 10</text>
  </>;
}
function Signal({t}:{t:Trial}){
  return <>
    <text x="220" y="55">Before and after a signal</text>
    {t.prior.map((v,i)=><g key={i} transform={"translate(0 "+(105+i*66)+")"}>
      <text x="54" y="6">X = {i}</text>
      <rect x="99" y="-21" width={214*v/10} height="17" fill={copper}/>
      <rect x="99" y="4" width={214*t.tagged[i]/t.m.total} height="17" fill={jade}/>
      <text x="373" y="-7">{p(v,10)}</text>
      <text x="373" y="19" data-updated={t.tagged[i]}>{p(t.tagged[i],t.m.total)}</text>
    </g>)}
    <text x="220" y="287">Signal rates · {t.rates.map(v=>p(v,5)).join(", ")}</text>
    <text x="220" y="317">Signal probability · {p(t.m.total,50)}</text>
  </>;
}
function Rewards({t}:{t:Trial}){
  return <>
    <text x="220" y="56">Retry success · {p(t.k,5)}</text>
    <text x="263" y="98">Chance</text>
    <text x="370" y="98">Reward</text>
    {t.paths.map((v,i)=><g key={i} transform={"translate(0 "+(137+i*57)+")"}>
      <text x="106" y="6">{["First success","Retry success","Two failures"][i]}</text>
      <text x="263" y="6">{p(v,25)}</text>
      <rect x="343" y="-22" width="54" height="44" rx="4" stroke={jade} fill={jade} fillOpacity=".14"/>
      <text x="370" y="6" data-score={t.scores[i]}>{t.scores[i]}</text>
    </g>)}
    <text x="220" y="312">Mean reward · {t.m.mean}</text>
  </>;
}
export default function S1ConditionalProcessesLab({model,values,change}:ActivityProps<S1ConditionalProcessesModel>){
  const t=conditionalProcessesTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],[,first,last],[,min,max]]=s1ConditionalProcessesLabs[model].fields;
  const note=t.mixture?"Each source lists ticket counts at 0, 1 and 2. The bars combine weighted contributions from A on the left and B on the right.":
    t.transfer?"The upper lists count pairs with 0, 1 or 2 marks after each possible arrival. Left bar segments come from marked transfers. The table describes the full sample count.":
    t.restrict?"Solid bars survive the condition. The fractions below the scores use only the retained weight.":
    t.observe?"Each upper bar gives the original probability. The lower one shows the new probability given a signal. Signal rates are listed in score order.":
    "Only first failures lead to the retry. Read the three terminal paths before combining repeated rewards.";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption} lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.mixture||t.transfer?<Routes t={t}/>:t.restrict?<Range t={t}/>:t.observe?<Signal t={t}/>:<Rewards t={t}/>}
    </RailPlot>
    <p>{note}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?first:k+1)}>{t.mixture?"Change A":t.transfer?"Change box":t.restrict?"Next table":
        t.observe?"Change at zero":"Change retry"}</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.mixture?"Change B":t.transfer?"Next observation":t.restrict?"Next condition":
        t.observe?"Change at two":"Next rewards"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<>
      <p>{t.hint}</p>
      <table>
        <caption>{t.restrict||t.observe?"Conditional distribution":"Overall distribution"}</caption>
        <thead><tr><th scope="col">x</th><th scope="col">Weight</th><th scope="col">Probability</th></tr></thead>
        <tbody>{t.values.map((v,i)=>t.counts[i]>0&&<tr key={v}>
          <th scope="row">{v}</th><td>{t.counts[i]}</td><td>{p(t.counts[i],t.m.total)}</td>
        </tr>)}</tbody>
      </table>
    </>}
    {view===2&&<><p><LessonFormula tex={t.formula}/></p><p data-conditional-report>{t.report}</p></>}
  </div>;
}
