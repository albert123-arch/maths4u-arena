import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {lineTrial,p1TangentLinesLabs,type P1TangentLinesModel} from "@/lib/public-p1-tangent-lines-tools";
import {decimal as f} from "@/lib/public-am-derived-function-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,jade,copper} from "./am-vector-plane";
import {CalculusPlot} from "./am-calculus-plot";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof lineTrial>;
function Contact({t}:{t:Extract<Trial,{kind:"contact"}>}){
  const id=useId(),{x,y,m,normal,shown}=t;
  const X=(v:number)=>220+38*(v-x),Y=(v:number)=>167-38*(v-y);
  const line=(h:number,g:number|null)=>{
    const len=g===null?1:Math.hypot(1,g),u=g===null?0:214/len,v=g===null?214:g*u;
    return "M"+(220-u)+" "+(Y(h)+v)+"l"+(2*u)+" "+(-2*v);
  };
  const path=Array.from({length:321},(_,i)=>{
    const u=x+(i-160)/40;
    return (i?"L":"M")+X(u).toFixed(2)+" "+Y(t.f.value(u)).toFixed(2);
  }).join("");
  const direction=["Normal","Tangent direction","Reflected normal"][t.control];
  return <>
    <defs><clipPath id={id}><rect x="68" y="55" width="304" height="224"/></clipPath></defs>
    {[-2,0,2].map(d=><g key={d}>
      <text x={X(x+d)} y="302">{f(x+d)}</text>
      <text x="56" y={Y(y+d)+5} textAnchor="end">{f(y+d)}</text>
    </g>)}
    <g clipPath={"url(#"+id+")"}>
      {Array.from({length:9},(_,i)=>i-4).map(d=><path key={d} className={s.grid} d={"M"+X(x+d)+" 55V279M68 "+Y(y+d)+"H372"}/>)}
      <path className={s.line} d={path}/>
      <path className={s.axis} d={line(y,m)}/>
      <path className={s.other} d={line(t.predicted,shown)}/>
      {normal&&t.valid&&<path data-angle className={s.axis} d="M17 0v17h-17"
        transform={"translate(220 167) rotate("+(-Math.atan(m)*180/Math.PI)+")"}/>}
      {!normal&&!t.valid&&<path data-gap className={s.span} d={"M220 167V"+Y(t.predicted)}/>}
      <circle className={s.point} cx="220" cy="167" r="6"/>
    </g>
    <text x="220" y="325">{normal?direction+" · "+(t.valid?"right angle":"try again"):"Slope "+f(m)+" · offset "+f(t.control)}</text>
  </>;
}
function Search({t}:{t:Extract<Trial,{kind:"search"}>}){
  const roots=t.roots??[],radius=Math.ceil(Math.max(4,...roots.map(Math.abs)))+1;
  const limit=Math.max(5,Math.abs(t.goal)+3,Math.abs(t.score)+1);
  return <>
    <CalculusPlot top={65} bottom={235} radius={radius} limit={limit}
      name={t.outside?"Tangent height at "+f(t.h):"Derivative"}
      lines={[{value:t.trace.value,style:"curve"},{value:()=>t.goal,style:"chord"}]}
      points={[{x:t.x,y:t.score,guide:true},...roots.map(x=>({x,y:t.goal}))]}/>
    <text x="220" y="283">Target {f(t.goal)} · trial {f(t.score)}</text>
    <text x="220" y="314">{t.solution}</text>
  </>;
}
function Fit({t}:{t:Extract<Trial,{kind:"recover"}>}){
  return <>
    <text x="220" y="59">At x = {f(t.x)} · fixed b = {f(t.weight)}</text>
    {["Height","Gradient"].map((name,i)=>{
      const actual=i?t.m:t.y,wanted=i?t.target:t.height,ok=actual===wanted;
      const factor=154/Math.max(1,Math.abs(actual),Math.abs(wanted));
      return <g key={name} transform={"translate(220 "+(119+103*i)+")"}>
        <text y="-25">{name} {f(actual)} · required {f(wanted)}</text>
        <path className={s.axis} d="M-175 0H175M0 -8V8"/>
        <circle cx={wanted*factor} r="12" stroke={ok?jade:copper} strokeWidth="3" fill="none"/>
        <circle data-fit={ok} cx={actual*factor} className={s.dot} r="6"/>
        <text y="36">{ok?"Matched":"Change "+(i?"the slope":"the height")}</text>
      </g>;
    })}
    <text x="220" y="307">{t.match?"Both conditions hold":t.cases+" for these conditions"}</text>
  </>;
}
export default function P1TangentLinesLab({model,values,change}:ActivityProps<P1TangentLinesModel>){
  const t=lineTrial(model,values),{step,k,control,view}=t;
  const [[,lo,hi],[,,last],[,low,max]]=p1TangentLinesLabs[model].fields;
  const action=t.kind==="contact"?t.normal?"Next direction":control?"Remove shift":"Shift up":
    t.kind==="recover"?"Next constant":t.outside?"Next height":"Next input";
  const next=t.kind==="contact"&&!t.normal?control?0:1:control===max?low:control+1;
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.kind==="contact"?<Contact t={t}/>:t.kind==="search"?<Search t={t}/>:<Fit t={t}/>}
    </RailPlot>
    <p>{t.kind==="search"?"The dashed line marks the target. The trial dot follows the test graph. Inputs are shown to at most eight decimal places.":
      t.kind==="recover"?"Aim each solid dot at its target ring. The two scales adjust independently.":
        "The grid follows the contact on equal scales. The solid straight line is tangent. The dashed line is your test."}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?1:k+1)}>Next case</button>
      <button type="button" onClick={()=>change(2,next)}>{action}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{t.hint}</p>}
    {view===2&&<>
      <p><LessonFormula tex={t.formula}/></p>
      <p data-contact-report>{t.report}</p>
    </>}
  </div>;
}
