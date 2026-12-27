import type {ActivityProps} from "@/lib/public-activities";
import {searchTrial,p1IntervalsLabs,type P1IntervalsModel} from "@/lib/public-p1-intervals-tools";
import {waveAngle,waveTrace,tangentCuts,type WavePoint} from "@/lib/public-am-amplitude-period-tools";
import {trigNames} from "@/lib/public-trig-graphs-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof searchTrial>;
function Plot({d}:{d:Trial}){
  const {fn,low,high,level,first,last,rad}=d;
  const X=(t:number)=>51+338*(t-low)/(high-low),x=(v:number)=>51+338*(v-d.lo)/(d.hi-d.lo);
  const limit=fn===2?2.1:1.31,Y=(v:number)=>145-76*v/limit;
  const points=(line:WavePoint[])=>line.map(([u,v])=>X(u).toFixed(2)+","+Y(v).toFixed(2)).join(" ");
  const curves=waveTrace(fn,1,1,0,low,high,limit);
  const poles=fn===2?tangentCuts(1,low,high):[];
  const t=(v:number)=>waveAngle(v,rad);
  return <>
    <text x="220" y="50">{d.both&&!d.j?trigNames[d.i]+" x = 0 or "+d.equation:d.equation}</text>
    <path d="M51 145H389" className={s.axis}/>
    {[low,high].map(u=><path key={u} className={s.guide} d={"M"+X(u)+" 67V221"}/>)}
    {low<0&&high>0&&<path d={"M"+X(0)+" 67V221"} className={s.axis}/>}
    {poles.map(u=><path data-asymptote key={u} d={"M"+X(u)+" 66V222"} className={s.other}/>)}
    {curves.map((line,k)=><polyline key={k} className={s.line} points={points(line)}/>)}
    <path d={"M51 "+Y(level)+"H389"} className={s.span}/>
    {d.inner.map(u=><circle key={u} data-root cx={X(u)} cy={Y(level)} r="5" className={s.point}/>)}
    {d.rejected.map(u=><circle key={u} data-rejected cx={X(u)} cy={Y(level)} r="6" stroke={copper} strokeWidth="2.5" fill={paper}/>)}
    <text x="58" y="245">{first?"[":"("}{t(low)}</text><text x="220" y="245">Input angle u</text><text x="382" y="245">{t(high)}{last?"]":")"}</text>
    <path className={s.axis} d="M51 276H389"/>
    {[d.lo,d.hi].map((v,k)=><circle key={v} cx={x(v)} cy="276" r="5" stroke="currentColor" strokeWidth="2" fill={(k?d.right:d.left)?"currentColor":paper}/>)}
    {d.roots.map(v=><circle key={v} data-x cx={x(v)} cy="276" r="5" className={s.point}/>)}
    {d.both&&!d.j&&d.extra.map(v=><circle data-extra key={v} cx={x(v)} cy="276" r="8" fill="none" stroke={jade} strokeWidth="3"/>)}
    <text x="58" y="307">{d.left?"[":"("}{t(d.lo)}</text><text x="220" y="307">Solutions in x</text><text x="382" y="307">{t(d.hi)}{d.right?"]":")"}</text>
  </>;
}
export default function P1IntervalsLab({model,values,change}:ActivityProps<P1IntervalsModel>){
  const d=searchTrial(model,values),{step,i,j,view}=d;
  const [[,lo,hi],[,a,b],[,c,e]]=p1IntervalsLabs[model].fields;
  const first=d.cuts?i?"Use sine":"Use cosine":d.ends?"Change function":d.tangent?"Change offset":d.both?"Swap factors":"Change multiplier";
  const second=d.cuts?"Change interval":d.ends?"Change endpoints":d.tangent?j?"Degrees":"Radians":
    d.both?j?"Both factors":"Second only":d.change?"Next equation":"Next graph";
  return <div className={s.lab}>
    <RailPlot title={d.title} desc={d.title+" · "+d.caption+". "+d.report} caption={d.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      <Plot d={d}/>
    </RailPlot>
    <p>{d.both?j?"Only the second factor is shown.":"Rings mark the first factor on the x line.":d.b!==1||d.c?"Inside angle u in "+d.transformed:"u = x · open endpoints are excluded"}</p>
    <div>
      <button type="button" onClick={()=>change(1,i===b?a:i+1)}>{first}</button>
      <button type="button" onClick={()=>change(2,j===e?c:j+1)}>{second}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{d.hint}</p>}
    {view===2&&<>
      <p><LessonFormula tex={d.tex}/></p>
      <p data-intervals-report>{d.report}</p>
    </>}
  </div>;
}
