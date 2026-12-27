import type {ActivityProps} from "@/lib/public-activities";
import type {Coordinate} from "@/lib/public-p1-straights-tools";
import {distanceTrial,p1DistancesLabs,type P1DistancesModel} from "@/lib/public-p1-distances-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

function DistancePlot({d}:{d:ReturnType<typeof distanceTrial>}){
  const {span:n,a,b,m,input:p,dx,dy}=d;
  const k=120/n,X=(x:number)=>130+x*k,Y=(y:number)=>130-y*k;
  const at=([x,y]:Coordinate)=>X(x)+" "+Y(y);
  const dot=([x,y]:Coordinate,role:string,fill:string)=>
    <circle data-marker={role} cx={X(x)} cy={Y(y)} r="5" stroke={paper} strokeWidth="1.8" fill={fill}/>;
  const marker=(end:Coordinate):Coordinate=>{
    const size=10/Math.sqrt((p[0]-end[0])**2+(p[1]-end[1])**2);
    return [(end[0]-p[0])*size,(p[1]-end[1])*size];
  };
  return <>
    <svg x="90" y="54" width="260" height="260" viewBox="0 0 260 260" overflow="hidden">
      {Array.from({length:2*n+1},(_,i)=><path key={i} className={s.grid} d={"M"+X(i-n)+" 0V260M0 "+Y(i-n)+"H260"}/>)}
      <path className={s.axis} d="M0 130H259l-6 -5m6 5l-6 5M130 260V1l-5 6m5 -6l5 6"/>
      {d.rad2>0&&<circle data-radius-square={d.rad2} className={s.line} cx={X(d.centre[0])} cy={Y(d.centre[1])} r={Math.sqrt(d.rad2)*k}/>}
      {d.fixed&&<>
        <path className={s.guide} d={"M0 "+Y(b[1])+"H260"}/>
        {d.targets.map(t=><circle data-target={t} key={t} cx={X(t)} cy={Y(b[1])} r="8" fill="none" stroke={copper} strokeWidth="2.5"/>)}
      </>}
      {d.equal&&<path data-bisector className={s.guide}
        d={"M"+at([m[0]-10*dy,m[1]+10*dx])+"L"+at([m[0]+10*dy,m[1]-10*dx])}/>}
      {(d.circle||d.equal)&&<>
        <path className={s.other} d={"M"+at(a)+"L"+at(p)+"L"+at(b)}/>
        {d.circle&&<path d={"M"+at(m)+"L"+at(p)} className={s.guide}/>}
        {d.right&&<path data-right-angle className={s.axis} d={"M"+at(p)+"m"+marker(a).join(" ")+"l"+marker(b).join(" ")+"l"+marker(a).map(t=>-t).join(" ")}/>}
      </>}
      {!d.equal&&!d.circle&&!d.fixed&&!d.mid&&!d.reverse&&
        <path className={s.guide} d={"M"+at(a)+"H"+X(b[0])+"V"+Y(b[1])}/>}
      <path d={"M"+at(a)+"L"+at(b)} className={d.circle||d.fixed?s.axis:s.line}/>
      {dot(a,"A",jade)}{dot(b,"B",d.fixed?"currentColor":copper)}
      {(d.mid||d.reverse||d.circle||d.equal)&&
        <path data-midpoint={m.join(",")} d={"M"+X(m[0])+" "+(Y(m[1])-6)+"l6 6 -6 6 -6 -6Z"} fill="currentColor" stroke={paper}/>}
      {(d.circle||d.equal)&&<circle data-probe-point cx={X(p[0])} cy={Y(p[1])} r="8" stroke={copper} strokeWidth="3" fill="none"/>}
    </svg>
    <text x="220" y="45">y</text><text x="370" y="190">x</text>
    <text x="66" y="70">{n}</text><text x="66" y="310">{-n}</text>
    <text x="100" y="328">{-n}</text><text x="340" y="328">{n}</text>
  </>;
}

export default function P1DistancesLab({model,values,change}:ActivityProps<P1DistancesModel>){
  const d=distanceTrial(model,values),{step,i,j,view}=d;
  const [[,lo,hi],[,a,b],[,c,e]]=p1DistancesLabs[model].fields;
  return <div className={s.lab}>
    <RailPlot title={d.title} desc={d.title+". "+d.caption+". "+d.report} caption={d.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      <DistancePlot d={d}/>
    </RailPlot>
    <p><span style={{color:jade}}>● A</span> · <span style={{color:d.fixed?"currentColor":copper}}>● B</span>
      {(d.mid||d.reverse||d.circle||d.equal)&&" · ◆ M"}{(d.circle||d.equal)&&" · ○ P"}</p>
    <div>
      <button type="button" onClick={()=>change(1,i===b?a:i+1)}>{d.circle?"Next diameter":d.equal?"Next sites":d.fixed?"Change radius":"Next anchor"}</button>
      <button type="button" onClick={()=>change(2,j===e?c:j+1)}>{d.circle||d.equal?"Change P height":d.reverse?"Change M height":"Change B height"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{d.hint}</p>}
    {view===2&&<>
      <p><LessonFormula tex={d.tex}/></p>
      <p data-distances-report>{d.report}</p>
    </>}
  </div>;
}
