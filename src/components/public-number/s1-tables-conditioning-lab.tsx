import type {ActivityProps} from "@/lib/public-activities";
import {probabilityLabel as p} from "@/lib/public-s1-sample-spaces-tools";
import {tablesConditioningTrial,s1TablesConditioningLabs,type S1TablesConditioningModel} from "@/lib/public-s1-tables-conditioning-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof tablesConditioningTrial>;
const names=["Both","A only","B only","Neither"];
const signed=(v:number,n:number)=>(v<0?"−":"")+p(Math.abs(v),n);
function Margins({t}:{t:Trial}){
  return <>
    <text x="220" y="55">Total {t.n} · A {t.a} · B {t.b}</text>
    {t.cells.map((v,i)=><g key={i} transform={"translate("+(127+186*(i%2))+" "+(116+89*Math.floor(i/2))+")"}>
      <rect data-region={t.pick.includes(i)} x="-88" y="-40" width="176" height="80" fill={jade} fillOpacity={t.pick.includes(i) ? .18 : .01}
        stroke={t.pick.includes(i)?jade:"currentColor"} strokeWidth={t.pick.includes(i)?3:1}/>
      <text y="-14">{names[i]}</text>
      <text y="10">{v}</text>
      <rect x={-2.4*v} y="20" width={4.8*v} height="9" fill={t.pick.includes(i)?jade:copper}/>
    </g>)}
    <text x="220" y="283">{t.event} · {t.selected} of {t.n}</text>
    <text x="220" y="314">Probability · {p(t.selected,t.n)}</text>
  </>;
}
function Given({t}:{t:Trial}){
  return <>
    <text x="220" y="55">Population · {t.n}</text>
    {t.cells.map((v,i)=><g key={i} transform={"translate(0 "+(98+44*i)+")"}>
      <text x="65" y="6">{names[i]}</text>
      <rect data-group={t.group.includes(i)} x="128" y="-13" height="26" width={v*219/Math.max(...t.cells)}
        stroke={t.group.includes(i)?jade:"currentColor"} strokeWidth="2" strokeDasharray={t.group.includes(i)?undefined:"3 5"}
        fill={i===t.favourable?jade:"none"}/>
      <text x="385" y="6">{v}</text>
    </g>)}
    <text x="220" y="277">Group size · {t.denom}</text>
    <text x="220" y="311">{t.denom?"Within group · "+t.num+" of "+t.denom+" = "+p(t.num,t.denom):"Empty group · not defined"}</text>
  </>;
}
function Rates({t}:{t:Trial}){
  const row=t.reverseRates?"B":"A",event=t.reverseRates?"A":"B";
  const ref=121+204*t.common/t.n;
  return <>
    <text x="220" y="56">Proportion in {event} by group</text>
    {[...t.margins,t.n].map((d,i)=>{
      const v=i===2?t.common:t.positive[i];
      return <g key={i} transform={"translate(0 "+(102+56*i)+")"}>
        <text x="63" y="6">{[row,"Not "+row,"All"][i]}</text>
        <rect x="121" y="-15" width="204" height="30" fill="none" stroke="currentColor"/>
        <rect data-rate={p(v,d)} x="121" y="-15" width={204*v/d} height="30" fill={jade} opacity=".7"/>
        <text x="380" y="6">{p(v,d)}</text>
      </g>;
    })}
    <path d={"M"+ref+" 76V239"} stroke={copper} strokeWidth="4" strokeDasharray="6 4"/>
    <text x="220" y="277">Both for independence · {t.required}</text>
    <text x="220" y="313">{t.independent?"Exact agreement":"Different rates"}</text>
  </>;
}
function Reverse({t}:{t:Trial}){
  return <>
    <text x="220" y="56">B given A · {t.bRate}</text>
    <rect x="57" y="77" width="326" height="42" rx="6" fill={jade} fillOpacity=".14" stroke={jade} strokeWidth="2"/>
    <text x="220" y="104">Both · {t.priorLabel} × {t.bRate} = {p(t.x,t.n)}</text>
    <path d="M220 119v29m-6 -8l6 8l6 -8" className={s.axis}/>
    <text x="220" y="176">B · {p(t.x,t.n)} ÷ {t.aRate} = {p(t.b,t.n)}</text>
    <text x="220" y="212">A given B · {t.aRate}</text>
    <path d="M57 239H383" className={s.grid}/>
    <text x="220" y="272">Neither · {signed(t.cells[3],t.n)}</text>
    <text x="220" y="310" data-possible={t.possible}>{t.possible?"Valid table":"Impossible · negative remainder"}</text>
  </>;
}
function Diagonal({t}:{t:Trial}){
  return <>
    <text x="220" y="55">Total with this trial count · {t.n}</text>
    <path d="M105 102L335 216" stroke={jade} strokeWidth="5"/>
    <path d="M105 216L335 102" stroke={copper} strokeWidth="5" strokeDasharray="7 5"/>
    {t.cells.map((v,i)=><g key={i} transform={"translate("+(105+230*(i%2))+" "+(102+114*Math.floor(i/2))+")"}>
      <rect x="-68" y="-33" width="136" height="66" rx="7" style={{fill:"var(--page)"}} stroke={i===0||i===3?jade:copper} strokeWidth="2"/>
      <text y="-6">{names[i]}</text>
      <text y="20">{i===0?"x = ":""}{v}</text>
    </g>)}
    <text x="220" y="282">Products · {t.pair} and {t.target}</text>
    <text x="220" y="316" data-equal={t.independent}>{t.independent?"Independent":"Dependent"}</text>
  </>;
}
function Counts({t}:{t:Trial}){
  return <table>
    <caption>{t.reverse?"Implied probabilities":"Frequency table"}</caption>
    <thead><tr><th scope="col">Group</th><th scope="col">B</th><th scope="col">Not B</th><th scope="col">Total</th></tr></thead>
    <tbody>{t.matrix.map((row,i)=><tr key={i}>
      <th scope="row">{["A","Not A","Total"][i]}</th>
      {row.map((v,j)=><td key={j}>{t.reverse?signed(v,t.n):v}</td>)}
    </tr>)}</tbody>
  </table>;
}
export default function S1TablesConditioningLab({model,values,change}:ActivityProps<S1TablesConditioningModel>){
  const t=tablesConditioningTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],[,first,last],[,min,max]]=s1TablesConditioningLabs[model].fields;
  const note=t.repair?"The shaded cells belong to the selected event. The bars show how their counts change while the margins stay fixed.":
    t.given?"Solid outlines mark the group used as denominator. The filled bar is the favourable part. Dashed bars are outside the group.":
    t.balance?"All bars use a scale from zero to one. The dashed line marks the rate in the whole population.":
    t.reverse?"Multiply in the forward direction and divide in the reverse direction. Check the implied probabilities in every cell.":
    "Multiply the two counts on each diagonal. The trial count belongs in the top left, so the grand total changes too.";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption} lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.repair?<Margins t={t}/>:t.given?<Given t={t}/>:t.balance?<Rates t={t}/>:t.reverse?<Reverse t={t}/>:<Diagonal t={t}/>}
    </RailPlot>
    <p>{note}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?first:k+1)}>{t.given?"Next population":t.reverse?"Change B given A":
        t.missing?"Change other pair":"Next margins"}</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.repair?"Next event":t.given?"Change overlap":t.balance?"Swap groups":
        t.reverse?"Change A given B":"Change neither"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<><Counts t={t}/><p>{t.hint}</p></>}
    {view===2&&<><p><LessonFormula tex={t.formula}/></p><p data-tables-report>{t.report}</p></>}
  </div>;
}
