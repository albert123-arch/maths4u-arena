import type {ActivityProps} from "@/lib/public-activities";
import {crossingTrial,p1CrossingsLabs,type P1CrossingsModel} from "@/lib/public-p1-crossings-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

function Graph({d}:{d:ReturnType<typeof crossingTrial>}){
  const {edge:n,high:h,difference,curve,line,gap,restrict,focus,left,step}=d;
  const X=(x:number)=>150+140*x/n,Y=(y:number)=>128-120*y/h;
  const at=(x:number,y:number)=>X(x)+" "+Y(y);
  const f=difference?gap:curve,second=difference?()=>0:line;
  const control=2*f(0)-(f(-n)+f(n))/2;
  const segment=(a:number,b:number)=>"M"+at(a,line(a))+"L"+at(b,line(b));
  const tick=Math.max(1,Math.ceil(h/8));
  return <>
    <svg x="70" y="55" width="300" height="256" viewBox="0 0 300 256" overflow="hidden">
      {Array.from({length:2*n+1},(_,i)=><path key={i} className={s.grid} d={"M"+X(i-n)+" 0V256"}/>)}
      {Array.from({length:2*Math.floor(h/tick)+1},(_,i)=><path key={i} className={s.grid} d={"M0 "+Y((i-Math.floor(h/tick))*tick)+"H300"}/>)}
      <path className={s.axis} d="M0 128H299l-6 -5m6 5l-6 5M150 256V1l-5 6m5 -6l5 6"/>
      <path className={s.line} data-difference={difference} d={"M"+at(-n,f(-n))+"Q"+at(0,control)+" "+at(n,f(n))}/>
      {!difference&&<path className={s.other} d={segment(-n,n)} opacity={restrict ? .35 : 1}/>}
      {restrict?<g>
        <path data-segment stroke={copper} strokeWidth="4" d={segment(left,step)}/>
        <circle cx={X(left)} cy={Y(line(left))} r="5" fill={copper}/>
        <circle data-inclusive={!!d.j} cx={X(step)} cy={Y(line(step))} r="7" fill={d.j?copper:paper} stroke={copper} strokeWidth="3"/>
      </g>:<g>
        <path data-gap className={s.guide} d={"M"+X(focus)+" 0V256"}/>
        <path stroke="currentColor" strokeWidth="4" d={"M"+at(focus,f(focus))+"V"+Y(second(focus))}/>
        <circle className={s.partner} cx={X(focus)} cy={Y(f(focus))} r="5"/>
        <circle className={s.point} cx={X(focus)} cy={Y(second(focus))} r="5"/>
      </g>}
      {d.solutions.map(({x,y,active})=><circle key={x} data-active={active}
        cx={X(x)} cy={Y(difference?0:y)} r={active?6:4} stroke={active?paper:copper}
        strokeWidth="2" fill={active?"currentColor":paper}/>)}
    </svg>
    <text x="220" y="45">y</text><text x="390" y="189">x</text>
    <text x="36" y="68">{h}</text><text x="36" y="307">{-h}</text>
    <text x="80" y="329">{-n}</text><text x="360" y="329">{n}</text>
  </>;
}

export default function P1CrossingsLab({model,values,change}:ActivityProps<P1CrossingsModel>){
  const d=crossingTrial(model,values),{step,i,j,view}=d;
  const [[,lo,hi],[,a,b]]=p1CrossingsLabs[model].fields;
  return <div className={s.lab}>
    <p><span style={{color:jade}}><LessonFormula tex={d.curveTex}/></span>{" · "}
      <span style={{color:copper}}><LessonFormula tex={d.lineTex}/></span></p>
    <RailPlot title={d.difference?"Curve minus line":d.title} desc={d.title+". "+d.caption+". "+d.report}
      caption={d.caption} lo={lo} hi={hi} probe={step} move={v=>change(0,v)} formatTick={t=>d.move?t/4:d.sample?t/2:t}>
      <Graph d={d}/>
    </RailPlot>
    {d.difference?<p>Difference <LessonFormula tex={d.gapTex}/></p>:
      <p>{d.restrict?"Solid segment · hollow points excluded":"Solid curve · dashed line · vertical gap"}</p>}
    <div>
      <button type="button" onClick={()=>change(1,i===b?a:i+1)}>Next pair</button>
      <button type="button" onClick={()=>change(2,1-j)}>{d.restrict?j?"Exclude end":"Include end":j?"Both graphs":"Difference graph"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{d.hint}</p>}
    {view===2&&<>
      <p data-crossings-report>{d.report}</p>
      {d.active>0&&<p>Common points on the original graphs</p>}
      {d.solutions.filter(p=>p.active).map(p=><p key={p.x}><LessonFormula tex={p.tex}/></p>)}
    </>}
  </div>;
}
