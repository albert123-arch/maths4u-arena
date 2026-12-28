import type {ActivityProps} from "@/lib/public-activities";
import {allocationsTrial,s1AllocationsLabs,type S1AllocationsModel} from "@/lib/public-s1-allocations-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof allocationsTrial>;
function Allocation({t}:{t:Trial}){
  return <>
    <text x="220" y="55">{t.n} people · {t.swap?"remove labels":"two destinations"}</text>
    {t.sizes.map((count,i)=>{
      const equal=t.swap&&t.sizes.filter(x=>x===count).length>1;
      return <g key={i} data-group transform={"translate(0 "+(102+i*50)+")"}>
        <text x="84" y="6">{t.labelled?["East","West","Reserve"][i]:"Group "+(i+1)}</text>
        {count>0?Array.from({length:count},(_,j)=><circle key={j} cx={170+31*j} cy="0" r="11"
          fill={equal?copper:jade} fillOpacity=".23" stroke={equal?copper:jade} strokeWidth={equal?3:1.5}/>):
          <text x="247" y="6">{count===0?"None":"Too few people"}</text>}
        <text x="386" y="6">{count<0?"–":count}</text>
      </g>;
    })}
    <text x="220" y="261">{t.swap?"Labelled "+t.allocations+" · divide by "+t.divisor:
      t.w<0?"Short by "+(-t.w):"Choices · "+t.first+" × "+t.second}</text>
    <text x="220" y="309">{t.swap?"Divisions":"Allocations"} · {t.divisions}</text>
  </>;
}
function Anchor({t}:{t:Trial}){
  return <>
    <text x="220" y="55">Two {t.c?"named":"unnamed"} teams of {t.k}</text>
    {[0,1].map(i=><g key={i} transform={"translate(0 "+(110+79*i)+")"}>
      <text x="82" y="6">{i?"Other team":"A’s team"}</text>
      {Array.from({length:t.k},(_,j)=>{
        const person=i===0&&j===0?"A":i===0&&j===1&&t.step===1?"B":
          i===1&&j===0&&t.step>=2?"B":i===1&&j===1&&t.step===3?"C":"";
        return <g key={j} transform={"translate("+(179+53*j)+" 0)"}>
          <rect data-locked={!!person} x="-21" y="-23" width="42" height="46" stroke={person?copper:jade}
            fill={person?copper:jade} fillOpacity={person ? .25 : .04} strokeWidth="2"/>
          <text y="6">{person||"?"}</text>
        </g>;
      })}
    </g>)}
    <text x="220" y="257">Choose {t.take} of {t.pool} for A’s team</text>
    <text x="220" y="306">Total · {t.teams} × {t.mult} = {t.anchored}</text>
  </>;
}
function Seats({t}:{t:Trial}){
  return <>
    <text x="220" y="56">{t.seats?t.rows+" rows of "+t.cols+(t.step===6?" · two empty":" · all occupied"):t.vacancyRule}</text>
    {t.indices.map(i=>{
      const locked=t.seats&&i===0,eligible=t.seats&&t.partners[0].includes(i),empty=t.spaces&&t.vacant(i);
      return <g key={i} transform={"translate("+(220+(i%t.cols-(t.cols-1)/2)*81)+" "+(155+(Math.floor(i/t.cols)-(t.rows-1)/2)*55)+")"}>
        <rect x="-33" y="-22" width="66" height="44" data-partner={eligible} data-empty={empty} stroke={locked?copper:jade}
          fill={locked?copper:jade} strokeWidth={eligible||empty||locked?3:1} fillOpacity={eligible||empty||locked ? .2 : .025}/>
        <text y="6">{locked?"A":empty?"Free":eligible?"B":i+1}</text>
      </g>;
    })}
    <text x="220" y="271">{t.seats?"Ordered pairs · "+t.pairCount:
      t.example?"Vacancy patterns · "+t.locations:"Impossible vacancy pattern"}</text>
    <text x="220" y="313">Total · {t.seats?t.seatings:t.filled}</text>
  </>;
}
export default function S1AllocationsLab({model,values,change}:ActivityProps<S1AllocationsModel>){
  const t=allocationsTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],[,first,last],[,min,max]]=s1AllocationsLabs[model].fields;
  const note=t.labelled?"Each dot represents a requested place. Any people left over form one reserve group.":
    t.swap?"The heavy outlines identify groups of equal size. Only those groups can exchange labels without changing the division.":
    t.anchor?"Letters mark compulsory team memberships. Each question mark represents a place still to fill.":
    t.seats?"With A in seat 1, each B marks a possible seat for the same person. The total includes all starting seats for A.":
    "Seats are numbered from left to right in each row. Free marks the vacancies of one possible pattern when a pattern exists.";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption} lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.labelled||t.swap?<Allocation t={t}/>:t.anchor?<Anchor t={t}/>:<Seats t={t}/>}
    </RailPlot>
    <p>{note}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?first:k+1)}>{t.labelled?"Change pool":t.swap?"Second size":t.anchor?"Change size":"Change width"}</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.labelled?"West places":t.swap?"Third size":t.anchor?c?"Remove names":"Name teams":
        t.seats?"Change rows":"Next rule"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<>
      <p>{t.hint}</p>
      {t.seats&&<table>
        <caption>Choices for B by column of A</caption>
        <thead><tr><th scope="col">Column</th>{t.indices.slice(0,t.cols).map(i=><th key={i} scope="col">{i+1}</th>)}</tr></thead>
        <tbody><tr><th scope="row">Choices</th>{t.partners.slice(0,t.cols).map((ps,i)=><td key={i}>{ps.length}</td>)}</tr></tbody>
      </table>}
      {t.spaces&&<table>
        <caption>Vacancy patterns by row</caption>
        <thead><tr><th scope="col">Front</th><th scope="col">Back</th><th scope="col">Patterns</th></tr></thead>
        <tbody>{t.terms.map(u=><tr key={u.f}><td>{u.f}</td><td>{u.b}</td><td>{u.count}</td></tr>)}</tbody>
      </table>}
    </>}
    {view===2&&<><p><LessonFormula tex={t.formula}/></p><p data-allocations-report>{t.report}</p></>}
  </div>;
}
