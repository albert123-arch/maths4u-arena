import type {ActivityProps} from "@/lib/public-activities";
import type {Coordinate} from "@/lib/public-p1-straights-tools";
import {directionTrial,p1DirectionsLabs,type P1DirectionsModel} from "@/lib/public-p1-directions-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

function Diagram({d}:{d:ReturnType<typeof directionTrial>}){
  const {lines,points,span:n,crossing}=d;
  const X=(x:number)=>130+120*x/n,Y=(y:number)=>130-120*y/n;
  const at=([x,y]:Coordinate)=>X(x)+" "+Y(y);
  const units=lines.map(([a,b])=>{
    const k=12/Math.hypot(a,b);
    return [k*b,k*a];
  });
  return <>
    <svg x="90" y="54" width="260" height="260" viewBox="0 0 260 260" overflow="hidden">
      {Array.from({length:2*n+1},(_,i)=><path key={i} d={"M"+X(i-n)+" 0V260M0 "+Y(i-n)+"H260"} className={s.grid}/>)}
      <path className={s.axis} d="M0 130H259l-6 -5m6 5l-6 5M130 260V1l-5 6m5 -6l5 6"/>
      {lines.map(([a,b,c],i)=><path data-direction={i} className={i?s.other:s.line} key={i}
        d={b?"M"+X(-2*n)+" "+Y((2*a*n-c)/b)+"L"+X(2*n)+" "+Y((-2*a*n-c)/b):"M"+X(-c/a)+" 0V260"}/>)}
      {d.turn&&points.map(([x,y],i)=><path data-step={i} key={i}
        d={"M130 130H"+X(x)+"V"+Y(y)} stroke={i?copper:jade} fill="none" strokeWidth="1.8"/>)}
      {d.bisect&&<path d={"M"+at(points[0])+"L"+at(points[1])} stroke={jade} strokeWidth="6"/>}
      {crossing&&d.square&&<path data-corner className={s.axis}
        d={"M"+at(crossing)+"m"+units[0].join(" ")+"l"+units[1].join(" ")+"l"+units[0].map(t=>-t).join(" ")}/>}
      {points.map(([x,y],i)=><circle data-location={i} key={i} cx={X(x)} cy={Y(y)} r={i===2?4:6}
        fill={d.build||i===2?"currentColor":i?copper:jade} stroke={paper} strokeWidth="1.6"/>)}
    </svg>
    <text x="220" y="45">y</text><text x="371" y="190">x</text>
    <text x="66" y="70">{n}</text><text x="66" y="310">{-n}</text>
    <text x="100" y="328">{-n}</text><text x="340" y="328">{n}</text>
  </>;
}

export default function P1DirectionsLab({model,values,change}:ActivityProps<P1DirectionsModel>){
  const d=directionTrial(model,values),{step,i,j,view}=d;
  const [[,lo,hi],[,a,b],[,c,e]]=p1DirectionsLabs[model].fields;
  const labels=d.turn?["Change run","Reverse turn"]:d.build?["Next reference","Change P height"]:
    d.axis?["Next reference","Swap axis"]:d.bisect?["Next anchor","Change B height"]:["First slope","Second slope"];
  return <div className={s.lab}>
    {d.forms.length===2?<p><span style={{color:jade}}><LessonFormula tex={d.forms[0]}/></span>{" · "}
      <span style={{color:copper}}><LessonFormula tex={d.forms[1]}/></span></p>:<p>Choose two distinct endpoints</p>}
    <RailPlot title={d.title} desc={d.title+". "+d.caption+". "+d.report} caption={d.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      <Diagram d={d}/>
    </RailPlot>
    {d.forms.length===2&&<p>{d.bisect?"Solid AB · dashed bisector":"Solid first line · dashed second line"}</p>}
    <div>
      <button type="button" onClick={()=>change(1,i===b?a:i+1)}>{labels[0]}</button>
      <button type="button" onClick={()=>change(2,j===e?c:j+1)}>{labels[1]}</button>
      {d.build&&<button type="button" onClick={()=>change(3,d.normal?0:1)}>{d.normal?"Same direction":"Perpendicular"}</button>}
    </div>
    <Modes view={view} choose={v=>change(values.length-1,v)}/>
    {view>0&&<p>{d.hint}</p>}
    {view===2&&<p data-directions-report>{d.report}</p>}
  </div>;
}
