import type {ActivityProps} from "@/lib/public-activities";
import type {Coordinate} from "@/lib/public-p1-straights-tools";
import {chordTrial,p1ChordsLabs,type P1ChordsModel} from "@/lib/public-p1-chords-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

function Plot({d}:{d:ReturnType<typeof chordTrial>}){
  const {span:n,centre,foot,points,normal:[A,B],diameter,other,ends}=d;
  const k=120/n,X=(x:number)=>130+k*x,Y=(y:number)=>130-k*y;
  const at=([x,y]:Coordinate)=>X(x)+" "+Y(y);
  const slide=(z:number):Coordinate=>[foot[0]+B*z,foot[1]-A*z];
  const corner=(p:Coordinate,q:Coordinate,r:Coordinate)=>{
    const diff=([x,y]:Coordinate)=>[x-p[0],p[1]-y];
    const size=Math.min(11,k*Math.hypot(...diff(q))*.5,k*Math.hypot(...diff(r))*.5);
    if(size<2)return null;
    const along=(v:number[])=>v.map(t=>size*t/Math.hypot(...v));
    const u=along(diff(q)),v=along(diff(r));
    return <path data-corner className={s.axis} d={"M"+at(p)+"m"+u.join(" ")+"l"+v.join(" ")+"l"+u.map(t=>-t).join(" ")}/>;
  };
  return <>
    <svg x="90" y="54" width="260" height="260" viewBox="0 0 260 260" overflow="hidden">
      {Array.from({length:2*n+1},(_,i)=><path key={i} d={"M"+X(i-n)+" 0V260M0 "+Y(i-n)+"H260"} className={s.grid}/>)}
      <path className={s.axis} d="M0 130H259l-6 -5m6 5l-6 5M130 260V1l-5 6m5 -6l5 6"/>
      <circle className={s.line} cx={X(centre[0])} cy={Y(centre[1])} r={k*Math.sqrt(d.r2)}/>
      <path className={s.other} d={"M"+at(slide(-3*n))+"L"+at(slide(3*n))}/>
      {points.length===2&&<path data-chord d={"M"+at(points[0])+"L"+at(points[1])} stroke={copper} strokeWidth="3"/>}
      {(d.half||d.tangent)&&<>
        {d.half&&points.map((p,i)=><path key={i} className={s.guide} d={"M"+at(centre)+"L"+at(p)}/>)}
        <path className={s.axis} d={"M"+at(centre)+"L"+at(foot)}/>
        {corner(foot,centre,slide(2))}
        <path data-foot d={"M"+at(foot)+"m-5 0l5 -5 5 5 -5 5Z"} fill="currentColor"/>
      </>}
      {diameter&&<>
        <path className={s.line} d={"M"+at(ends[0])+"L"+at(ends[1])}/>
        {other&&<>
          <path data-triangle className={s.axis} d={"M"+at(other)+"L"+at(ends[1-d.j])}/>
          {corner(other,ends[0],ends[1])}
        </>}
        {ends.map(([x,y],i)=><circle key={i} cx={X(x)} cy={Y(y)} r="7" fill={paper} stroke={jade} strokeWidth="2"/>)}
      </>}
      <circle cx={X(centre[0])} cy={Y(centre[1])} r="4" fill="currentColor"/>
      {points.map(([x,y],i)=><circle data-intersection={i} key={i} cx={X(x)} cy={Y(y)} r="5" fill={copper} stroke={paper} strokeWidth="1.6"/>)}
    </svg>
    <text x="220" y="45">y</text><text x="370" y="190">x</text>
    <text x="66" y="70">{n}</text><text x="66" y="310">{-n}</text>
    <text x="100" y="328">{-n}</text><text x="340" y="328">{n}</text>
  </>;
}

export default function P1ChordsLab({model,values,change}:ActivityProps<P1ChordsModel>){
  const d=chordTrial(model,values),{step,i,j,view}=d;
  const [[,lo,hi],[,a,b],[,c,e]]=p1ChordsLabs[model].fields;
  return <div className={s.lab}>
    <p><LessonFormula tex={d.circle}/></p><p><LessonFormula tex={d.line}/></p>
    <RailPlot title={d.title} desc={d.title+". "+d.caption+". "+d.report} caption={d.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      <Plot d={d}/>
    </RailPlot>
    <p>● Centre · <span style={{color:copper}}>● Intersection</span>{(d.half||d.tangent)&&" · ◆ Foot"}</p>
    <div>
      <button type="button" onClick={()=>change(1,i===b?a:i+1)}>{d.diameter?"Next diameter":"Next circle"}</button>
      <button type="button" onClick={()=>change(2,j===e?c:j+1)}>{d.axis?"Swap axis":d.diameter?"Swap endpoint":d.half||d.tangent?"Next direction":"Change gradient"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{d.hint}</p>}
    {view>0&&d.polynomial&&<p><LessonFormula tex={d.polynomial}/></p>}
    {view===2&&<>
      <p data-chords-report>{d.report}</p>
      {d.labels.map(label=><p key={label}><LessonFormula tex={label}/></p>)}
    </>}
  </div>;
}
