import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {stationaryTrial,p1StationaryLabs,type P1StationaryModel} from "@/lib/public-p1-stationary-tools";
import {decimal as f} from "@/lib/public-am-derived-function-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof stationaryTrial>;
const X=(x:number)=>220+42*x;
function Graph({t}:{t:Trial}){
  const id=useId(),derivative=t.chart&&!!t.control;
  const read=derivative?t.slope:t.value;
  const scale=t.curve.scale+Math.abs(t.lift);
  const Y=(v:number)=>139-75*v/scale;
  let path="",drawing=false;
  for(let i=0;i<=336;i++){
    const z=i/42-4;
    if(!t.allowed(z)){drawing=false;continue}
    path+=(drawing?"L":"M")+X(z)+" "+Y(read(z)).toFixed(2);
    drawing=true;
  }
  return <>
    <text x="220" y="49">{derivative?"Derivative graph":t.range?"Domain "+t.condition:t.broken?"Domain "+t.condition:"Original curve"}</text>
    <defs><clipPath id={id}><rect x="43" y="57" width="354" height="165"/></clipPath></defs>
    <g clipPath={"url(#"+id+")"}>
      {Array.from({length:9},(_,i)=><path key={i} d={"M"+X(i-4)+" 57V222"} className={i===4?s.axis:s.grid}/>)}
      <path className={s.axis} d="M52 139H388"/>
      <path className={s.line} d={path}/>
      {t.broken&&<path data-break className={s.other} d={"M"+X(t.h)+" 61V218"}/>}
      {t.roots.map(z=><circle data-root={z} key={z} cx={X(z)} cy={Y(read(z))} r="6" className={s.dot}/>)}
      {t.range&&[t.lo,t.hi].map(z=><circle data-open={!t.allowed(z)} key={z} cx={X(z)} cy={Y(read(z))} r="6"
        fill={t.allowed(z)?jade:paper} stroke={jade} strokeWidth="3"/>)}
      {t.valid&&<circle cx={X(t.x)} cy={Y(read(t.x))} r="9" fill="none" stroke={copper} strokeWidth="3"/>}
    </g>
    {t.runs.map(({start,end,label})=>label&&<text data-sign={label} key={start} x={X((start+end)/2)} y="242">{label}</text>)}
    <path className={s.axis} d="M52 257H388"/>
    {Array.from({length:9},(_,i)=><g key={i}>
      <path className={s.axis} d={"M"+X(i-4)+" 253v8"}/><text x={X(i-4)} y="280">{i-4}</text>
    </g>)}
    <text x="220" y="314">{t.range?"Range "+t.interval:t.set?"Stationary x · "+t.where:
      t.valid?"Height "+f(t.y!)+" · slope "+f(t.m!):"Excluded input"}</text>
  </>;
}
function Classification({t}:{t:Trial}){
  const size=64/Math.max(1,Math.abs(t.left),Math.abs(t.right),Math.abs(t.m!));
  return <>
    <text x="220" y="60">Slopes at gap {f(t.delta)}</text>
    <path className={s.axis} d="M23 153H417"/>
    {[t.left,t.m!,t.right].map((v,i)=><g key={i} transform={"translate("+(87+i*133)+" 0)"}>
      <rect x="-18" y={Math.min(153,153-size*v)} width="36" height={size*Math.abs(v)} fill={v<0?copper:jade}/>
      {v===0&&<circle cy="153" r="5" className={s.dot}/>}
      <text y="242">{["Left","At x","Right"][i]}</text>
      <text y="266">{f(v)}</text>
    </g>)}
    <text x="220" y="310">Second {f(t.d2!)} · {t.type}</text>
  </>;
}
export default function P1StationaryLab({model,values,change}:ActivityProps<P1StationaryModel>){
  const t=stationaryTrial(model,values),{step,k,control,view}=t;
  const [[,lo,hi],[,,last],[,low,max]]=p1StationaryLabs[model].fields;
  const action=t.chart?control?"Show curve":"Show derivative":t.set?control===max?"Lowest shift":"Raise curve":
    t.test?control===low?"Widen gap":"Shrink gap":t.broken?"Change branch":"Change ends";
  const next=t.test?control===low?max:control-1:control===max?low:control+1;
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)} formatTick={v=>v/2}>
      {t.test?<Classification t={t}/>:<Graph t={t}/>}
    </RailPlot>
    <p>{t.test?"The bars compare slopes at x and at the same distance on either side.":
      "The signs above the scale describe the derivative. The graph is clipped to show the turning points."}
      {t.range?" A hollow endpoint is excluded.":t.broken?" The dashed line is a gap.":""}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?1:k+1)}>Next case</button>
      <button type="button" onClick={()=>change(2,next)}>{action}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{t.hint}</p>}
    {view===2&&<>
      <p><LessonFormula tex={t.formula}/></p>
      <p data-stationary-report>{t.report}</p>
    </>}
  </div>;
}
