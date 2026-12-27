import type {ActivityProps} from "@/lib/public-activities";
import {circleTrial,p1CirclesLabs,type P1CirclesModel} from "@/lib/public-p1-circles-tools";
import type {Coordinate} from "@/lib/public-p1-straights-tools";
import {between} from "@/lib/public-p1-distances-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

function Plot({d}:{d:ReturnType<typeof circleTrial>}){
  const {span:n,centre,point,chord,opposite,dx,dy}=d;
  const [a,b]=centre,[x,y]=point,k=120/n,r=Math.sqrt(Math.max(0,d.r2));
  const X=(u:number)=>130+u*k,Y=(v:number)=>130-v*k,at=([u,v]:Coordinate)=>X(u)+" "+Y(v);
  const mark=([u,v]:Coordinate,label:string,fill:string)=>
    <circle data-point={label} cx={X(u)} cy={Y(v)} r="5" stroke={paper} strokeWidth="1.8" fill={fill}/>;
  const m=chord&&between(...chord);
  const u=chord?chord[1][1]-chord[0][1]:0,v=chord?chord[0][0]-chord[1][0]:0;
  const side=d.touch?12/r:0;
  return <>
    <svg x="90" y="54" width="260" height="260" viewBox="0 0 260 260" overflow="hidden">
      {Array.from({length:2*n+1},(_,i)=><path key={i} className={s.grid} d={"M"+X(i-n)+" 0V260M0 "+Y(i-n)+"H260"}/>)}
      <path className={s.axis} d="M0 130H259l-6 -5m6 5l-6 5M130 260V1l-5 6m5 -6l5 6"/>
      {d.r2>0&&<circle data-circle={d.r2} className={s.line} cx={X(a)} cy={Y(b)} r={r*k}/>}
      {d.recover?<path d={"M0 "+Y(b)+"H260M"+X(a)+" 0V260"} className={s.guide}/>:<>
        <path d={"M"+at(centre)+"L"+at(point)} stroke={copper} strokeWidth="2.8"/>
        {d.expand&&<path className={s.guide} d={"M130 130H"+X(a)+"V"+Y(b)}/>}
        {opposite&&<>
          <path className={s.other} d={"M"+at(centre)+"L"+at(opposite)}/>
          {mark(opposite,"opposite",copper)}
        </>}
        {chord&&m&&<>
          <path data-bisector className={s.guide} d={"M"+at([m[0]-u*2*n,m[1]-v*2*n])+"L"+at([m[0]+u*2*n,m[1]+v*2*n])}/>
          <path className={s.line} d={"M"+at(point)+"L"+at(chord[0])+"L"+at(centre)}/>
          {mark(chord[0],"A",jade)}
        </>}
        {d.touch&&<>
          <path data-tangent={d.tangent} className={s.other} d={"M"+at([x-5*dy,y+5*dx])+"L"+at([x+5*dy,y-5*dx])}/>
          <path data-corner className={s.axis} d={"M"+at(point)+"m"+[-side*dx,side*dy].join(" ")+"l"+[side*dy,side*dx].join(" ")+"l"+[side*dx,-side*dy].join(" ")}/>
        </>}
        {mark(point,d.touch?"T":chord?"B":d.probe?"P":d.expand?"O":"edge",copper)}
      </>}
      {d.r2<0?<path className={s.axis} d={"M"+at(centre)+"m-5 -5l10 10m-10 0l10 -10"}/>:mark(centre,"C","currentColor")}
      {(d.probe||d.expand)&&<circle data-probe-point cx={X(x)} cy={Y(y)} r="8" stroke={copper} strokeWidth="2" fill="none"/>}
    </svg>
    <text x="220" y="45">y</text><text x="370" y="190">x</text>
    <text x="66" y="70">{n}</text><text x="66" y="310">{-n}</text>
    <text x="100" y="328">{-n}</text><text x="340" y="328">{n}</text>
  </>;
}

export default function P1CirclesLab({model,values,change}:ActivityProps<P1CirclesModel>){
  const d=circleTrial(model,values),{step,i,j,view}=d;
  const [[,lo,hi],[,a,b],[,c,e]]=p1CirclesLabs[model].fields;
  const labels=d.touch?["Next centre","Change scale"]:d.locate?["Next chord","Change offset"]:d.probe?["Next circle","Change P height"]:
    d.recover?["Change g","Change f"]:["Change C height","Change radius"];
  return <div className={s.lab}>
    <p><LessonFormula tex={d.recover?d.expanded:d.standard}/></p>
    <RailPlot title={d.title} desc={d.title+". "+d.caption+". "+d.report} caption={d.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      <Plot d={d}/>
    </RailPlot>
    <p>{d.recover?d.r2<0?"× Minimum · no real points":d.r2===0?"● One point":"● Centre · lines of symmetry":
      d.locate?"● Centre · dashed bisector":d.touch?"● Centre · dashed tangent":d.expand?"● Centre · ○ Origin":d.probe?"● Centre · ○ P":"● Centre · radius to the right"}</p>
    <div>
      <button type="button" onClick={()=>change(1,i===b?a:i+1)}>{labels[0]}</button>
      <button type="button" onClick={()=>change(2,j===e?c:j+1)}>{labels[1]}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{d.hint}</p>}
    {view===2&&<>
      {(d.expand||d.recover||d.touch)&&<p><LessonFormula tex={d.touch?d.tangent:d.expand?d.expanded:d.standard}/></p>}
      <p data-circles-report>{d.report}</p>
    </>}
  </div>;
}
