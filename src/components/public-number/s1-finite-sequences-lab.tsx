import type {ActivityProps} from "@/lib/public-activities";
import {probabilityLabel as p} from "@/lib/public-s1-sample-spaces-tools";
import {finiteSequencesTrial,s1FiniteSequencesLabs,type S1FiniteSequencesModel} from "@/lib/public-s1-finite-sequences-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof finiteSequencesTrial>;
function Strings({t}:{t:Trial}){
  return <>
    <text x="220" y="55">{t.event} · weights out of 125</text>
    {t.paths.map(({word,weight,hit},i)=><g key={word} transform={"translate("+(119+201*Math.floor(i/4))+" "+(96+50*(i%4))+")"}>
      <rect data-selected={hit} x="-92" y="-21" width="184" height="42" rx="5" stroke={hit?jade:"currentColor"}
        strokeWidth={hit?3:1} fill={jade} fillOpacity={hit ? .2 : .02}/>
      <text x="-53" y="6">{word}</text>
      {i===t.focus&&<path d="M-72 12H-34" stroke={copper} strokeWidth="3"/>}
      <rect x="-19" y="-8" width={weight} height="16" fill={hit?jade:copper}/>
      <text x="68" y="6">{weight}</text>
    </g>)}
    <text x="220" y="308">Selected · {t.weight} of 125 = {p(t.weight,125)}</text>
  </>;
}
function Rates({t}:{t:Trial}){
  return <>
    <text x="220" y="57">S chances · {t.chances.map(n=>p(n,5)).join(",  ")}</text>
    {t.hits.map(({word,weight},i)=><g key={word} transform={"translate(0 "+(106+55*i)+")"}>
      <text x="63" y="6">{word}</text>
      <rect data-single={weight} x="110" y="-12" width={weight*3.6} height="24" fill={jade} opacity=".72"/>
      <text x="380" y="6">{p(weight,125)}</text>
    </g>)}
    <text x="220" y="270">Exactly one · {p(t.weight,125)}</text>
    <text x="220" y="310">At least one · 1 − {p(t.miss,125)}</text>
  </>;
}
function Match({t}:{t:Trial}){
  return <>
    <text x="220" y="56">{["Before the match","A won round one","B won round one"][t.seen]} · {t.raceEvent}</text>
    {t.endings.map(({word,value,relevant,marked},i)=><g key={word} transform={"translate(0 "+(89+37*i)+")"}>
      <text x="56" y="6">{word}</text>
      {relevant?<><rect data-win={marked} x="104" y="-11" width={value*1.55} height="22" fill={marked?jade:copper} opacity={marked?1:.34}/>
        <text x="380" y="6">{value}</text></>:<path d="M104 0H398" stroke="currentColor" strokeDasharray="5 7"/>}
    </g>)}
    <text x="220" y="313">Selected · {t.numerator} of {t.denominator} = {p(t.numerator,t.denominator)}</text>
  </>;
}
function Search({t}:{t:Trial}){
  return <>
    <text x="220" y="55">{t.n} keys · {t.replace?"return each failure":"set failures aside"}</text>
    {t.tries.map(({first,bottom,by},i)=><g key={i} transform={"translate("+(52+56*i)+" 0)"}>
      <rect x="-19" y={216-by/bottom*137} width="38" height={by/bottom*137} stroke={jade} strokeWidth="2" fill={jade} fillOpacity=".09"/>
      <rect x="-19" y={216-by/bottom*137} width="38" height={first/bottom*137} fill={jade}/>
      {t.turn===i+1&&<rect data-attempt={t.turn} x="-24" y="69" width="48" height="187" fill="none" stroke={copper} strokeWidth="3"/>}
      <text y="243">{i+1}</text>
    </g>)}
    <text x="220" y="285">{t.selected.branch>0?"If reached · "+p(1,t.selected.branch):"Attempt never reached"}</text>
    <text x="220" y="315">First here · {p(t.selected.first,t.selected.bottom)}</text>
  </>;
}
function Signals({t}:{t:Trial}){
  return <>
    <g transform="translate(0 -16)">
    <path d="M26 181L151 111L283 74M151 111L283 148M26 181L151 251L283 214M151 251L283 288"
      stroke="currentColor" strokeWidth="2" fill="none"/>
    {[t.x,5-t.x].map((v,i)=><g key={i}>
      <text x="75" y={i?248:124}>{p(v,5)}</text>
      <circle cx="151" cy={111+140*i} r="17" fill={copper}/>
      <text x="151" y={117+140*i} style={{fill:"white"}}>{i?"F":"S"}</text>
    </g>)}
    {t.leaves.map((v,i)=>{
      const y=[74,148,214,288][i];
      return <g key={i}>
        <text x="220" y={y+(i%2?21:-10)}>{p([t.y,5-t.y,t.z,5-t.z][i],5)}</text>
        <circle cx="283" cy={y} r="6" fill={i%2?copper:jade}/>
        <text x="317" y={y+6}>{["SS","SF","FS","FF"][i]}</text>
        <text data-product={v} x="385" y={y+6}>{p(v,25)}</text>
      </g>;
    })}
    </g>
    <text x="220" y="320">Second S · {p(t.second,25)}</text>
  </>;
}
export default function S1FiniteSequencesLab({model,values,change}:ActivityProps<S1FiniteSequencesModel>){
  const t=finiteSequencesTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],[,first,last],[,min,max]]=s1FiniteSequencesLabs[model].fields;
  const note=t.fixed?"S means success and F failure. Each trial is independent. Cycle the target to compare the underlined string with a larger event.":
    t.rates?"The three independent attempts run from left to right. Each bar shows the chance of a single success in that position.":
    t.contest?"Solid bars count towards the event. Weights use units of 1/216. A dashed line rules out an ending after you learn the first result.":
    t.keys?"Choose uniformly each time and stop at success. The outline shows the chance of finding the key by that turn. Its solid top shows the increase on this turn.":
    "Start at the left. An upper branch is S, a lower branch F. The labels at the right show whole-path probabilities.";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption} lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.fixed?<Strings t={t}/>:t.rates?<Rates t={t}/>:t.contest?<Match t={t}/>:t.keys?<Search t={t}/>:<Signals t={t}/>}
    </RailPlot>
    <p>{note}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?first:k+1)}>{t.fixed?"Next string":t.rates?"Change second":
        t.contest?"Next event":t.keys?"Change keys":"Change after S"}</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.fixed?"Next event":t.rates?"Change third":t.contest?"First result":
        t.keys?t.replace?"Set failures aside":"Return failures":"Change after F"}</button>
      {t.adaptive&&<button type="button" onClick={()=>change(2,k)}>Match rates</button>}
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{t.hint}</p>}
    {view===2&&<><p><LessonFormula tex={t.formula}/></p><p data-sequences-report>{t.report}</p></>}
  </div>;
}
