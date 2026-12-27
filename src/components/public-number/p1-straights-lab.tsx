import type {ActivityProps} from "@/lib/public-activities";
import {p1StraightsLabs,straightTrial,type P1StraightsModel} from "@/lib/public-p1-straights-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot} from "./am-vector-plane";
import s from "./curve-plane.module.css";

function Lines({d}:{d:ReturnType<typeof straightTrial>}){
  const {span:n,points,lines}=d;
  const X=(x:number)=>130+x*120/n,Y=(y:number)=>130-y*120/n;
  const count=n>8?4:n;
  return <>
    <svg x="90" y="53" width="260" height="260" viewBox="0 0 260 260" overflow="hidden">
      {Array.from({length:2*count+1},(_,i)=>{
        const t=(i-count)*n/count;
        return <path key={i} className={s.grid} d={"M"+X(t)+" 0V260M0 "+Y(t)+"H260"}/>;
      })}
      <path className={s.axis} d="M0 130H259l-6 -5m6 5l-6 5M130 260V1l-5 6m5 -6l5 6"/>
      {lines.map(([a,b,c],i)=><path data-equation={[a,b,c].join(",")} key={i} className={i?s.other:s.line}
        d={b?"M"+X(-2*n)+" "+Y((2*n*a-c)/b)+"L"+X(2*n)+" "+Y((-2*n*a-c)/b):"M"+X(-c/a)+" 0V260"}/>)}
      {d.triangle&&<path data-triangle className={s.guide} d={"M"+X(points[0][0])+" "+Y(points[0][1])+"H"+X(points[1][0])+"V"+Y(points[1][1])}/>}
      {points.map(([x,y],i)=><circle data-coordinates={x+","+y} key={i} className={i?s.point:s.partner} cx={X(x)} cy={Y(y)} r="6"/>)}
    </svg>
    <text x="220" y="46">y</text><text x="371" y="189">x</text>
    <text x="68" y="69">{n}</text><text x="68" y="309">{-n}</text>
    <text x="100" y="328">{-n}</text><text x="340" y="328">{n}</text>
  </>;
}
export default function P1StraightsLab({model,values,change}:ActivityProps<P1StraightsModel>){
  const d=straightTrial(model,values),{step,i,j,view}=d;
  const [[,lo,hi],[,a,b],[,c,e]]=p1StraightsLabs[model].fields;
  const labels=model==="p1TwoPoints"?["Next anchor","Move B up"]:model==="p1PivotLine"?["Change slope","Move point up"]:
    model==="p1ThreeForms"?["Next example","Change form"]:model==="p1AxisCuts"?["Change x term","Change y term"]:["Next line","Change slope"];
  return <div className={s.lab}>
    {d.tex&&<p><LessonFormula tex={d.tex}/></p>}
    {d.extra&&(d.lines.length===2||view>0)&&<p><LessonFormula tex={d.extra}/></p>}
    <RailPlot title={d.title} desc={d.title+". "+d.caption+". "+d.report} caption={d.caption}
      lo={lo} hi={hi} probe={step} move={x=>change(0,x)}>
      <Lines d={d}/>
    </RailPlot>
    {d.lines.length===2&&<p>Solid first line · dashed second line</p>}
    <div>
      <button type="button" onClick={()=>change(1,i===b?a:i+1)}>{labels[0]}</button>
      <button type="button" onClick={()=>change(2,j===e?c:j+1)}>{labels[1]}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{d.hint}</p>}
    {view===2&&<p data-straights-report>{d.report}</p>}
  </div>;
}
