import type {ActivityProps} from "@/lib/public-activities";
import {branchTrial,branchValue,p1BranchesLabs,type P1BranchesModel} from "@/lib/public-p1-branches-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof branchTrial>;
function Cut({d}:{d:Extract<Trial,{kind:"curve"}>}){
  const X=(x:number)=>180+30*x,Y=(y:number)=>165-13*y;
  const path=(lo:number,hi:number)=>Array.from({length:241},(_,n)=>{
    const t=lo+(hi-lo)*n/240;
    return (n?"L":"M")+X(t)+" "+Y(d.fn(t));
  }).join("");
  return <>
    <svg x="40" y="43" width="360" height="221" viewBox="0 0 360 221" overflow="hidden">
      {Array.from({length:13},(_,i)=><path key={i} d={"M"+i*30+" 0V221"} className={s.grid}/>)}
      {Array.from({length:17},(_,i)=><path key={i} d={"M0 "+Y(i-4)+"H360"} className={s.grid}/>)}
      <path d="M0 165H359l-6 -5m6 5l-6 5M180 221V1l-5 6m5 -6l5 6" className={s.axis}/>
      {d.side!==0&&<path d={path(d.side<0?d.h:-6,d.side<0?6:d.h)} className={s.guide} opacity=".35"/>}
      <path d={path(d.side>0?d.h:-6,d.side<0?d.h:6)} className={s.line}/>
      <path className={s.other} d={"M0 "+Y(d.y)+"H360"}/>
      {d.hits.map((x,i)=><circle key={i} data-hit={x} cx={X(x)} cy={Y(d.y)} r="6" className={s.point}/>)}
    </svg>
    <text x="417" y="214">x</text><text x="201" y="53">y</text>
    <text x="220" y="298">{d.hits.length===0?"No intersection":"Inputs: "+d.hits.map(branchValue).join(" and ")}</text>
  </>;
}

function Limits({d}:{d:Extract<Trial,{kind:"interval"}>}){
  const X=(t:number)=>50+(t+2)*340/12;
  const start=d.dir>0?d.input.a:d.input.b,end=d.dir>0?d.input.b:d.input.a;
  return <>
    {[start,end].map((t,i)=><path key={i} className={s.guide} opacity=".5"
      d={"M"+X(t)+" 112L"+X(i?d.range.b:d.range.a)+" 231"}/>)}
    {d.x!==null&&<path d={"M"+X(d.x)+" 104L"+X(d.y)+" 238"} stroke={copper} strokeWidth="3"/>}
    {[d.input,d.range].map(({a,b,left,right},i)=>{
      const v=i?d.y:d.x;
      return <g key={i} transform={"translate(0 "+(i?238:104)+")"}>
        <text x="220" y={i?54:-46}>{i?"Domain of the inverse":"Domain of f"}</text>
        <path className={s.grid} d="M35 0H405"/>
        <path d={"M"+X(a)+" 0H"+X(b)} stroke={jade} strokeWidth="5"/>
        {[a,b].map((t,j)=><g key={j}>
          <circle cx={X(t)} cy="0" r="6" stroke={jade} strokeWidth="3" fill={(j?right:left)?jade:paper}/>
          <text x={X(t)} y={i?28:-15}>{t}</text>
        </g>)}
        {v!==null&&<path d={"M"+X(v)+(i?" -6l-7 -13h14Z":" 6l-7 13h14Z")} fill={copper}/>}
      </g>;
    })}
    <text x="220" y="318">{d.x===null?"Outside the inverse domain":"Recovered input: "+branchValue(d.x)}</text>
  </>;
}

function Path({d}:{d:Extract<Trial,{path:(number|null)[]}>}){
  const gap=d.path.length===4?78:103;
  return <>
    {d.path.map((v,i)=><g key={i} transform={"translate(220 "+(d.path.length===4?60+i*gap:72+i*gap)+")"}>
      {i>0&&<><path className={s.axis} d={"M0 "+(19-gap)+"V-20l-6 -6m6 6l6 -6"}/>
        <text x="104" y={6-gap/2}>{d.path[i-1]===null?"":d.steps[i-1]}</text></>}
      <rect x="-67" y="-18" width="134" height="36" rx="9" fill={v===null?copper:jade} opacity=".15"/>
      <text y="6">{v===null?(d.path[i-1]===null?"—":"Stop"):branchValue(v)}</text>
    </g>)}
    {d.kind==="back"&&<text x="220" y="317">{d.ok?"Original input recovered":"Outside this branch"}</text>}
  </>;
}

export default function P1BranchesLab({model,values,change}:ActivityProps<P1BranchesModel>){
  const d=branchTrial(model,values),{step,index,choice,view}=d;
  const [[,lo,hi],[,a,b],[,c,e]]=p1BranchesLabs[model].fields;
  return <div className={s.lab}>
    <p><LessonFormula tex={d.tex}/></p>
    {d.kind==="back"&&!d.ok&&<p>Testing the formula outside the chosen domain</p>}
    <RailPlot title={d.title} desc={d.title+". "+d.caption+". "+d.report} caption={d.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {d.kind==="curve"?<Cut d={d}/>:d.kind==="interval"?<Limits d={d}/>:<Path d={d}/>}
    </RailPlot>
    <div>
      <button type="button" onClick={()=>change(1,index===b?a:index+1)}>
        {d.kind==="interval"?"Next interval":d.kind==="fraction"?"Move input gap":d.kind==="back"||d.kind==="curve"&&d.quadratic?"Move axis":"Next rule"}
      </button>
      {d.kind==="curve"?["Left","Both","Right"].map((s,i)=>
        <button type="button" key={s} aria-pressed={choice===i-1} onClick={()=>change(2,i-1)}>{s}</button>):
        <button type="button" onClick={()=>change(2,choice===e?c:choice+1)}>
          {d.kind==="interval"?"Change endpoints":d.kind==="fraction"?"Move output gap":d.kind==="back"?"Switch branch":"Reverse path"}
        </button>}
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{d.hint}</p>}
    {view===2&&<>
      {"inverse" in d&&<p><LessonFormula tex={"f^{-1}(x)="+d.inverse}/></p>}
      <p data-branches-report>{d.report}</p>
    </>}
  </div>;
}
