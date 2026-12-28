import type {ActivityProps} from "@/lib/public-activities";
import {ratioText as p} from "@/lib/public-s1-distribution-tables-tools";
import {geometricTrial,s1GeometricLabs,type S1GeometricModel} from "@/lib/public-s1-geometric-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof geometricTrial>;
function Path({t}:{t:Trial}){
  return <>
    <text x="220" y="58">Success {p(t.a,t.b)} · failure {p(t.q,t.b)}</text>
    {Array.from({length:t.r},(_,i)=><g key={i} transform={"translate("+(220+47*(i-(t.r-1)/2))+" 127)"}>
      <text y="-36">{i+1}</text>
      <circle r="19" fill={i===t.r-1?jade:copper} fillOpacity=".2" stroke={i===t.r-1?jade:copper}/>
      <text y="6" data-outcome={i===t.r-1?"S":"F"}>{i===t.r-1?"S":"F"}</text>
      <text y="53">{i===t.r-1?p(t.a,t.b):p(t.q,t.b)}</text>
    </g>)}
    <text x="220" y="228">{t.c?"Failures before success":"Trials including success"}</text>
    <text x="220" y="264" data-recorded>{t.c?t.r-1:t.r}</text>
    <text x="220" y="314">Path probability · {t.at(t.r)}</text>
  </>;
}
function Tail({t}:{t:Trial}){
  return <>
    <text x="220" y="55">p = {p(t.a,t.b)} · {t.event}</text>
    {[...t.row,t.last].map((w,i)=><g key={i} transform={"translate("+(36+i*46)+" 0)"}>
      <rect x="-16" y={218-158*w/Math.max(...t.row,t.last)} width="32" height={158*w/Math.max(...t.row,t.last)}
        fill={jade} opacity={t.selected(i+1)?1:.2}/>
      <circle data-in-tail={t.selected(i+1)} cy="259" r="4" fill={t.selected(i+1)?jade:"none"}/>
      <text y="244">{i===8?"9+":i+1}</text>
    </g>)}
    <path className={s.axis} d="M14 218H426"/>
    <text x="220" y="293">{t.c<2?"All fail in first ":"At least one success in first "}{t.x}</text>
    <text x="220" y="320">Chance · {t.c<2?t.beyond(t.x):t.by(t.x)}</text>
  </>;
}
function Restart({t}:{t:Trial}){
  return <>
    <text x="220" y="55">p = {p(t.a,t.b)} · next {t.c} {t.c===1?"trial":"trials"}</text>
    {Array.from({length:t.step+t.c},(_,i)=><g key={i} transform={"translate("+(220+42*(i-(t.step+t.c-1)/2))+" 104)"}>
      <rect x="-17" y="-21" width="34" height="42" rx="5" stroke={i<t.step?copper:jade} fill={i<t.step?copper:jade} fillOpacity=".16"/>
      <text data-future={i>=t.step} y="6">{i<t.step?"F":"?"}</text>
    </g>)}
    <text x="220" y="167">Success in next {t.c} · {t.by(t.c)}</text>
    <text x="220" y="211">Expected total · {t.totalMean}</text>
    <rect x="40" y="231" width={40*t.step} height="26" fill={copper}/>
    <rect x={40+40*t.step} y="231" width={40*t.b/t.a} height="26" fill={jade}/>
    <text x="220" y="302">Elapsed · {t.step} / further mean · {t.mean}</text>
  </>;
}
function Ratio({t}:{t:Trial}){
  return <>
    <text x="220" y="57">Two consecutive point probabilities</text>
    {[t.r,t.r+1].map((r,i)=><g key={r} transform={"translate(0 "+(109+i*84)+")"}>
      <text x="88" y="7">T = {r}</text>
      <rect x="148" y="-24" width="220" height="48" stroke={jade} fill={jade} fillOpacity=".12"/>
      <text data-point={r} x="258" y="7">{t.at(r)}</text>
    </g>)}
    <text x="220" y="267">Predicted failure chance · {p(5-t.step,5)}</text>
    <text x="220" y="311">{t.view===2?t.step===t.a?"Correct prediction":"Recheck the ratio":"Divide lower by upper"}</text>
  </>;
}
function Cap({t}:{t:Trial}){
  const weights=t.c?t.capped:[...t.row,t.last];
  const peak=Math.max(...weights);
  return <>
    <text x="220" y="53">p = {p(t.a,t.b)} · {t.c?"Attempts used":"First success or stop"}</text>
    {weights.map((w,i)=><g key={i} transform={"translate("+(220+59*(i-(weights.length-1)/2))+" 0)"}>
      <rect x="-22" y={227-139*w/peak} width="44" height={139*w/peak} fill={i<t.r?jade:copper} data-cap-weight={w}/>
      {t.c===1&&i===t.r-1&&<rect x="-22" y={227-139*w/peak} width="44" height={139*t.last/peak} fill={copper}/>}
      <text y="254">{i<t.r?i+1:"None"}</text>
    </g>)}
    <path className={s.axis} d="M14 227H426"/>
    <text x="220" y="292">Reach limit · {t.beyond(t.r-1)}</text>
    <text x="220" y="320">Mean used · {t.cappedMean}</text>
  </>;
}
function Results({t}:{t:Trial}){
  if(!t.tail&&!t.cap)return null;
  return <table>
    <caption>{t.tail?"Time to first success":"Attempts used"}</caption>
    <thead><tr><th scope="col">Trials</th><th scope="col">Probability</th></tr></thead>
    <tbody>{(t.tail?[...t.row,t.last]:t.capped).map((w,i)=><tr key={i}>
      <th scope="row">{i===8?"9+":i+1}</th><td>{p(w,t.den)}</td></tr>)}</tbody>
  </table>;
}
export default function S1GeometricLab({model,values,change}:ActivityProps<S1GeometricModel>){
  const t=geometricTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],[,first,last],[,min,max]]=s1GeometricLabs[model].fields;
  const note=t.path?"F is a failure and S the first success. Multiply the chances below the letters in that single order.":
    t.tail?"Dots mark included counts. The final column combines all times from trial nine onwards.":
    t.reset?"F marks known failures. Question marks represent the next trials available. The bar adds elapsed time and expected additional trials.":
    t.ratio?"Compare the same pair under different predictions. The ratio gives the failure chance. Switch to Check values to test your prediction.":
    "None means no success by the limit. The last component in copper contributes to the attempts used even when no trial succeeds.";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption} lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.path?<Path t={t}/>:t.tail?<Tail t={t}/>:t.reset?<Restart t={t}/>:t.ratio?<Ratio t={t}/>:<Cap t={t}/>}
    </RailPlot>
    <p>{note}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?first:k+1)}>{t.ratio?"Next data":"Change chance"}</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.path?"Change counter":t.tail?"Next condition":t.reset?"Next horizon":t.ratio?"Move pair":t.c?"Separate":"Merge"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<><p>{t.hint}</p><Results t={t}/></>}
    {view===2&&<><p><LessonFormula tex={t.formula}/></p><p data-binomial-report>{t.report}</p></>}
  </div>;
}
