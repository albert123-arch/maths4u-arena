import type {ActivityProps} from "@/lib/public-activities";
import {probabilityLabel as p} from "@/lib/public-s1-sample-spaces-tools";
import {changingSamplesTrial,s1ChangingSamplesLabs,type S1ChangingSamplesModel} from "@/lib/public-s1-changing-samples-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof changingSamplesTrial>;
function Orders({t}:{t:Trial}){
  return <>
    <text x="220" y="56">{t.r} red and {t.b} blue · {t.pairTotal} ordered pairs</text>
    {t.pairCounts.map((v,i)=><g key={i} transform={"translate("+(123+(i%2)*194)+" "+(117+89*Math.floor(i/2))+")"}>
      <rect data-included={t.match.includes(i)} x="-89" y="-40" width="178" height="80" rx="5" fill={jade}
        fillOpacity={t.match.includes(i) ? .18 : .01} stroke={t.match.includes(i)?jade:"currentColor"} strokeWidth={t.match.includes(i)?3:1}/>
      <text y="-10">{t.events[i]}</text>
      <text y="20">{i<2?t.r:t.b} × {[t.r-1,t.b,t.r,t.b-1][i]} = {v}</text>
    </g>)}
    <text x="220" y="283">{t.events[t.rule]} · {t.fav} of {t.pairTotal}</text>
    <text x="220" y="317">Probability · {p(t.fav,t.pairTotal)}</text>
  </>;
}
function Subsets({t}:{t:Trial}){
  return <>
    <text x="220" y="56">{t.r} red and {t.b} blue · {t.sets} possible sets</text>
    {t.ways.map((v,i)=><g key={i} transform={"translate(0 "+(99+44*i)+")"}>
      <text x="78" y="6">{i} R and {3-i} B</text>
      <rect x="155" y="-12" width={182*v/Math.max(...t.ways)} height="24" fill={i===t.target?jade:copper} opacity={i===t.target?1:.42}/>
      {i===t.target&&<rect x="21" y="-20" width="391" height="40" stroke={jade} strokeWidth="2" fill="none"/>}
      <text x="380" y="6" data-sets={v}>{v}</text>
    </g>)}
    <text x="220" y="280">Exactly {t.target} red · {t.ways[t.target]} sets</text>
    <text x="220" y="313">Probability · {p(t.ways[t.target],t.sets)}</text>
  </>;
}
function Transfer({t}:{t:Trial}){
  return <>
    <text x="220" y="55">A starts with {t.r} R and {t.b} B</text>
    <text x="220" y="86">B starts with {t.held} R and {4-t.held} B</text>
    <text x="220" y="126">Transfer {t.firstRed?"red":"blue"} from A to B</text>
    {Array.from({length:5},(_,i)=>{
      const red=i===4?t.firstRed:i<t.held;
      return <g key={i} transform={"translate("+(68+i*76)+" 178)"}>
        <circle r="24" fill={red?copper:jade} fillOpacity=".15" stroke={red?copper:jade} strokeWidth="2"/>
        {i===4&&<circle data-arrival={red?"red":"blue"} r="30" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="5 4"/>}
        <text y="6">{red?"R":"B"}</text>
      </g>;
    })}
    <text x="220" y="243">Red on return for this route · {p(t.onward,5)}</text>
    <text x="220" y="282">Red overall · {p(t.back,25)}</text>
    <text x="220" y="314">Restore colour counts · {p(t.restored,25)}</text>
  </>;
}
function ReturnRule({t}:{t:Trial}){
  return <>
    <text x="220" y="56">{t.policy}</text>
    <text x="220" y="87">Start · {t.r} red and {t.b} blue</text>
    {[t.afterR,t.afterB].map((d,i)=>{
      const r=i?t.r:t.countR;
      return <g key={i} transform={"translate(0 "+(128+82*i)+")"}>
        <text x="99">After {i?"blue":"red"}</text>
        <text x="289" data-left={d}>{r} R and {d-r} B · total {d}</text>
        <rect x="48" y="15" width={344*r/d} height="23" fill={copper}/>
        <rect x={48+344*r/d} y="15" width={344*(d-r)/d} height="23" fill={jade}/>
      </g>;
    })}
    <text x="220" y="282">Red second · {p(t.second,t.den)}</text>
    <text x="220" y="314">Different colours · {p(t.different,t.den)}</text>
  </>;
}
function Stop({t}:{t:Trial}){
  return <>
    <text x="220" y="56">Initial bag · {t.r} red and {t.b} blue</text>
    {t.endings.map((v,i)=>{
      const h=115*v/Math.max(...t.endings);
      return <g key={i} transform={"translate("+(55+i*66)+" 0)"}>
        <rect data-end={v} x="-22" y={221-h} width="44" height={h} fill={i===t.at-2?copper:jade} opacity={i<=t.at-2?1:.36}/>
        <text y={211-h}>{v}</text>
        <text y="249">{i+2}</text>
        {i===t.at-2&&<path d="M-20 255H20" stroke={copper} strokeWidth="3"/>}
      </g>;
    })}
    <path d="M27 221H413" className={s.axis}/>
    <text x="220" y="285">At {t.at} · {p(t.exact,t.positions)}</text>
    <text x="220" y="315">By {t.at} · {p(t.by,t.positions)}</text>
  </>;
}
export default function S1ChangingSamplesLab({model,values,change}:ActivityProps<S1ChangingSamplesModel>){
  const t=changingSamplesTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],[,first,last],[,min,max]]=s1ChangingSamplesLabs[model].fields;
  const note=t.pair?"R denotes red and B blue. The first factor counts first choices. The second counts the available tokens of the required colour.":
    t.subset?"The four bars count unordered sets of three different tokens. The frame selects the event, including a possible count of zero.":
    t.transfer?"The dashed ring marks the arrival in bag B. Each token in B now has the same chance of being sent back. R and B on tokens stand for red and blue.":
    t.selective?"The left part of each bar is the fraction red before draw two. Use the group counts above each bar to compare the branches.":
    "Each bar counts colour orders with the second red in that position. The underlined position is selected. Include all earlier bars for the cumulative chance.";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption} lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.pair?<Orders t={t}/>:t.subset?<Subsets t={t}/>:t.transfer?<Transfer t={t}/>:t.selective?<ReturnRule t={t}/>:<Stop t={t}/>}
    </RailPlot>
    <p>{note}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?first:k+1)}>{t.transfer?"Change bag B":"Change blue"}</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.pair?"Next event":t.subset?"Next count":t.transfer?"Switch transfer":
        t.selective?"Next rule":"Next position"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{t.hint}</p>}
    {view===2&&<><p><LessonFormula tex={t.formula}/></p><p data-sample-report>{t.report}</p></>}
  </div>;
}
