import type {ActivityProps} from "@/lib/public-activities";
import {selectionsTrial,s1SelectionsLabs,type S1SelectionsModel} from "@/lib/public-s1-selections-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof selectionsTrial>;
function Candidates({total,take,level,label,posts=0}:{total:number;take:number;level:number;label:string;posts?:number}){
  return <g transform={"translate(0 "+level+")"}>
    <text x="220" y="-34">{label}</text>
    {Array.from({length:total},(_,i)=><g key={i} transform={"translate("+(220+38*(i-(total-1)/2))+" 0)"}>
      <circle data-member={i<take} r="15" stroke={i<posts&&i<take?copper:jade} strokeWidth={i<posts&&i<take?4:1.5}
        fill={i<take?jade:"none"} fillOpacity=".22"/>
      <text y="6">{i<take&&i<posts?["C","D"][i]:i+1}</text>
    </g>)}
  </g>;
}
function Roles({t}:{t:Trial}){
  return <>
    <Candidates total={t.n} take={t.size} posts={t.seats} level={99} label={t.n+" candidates · "+t.seats+" named posts"}/>
    <text x="220" y="161">Selected {t.size} · left out {t.n-t.size}</text>
    <text x="220" y="204">Possible teams · {t.subsets}</text>
    <text x="220" y="250">{t.labels?"Assignments per team · "+t.labels:"Too few members to fill the posts"}</text>
    <text x="220" y="303">Total · {t.plans}</text>
  </>;
}
function Split({t}:{t:Trial}){
  return <>
    <Candidates total={t.a} take={t.x} level={92} label={"Pool A · choose "+t.x+" of "+t.a}/>
    <Candidates total={t.b} take={t.y} level={184} label={t.y<0?"Team size exceeded":"Pool B · choose "+t.y+" of "+t.b}/>
    <text x="220" y="253">Team size · {t.size}</text>
    <text x="220" y="305">{t.accepted?t.ca+" × "+t.cb+" = "+t.accepted+" teams":"Impossible composition"}</text>
  </>;
}
function Composition({t}:{t:Trial}){
  const Y=(x:number)=>232-136*x/Math.max(...t.terms.map(u=>u.count));
  return <>
    <text x="220" y="54">Pool A {t.a} · pool B {t.b} · team size {t.size}</text>
    {t.terms.map(({x,count,keep})=><g key={x} transform={"translate("+(220+(x-t.size/2)*65)+" 0)"}>
      <rect data-term={keep} x="-23" y={Y(count)} width="46" height={232-Y(count)}
        fill={keep?jade:copper} opacity={keep?1:.32}/>
      <text y={Y(count)-10}>{count}</text><text y="259">{x}</text>
    </g>)}
    <path d="M25 232H415" className={s.axis}/>
    <text x="220" y="289">Members from A</text>
    <text x="220" y="318">Accepted {t.accepted} · excluded {t.excluded}</text>
  </>;
}
function Members({t}:{t:Trial}){
  return <>
    <text x="220" y="58">{t.n} candidates · team size {t.size}</text>
    <text x="220" y="100">Named members</text>
    {t.cases.map((n,i)=><g key={i} transform={"translate(0 "+(142+54*i)+")"}>
      <rect data-selected={t.active.includes(i)} x="34" y="-25" width="372" height="44" fill={jade}
        fillOpacity={t.active.includes(i) ? .2 : .035} stroke={t.active.includes(i)?jade:"none"} strokeWidth="2"/>
      <text x="120" y="3">{["Neither","Exactly one","Both"][i]}</text>
      <text x="260" y="3">{t.step===6&&i===1?"A only":["–","A or B","A and B"][i]}</text>
      <text x="360" y="3">{t.step===6&&i===1?n/2:n}</text>
    </g>)}
    <text x="220" y="308">Accepted · {t.memberCount} of {t.subsets}</text>
  </>;
}
function Copies({t}:{t:Trial}){
  return <>
    <text x="220" y="55">Pool A {t.a} · pool B {t.b} · team size {t.size}</text>
    <text x="220" y="92">{t.factor?t.x+" from A and "+t.y+" from B":"Choose a mixed team"}</text>
    {t.factor>0&&Array.from({length:t.x},(_,i)=>
      <g key={i} transform={"translate(0 "+(164+29*(i-(t.x-1)/2))+")"}>
        {Array.from({length:t.y},(_,j)=><rect key={j} data-start x={205+(j-(t.y-1)/2)*49} y="-11"
          width="30" height="22" stroke={jade} strokeWidth="2" fill={jade} fillOpacity=".18"/>)}
      </g>)}
    <text x="220" y="243">Possible starting pairs · {t.factor}</text>
    <text x="220" y="282">Mixed teams · {t.accepted}</text>
    <text x="220" y="315">{t.uniform?"Uniform":"Variable"} multiplier · {t.constructions} builds</text>
  </>;
}
export default function S1SelectionsLab({model,values,change}:ActivityProps<S1SelectionsModel>){
  const t=selectionsTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],[,first,last],[,min,max]]=s1SelectionsLabs[model].fields;
  const note=t.roles?"A sample team is shaded. C and D indicate chair and deputy. Each post must go to a different member.":
    t.split?"The shaded circles show one way to meet the requested counts, up to the available supply.":
    t.tail?"Bar labels count teams with each number of members from A. Solid bars are included in the total.":
    t.named?"The highlighted rows give the allowed membership cases for candidates A and B.":
    "Each box is one possible initial pair within the same team. Rows represent members from A and columns represent members from B.";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption} lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.roles?<Roles t={t}/>:t.split?<Split t={t}/>:t.tail?<Composition t={t}/>:t.named?<Members t={t}/>:<Copies t={t}/>}
    </RailPlot>
    <p>{note}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?first:k+1)}>{t.roles?"Change candidates":"Change size"}</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.roles?"Next post rule":t.named?"Change candidates":t.tail?"Next rule":"Next pool"}</button>
      {t.tail&&c<6&&<button type="button" onClick={()=>change(2,c+(t.upper?1:-1))}>{t.upper?"Use at most":"Use at least"}</button>}
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<>
      <p>{t.hint}</p>
      {t.copies&&<table>
        <caption>All mixed compositions</caption>
        <thead><tr><th scope="col">A</th><th scope="col">B</th><th scope="col">Teams</th><th scope="col">Copies each</th></tr></thead>
        <tbody>{t.eligible.map(u=><tr key={u.x}><td>{u.x}</td><td>{u.y}</td><td>{u.count}</td><td>{u.weight}</td></tr>)}</tbody>
      </table>}
    </>}
    {view===2&&<><p><LessonFormula tex={t.formula}/></p><p data-selections-report>{t.report}</p></>}
  </div>;
}
