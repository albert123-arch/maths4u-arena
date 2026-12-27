import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {mappingTrial,p1MappingsLabs,type P1MappingsModel} from "@/lib/public-p1-mappings-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof mappingTrial>;
function Arrows({d}:{d:Extract<Trial,{kind:"arrows"}>}){
  const id=useId();
  const Y=(i:number)=>83+56*i;
  return <>
    <defs><marker id={id} markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="12"
      refX="11" refY="6" orient="auto"><path d="M0 0L12 6 0 12Z" fill="currentColor"/></marker></defs>
    <text x="78" y="48">Inputs</text><text x="362" y="48">Outputs</text>
    {d.diagram.map((row,i)=>row.map(y=>{
      const active=d.reverse?y===d.step:i-2===d.step;
      return <path key={i+"-"+y} data-traced={active}
        d={"M103 "+Y(i)+"C190 "+Y(i)+" 250 "+Y(y)+" 336 "+Y(y)} markerEnd={"url(#"+id+")"}
        stroke={active?copper:"currentColor"} strokeWidth={active?4:2} fill="none" opacity={active?1:.5}/>;
    }))}
    {[d.inputs,d.outputs].map((list,col)=>list.map((v,i)=>{
      const selected=col===Number(d.reverse)?v===d.step:d.matches.includes(v);
      return <g key={col+"-"+i} transform={"translate("+(col?362:78)+" "+Y(i)+")"}>
        <circle r="21" fill={paper} stroke={selected?copper:jade} strokeWidth={selected?5:2}/>
        <text y="6">{v}</text>
      </g>;
    }))}
  </>;
}
function ImagePlot({d}:{d:Extract<Trial,{kind:"image"}>}){
  const {l,r,left,right}=d.interval;
  const X=(x:number)=>220+51*x,Y=(y:number)=>226-18*y;
  return <>
    {[-3,-2,-1,0,1,2,3].map(t=><g key={t}>
      <path className={s.grid} d={"M"+X(t)+" 54V280"}/>
      <text x={X(t)} y="309">{t}</text>
    </g>)}
    {[-3,0,3,6,9].map(t=><g key={t}>
      <path d={"M67 "+Y(t)+"H373"} className={s.grid}/>
      <text x="41" y={Y(t)+5}>{t}</text>
    </g>)}
    <path className={s.axis} d="M67 226H386M220 280V52"/>
    <text x="404" y="232">x</text><text x="241" y="53">y</text>
    <path className={s.line} d={Array.from({length:101},(_,i)=>{
      const x=l+(r-l)*i/100;
      return (i?"L":"M")+X(x)+" "+Y(d.f(x));
    }).join("")}/>
    {[l,r].map((x,i)=>{
      const included=i?right:left;
      return <circle data-closed={included} key={x} r="6" cx={X(x)} cy={Y(d.f(x))}
        fill={included?jade:paper} stroke={jade} strokeWidth="3"/>;
    })}
    {d.valid&&<>
      <path className={s.other} d={"M"+X(d.x)+" 280V"+Y(d.y)+"H67"}/>
      <circle className={s.point} data-image cx={X(d.x)} cy={Y(d.y)} r="7"/>
    </>}
  </>;
}

export default function P1MappingsLab({model,values,change}:ActivityProps<P1MappingsModel>){
  const d=mappingTrial(model,values),{index,step,view}=d;
  const [[,lo,hi],[,,count]]=p1MappingsLabs[model].fields;
  const chain=d.kind==="trace"&&d.chain;
  return <div className={s.lab}>
    {d.kind==="domain"&&<p><LessonFormula tex={"f(x)="+d.formula}/></p>}
    {d.kind==="image"&&<p><LessonFormula tex={"f(x)="+d.formula}/></p>}
    {d.kind==="trace"&&<p><LessonFormula tex={chain?"f(x)=2x+1,\\quad g(x)=x^2-3":"f(x)="+d.first.tex}/></p>}
    <RailPlot title={d.title} desc={d.title+". "+d.caption} caption={d.caption}
      lo={lo} hi={hi} probe={step} formatTick={v=>d.kind==="image"?v/2:v} move={v=>change(0,v)}>
      {d.kind==="arrows"?<Arrows d={d}/>:d.kind==="image"?<ImagePlot d={d}/>:d.kind==="domain"?
        d.tests.map((t,i)=><g key={i} transform={"translate(0 "+(83+92*i)+")"}>
          <rect x="26" y="-29" width="388" height="58" rx="10" fill={t.pass?jade:copper} opacity=".12"/>
          <text x="47" y="6" textAnchor="start">{t.name}</text>
          <text x="362" y="6">{t.pass?"Pass":"Fail"}</text>
        </g>):
        (chain?[d.x,d.middle,d.y]:[d.x,d.y]).map((v,i)=>{
          const y=chain?77+107*i:101+147*i;
          return <g key={i} transform={"translate(220 "+y+")"}>
            {i>0&&<path d={"M0 "+(chain?-80:-120)+"V-30l-6 -7m6 7l6 -7"} className={s.axis}/>}
            <rect x="-80" y="-24" width="160" height="48" rx="9" className={s.line}/>
            <text y="6">{v}</text>
            {i>0&&<text x="49" y="-48">{chain?d.order[2-i]:"f"}</text>}
          </g>;
        })}
    </RailPlot>
    <button type="button" onClick={()=>change(1,index%count+1)}>{chain?"Swap rules":"Next example"}</button>
    <Modes view={view} choose={v=>change(2,v)}/>
    {view>0&&<p>{d.hint}</p>}
    {view===2&&<>
      <p data-map-report>{d.report}</p>
      {d.kind==="arrows"&&d.valid&&<p>Range = {"{"+d.range.join(", ")+"}"}</p>}
    </>}
  </div>;
}
