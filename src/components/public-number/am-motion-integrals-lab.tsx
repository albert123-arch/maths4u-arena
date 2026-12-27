import type {ActivityProps} from "@/lib/public-activities";
import {motionText as read} from "@/lib/public-am-motion-derivatives-tools";
import {recoveryTrial,type AmMotionIntegralsModel} from "@/lib/public-am-motion-integrals-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

const X=(t:number)=>65+54*t;
type Rule=(x:number)=>number;
function frame(top:number,rule:Rule,original=rule){
  const values=Array.from({length:145},(_,i)=>[rule(i/24),original(i/24)]).flat();
  const low=Math.floor(Math.min(0,...values)),high=Math.max(low+1,Math.ceil(Math.max(0,...values)));
  const Y=(y:number)=>top+87*(high-y)/(high-low);
  const path=(f:Rule,l=0,r=6)=>Array.from({length:121},(_,j)=>{
    const x=l+(r-l)*j/120;
    return (j?"L":"M")+X(x).toFixed(2)+" "+Y(f(x)).toFixed(2);
  }).join("");
  return {Y,path,low,high,top,rule,original};
}

export default function AmMotionIntegralsLab({model,values,change}:ActivityProps<AmMotionIntegralsModel>){
  const d=recoveryTrial(model,values);
  const top=frame(44,d.rate),bottom=frame(201,d.output,d.standard);
  const label=d.stage?"Velocity (m/s)":"Acceleration (m/s²)";
  const shade=top.path(d.rate,d.base,d.t)+"L"+X(d.t)+" "+top.Y(0)+"H"+X(d.base)+"Z";
  return <div className={s.lab}>
    <p>Given <LessonFormula tex={d.source+"(t)="+d.rule}/> {d.source==="a"&&<>and v({read(d.velocity[0])}) = {read(d.velocity[1])} m/s</>}</p>
    <p>Model position s({read(d.position[0])}) = {read(d.position[1])} m</p>
    <RailPlot title={label+" against time (s)"} desc={d.report} lo={0} hi={12} probe={d.k} move={k=>change(0,k)}
      caption={"Time "+read(d.t)+" s"}>
      <text x="220" y="179">{d.stage?"Position (m)":"Velocity (m/s)"} against time (s)</text>
      {[top,bottom].map(({Y,path,top:y,low,high,rule,original},i)=><g key={i}>
        <text x="55" textAnchor="end" y={y+6}>{read(high)}</text>
        <text x="55" textAnchor="end" y={y+93}>{read(low)}</text>
        <path d={"M65 "+y+"v87M65 "+Y(0)+"H389"} className={s.axis}/>
        {Array.from({length:7},(_,n)=><g key={n}>
          <path d={"M"+X(n)+" "+y+"v87"} className={s.grid}/>
          {i===1&&<text x={X(n)} y="314">{n}</text>}
        </g>)}
        {i===0&&<path data-recovery-area d={shade} fill={d.t>=d.base?jade:copper} fillOpacity=".27"/>}
        <path d={path(rule)} className={s.line}/>
        {i===1&&d.variation!==0&&<path data-recovery-before d={path(original)} className={s.other}/>}
        <path d={"M"+X(d.t)+" "+y+"v87"} className={s.guide}/>
        <circle data-recovery-base cx={X(d.base)} cy={Y(rule(d.base))} r="8" fill={paper} stroke="currentColor" strokeWidth="2"/>
        <circle cx={X(d.t)} cy={Y(rule(d.t))} r="5" className={s.point}/>
      </g>)}
    </RailPlot>
    <p>Drag the clock. The ring marks the reference time. {d.t<d.base?"Reading backwards reverses the integral.":"The shaded integral measures the change below."}</p>
    <div>
      <button type="button" aria-pressed={!d.stage} onClick={()=>change(2,0)}>Find velocity</button>
      <button type="button" aria-pressed={!!d.stage} onClick={()=>change(2,1)}>Find position</button>
      <button type="button" onClick={()=>change(0,2*d.base)}>Reference time</button>
    </div>
    <div>{["Given values","Raise v(0) by 2","Raise s(0) by 2"].map((name,n)=>
      <button key={name} type="button" aria-pressed={d.variation===n} onClick={()=>change(3,n)}>{name}</button>)}</div>
    {d.variation!==0&&<p>Trial with {d.variation===1?"2 m/s added to the starting velocity":"2 m added to the starting position"}. The dashed curve is the original result.</p>}
    <Modes view={d.view} choose={n=>change(4,n)}/>
    {d.view>0&&<p>Start with {d.stage?"s":"v"}({read(d.base)}) = {read(d.reference)} {d.unit}. Add the signed integral of {d.stage?"velocity":"acceleration"} from {read(d.base)} to {read(d.t)} s.</p>}
    {d.view===2&&<>
      <p data-recovery-report>{d.report}</p>
      <p data-recovery-start>v(0) = {read(d.u)} m/s · s(0) = {read(d.c)} m</p>
    </>}
  </div>;
}
