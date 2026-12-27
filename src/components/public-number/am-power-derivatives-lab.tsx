import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {amPowerDerivativesLabs,powerTrial,type AmPowerDerivativesModel} from "@/lib/public-am-power-derivatives-tools";
import {decimal} from "@/lib/public-am-derived-function-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof powerTrial>;
function PowerGraph({d}:{d:Extract<Trial,{kind:"graph"}>}){
  const id=useId(),r=d.q===1?5:10;
  const x=(t:number)=>220+152*t/r;
  const span=Math.max(2,Math.ceil(1.3*Math.max(d.a,Math.abs(d.y??0))));
  const y=(t:number)=>174-116*t/span;
  function branch(side:number){
    const start=d.p<0 ? .02 : 0;
    const coords=Array.from({length:181},(_,i)=>{
      const u=side*(start+(r-start)*(i/180)**2),v=d.read(u).y;
      return v===null?"":(i?"L":"M")+x(u).toFixed(2)+" "+y(Math.max(-3*span,Math.min(3*span,v))).toFixed(2);
    });
    return coords.join("");
  }
  const tangent=d.view===2&&d.m!==null&&d.y!==null?
    "M68 "+y(d.y+d.m*(-r-d.x))+"L372 "+y(d.y+d.m*(r-d.x)):null;
  return <>
    <defs><clipPath id={id}><rect x="68" y="58" width="304" height="232"/></clipPath></defs>
    <path className={s.grid} d="M68 58H372V290H68Z"/>
    <path className={s.axis} d="M68 174H372M220 58V290"/>
    {Array.from({length:2*r-1},(_,i)=>i-r+1).map(t=><path key={t} className={s.grid} d={"M"+x(t)+" 58V290"}/>)}
    <text x="220" y="48">y</text><text x="396" y="180">x</text>
    <text x="59" y="64" textAnchor="end">{span}</text>
    <text x="59" y="296" textAnchor="end">−{span}</text>
    <text x="68" y="315" textAnchor="start">−{r}</text><text x="220" y="315">0</text>
    <text x="372" y="315" textAnchor="end">{r}</text>
    <g clipPath={"url(#"+id+")"}>
      {[1,-1].map(sign=>sign<0&&d.q%2===0?null:<path key={sign} data-branch={sign} d={branch(sign)} className={s.line}/>)}
      {tangent&&<path d={tangent} className={s.other} data-tangent/>}
      {d.y!==null&&<circle cx={x(d.x)} cy={y(d.y)} r="6" className={s.point} data-input/>}
    </g>
  </>;
}

function RuleDiagram({d}:{d:Exclude<Trial,{kind:"graph"}>}){
  if(d.kind==="rule")return <>
    {["Coefficient","Exponent"].map((label,i)=>{
      const x=125+190*i;
      return <g key={label}>
        <text x={x} y="66">{label}</text>
        <rect x={x-67} width="134" y="82" height="55" rx="10" className={s.line}/>
        <text x={x} y="116">{decimal(i?d.p:d.a)}</text>
        <text x={x} y="178">{i?"Subtract 1":"Multiply by "+d.p}</text>
        <path className={s.axis} d={"M"+x+" 198v33m-7 -7l7 7 7 -7"}/>
        <rect x={x-67} width="134" y="252" height="55" rx="10" className={s.other}/>
        <text x={x} y="286">{d.view?i?d.index:d.factor:"?"}</text>
      </g>;
    })}
  </>;
  if(d.kind==="match"){
    const scale=150/Math.max(1,Math.abs(d.m),Math.abs(d.target));
    return <>
      <text x="220" y="77">Input {decimal(d.x)} · target {decimal(d.target)}</text>
      <path className={s.axis} d="M48 173H392M220 142V204"/>
      <text x="220" y="234">0</text>
      <circle cx={220+scale*d.target} cy="173" r="13" className={s.line} data-target/>
      <circle cx={220+scale*d.m} cy="173" r="7" className={s.point} data-gradient/>
      <text x="220" y="292">Your gradient {decimal(d.m)}</text>
    </>;
  }
  const scale=115/Math.max(1,...d.parts.map(Math.abs));
  return <>
    <path className={s.axis} d="M239 52V287"/>
    {d.parts.map((p,i)=><g key={i}>
      <text x="99" y={82+i*61} textAnchor="end">{["Cubic","Square","Linear","Constant"][i]}</text>
      <path d={"M239 "+(76+i*61)+"h"+scale*p} stroke={p>=0?"var(--jade)":"var(--copper)"} strokeWidth="16"/>
      <circle className={s.dot} cx={239+p*scale} cy={76+i*61} r="4"/>
      <text x="400" y={82+i*61}>{d.view?decimal(p):"?"}</text>
    </g>)}
    <text x="239" y="312">0</text>
  </>;
}

export default function AmPowerDerivativesLab({model,values:v,change}:ActivityProps<AmPowerDerivativesModel>){
  const d=powerTrial(model,v),[label,lo,hi]=amPowerDerivativesLabs[model].fields[d.control];
  const rule=d.kind==="graph"||d.kind==="rule"?d.rule:d.kind==="match"?d.formula:null;
  return <div className={s.lab}>
    <RailPlot title={d.title} desc={d.title+" · "+(d.view===2?d.report:d.guide)}
      lo={lo} hi={hi} probe={v[d.control]} move={n=>change(d.control,n)}
      caption={label+" = "+decimal(v[d.control])+(d.kind==="rule"?" · x = "+decimal(d.x):"")}>
      {d.kind==="graph"?<PowerGraph d={d}/>:<RuleDiagram d={d}/>}
    </RailPlot>
    {rule!==null&&<p><LessonFormula tex={"y="+rule}/></p>}
    <div>
      {d.kind==="graph"&&<button type="button" onClick={()=>change(0,-d.x)}>Reflect input</button>}
      {d.kind==="sum"?<button type="button" onClick={()=>change(4,v[4]>=6?-6:v[4]+1)}>Change constant</button>:
        <button type="button" onClick={()=>change(2,v[2]%amPowerDerivativesLabs[model].fields[2][2]+1)}>Next power</button>}
    </div>
    <Modes view={d.view} choose={n=>change(v.length-1,n)}/>
    <p>{d.guide}</p>
    {d.view>0&&<p><LessonFormula tex={d.kind==="match"?"m="+(d.gain===0?"0":d.gain===1?"a":d.gain===-1?"-a":d.gain+"a"):"\\frac{\\mathrm d y}{\\mathrm d x}="+d.formula}/></p>}
    {d.view===2&&<p data-power-rule>{d.report}</p>}
  </div>;
}
