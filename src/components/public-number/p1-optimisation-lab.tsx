import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {displaySize as f,optimumTrial,p1OptimisationLabs,type P1OptimisationModel} from "@/lib/public-p1-optimisation-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof optimumTrial>;
function Panels({t}:{t:Trial}){
  const scale=314/t.budget,w=t.other*scale,h=t.x*scale,u=220-w/2,v=86;
  return <>
    <text x="220" y="53">{t.horizontal===1?"Wall above · ":""}Length {f(t.other)} m</text>
    {t.horizontal===1&&<path d="M52 77H388" stroke={copper} strokeDasharray="13 4" strokeWidth="7"/>}
    <g data-panel>
      <rect x={u} y={v} width={w} height={h} fill={jade} opacity=".13"/>
      {Array.from({length:t.vertical},(_,i)=>
        <path data-depth key={i} d={"M"+(u+w*i/(t.vertical-1))+" "+v+"v"+h} stroke={jade} strokeWidth="4"/>)}
      <path d={"M"+u+" "+(v+h)+"h"+w+(t.horizontal===2?"M"+u+" "+v+"h"+w:"")} stroke={jade} strokeWidth="4"/>
    </g>
    <text x="220" y="274">Area {f(t.y)} m² · slope {f(t.gradient)}</text>
    <rect x="67" y="293" width="306" height="15" fill="none" className={s.axis}/>
    <rect x="67" y="293" width={306*t.y/t.bound} height="15" fill={jade}/>
  </>;
}
function Range({t}:{t:Trial}){
  const X=(z:number)=>46+29*z,Y=(z:number)=>248-2.35*t.value(z);
  const path=(u:number,v:number)=>Array.from({length:65},(_,i)=>{const z=u+(v-u)*i/64;return X(z)+","+Y(z)}).join(" ");
  return <>
    <text x="220" y="51">Depth from {t.low} to {t.high}</text>
    <path className={s.axis} d="M46 66V248H394"/>
    <polyline points={path(0,12)} className={s.grid} fill="none"/>
    <polyline points={path(t.low,t.high)} stroke={jade} fill="none" strokeWidth="4"/>
    {[t.low,t.high].map(z=><g key={z}>
      <path className={s.guide} d={"M"+X(z)+" "+Y(z)+"V248"}/>
      <circle cx={X(z)} cy={Y(z)} r="7" fill={t.valid(z)?jade:paper} stroke={jade} strokeWidth="3" data-included={t.valid(z)}/>
    </g>)}
    <circle cx={X(t.x)} cy={Y(t.x)} r="12" fill="none" stroke={copper} strokeWidth="3"/>
    {[0,2,4,6,8,10,12].map(x=><text key={x} x={X(x)} y="274">{x}</text>)}
    <text x="220" y="311">{t.valid(t.x)?"Area "+f(t.y):"Outside the domain"} · slope {f(t.gradient)}</text>
  </>;
}
function Cost({t}:{t:Trial}){
  const scale=154/Math.max(t.x,t.other),w=t.x*scale,h=t.other*scale;
  const values=[t.price*t.x,2*t.other],sum=values[0]+values[1];
  return <>
    <text x="220" y="53">Length {f(t.other)} · width {t.x}</text>
    <rect x={117-w/2} y={153-h/2} width={w} height={h} stroke={jade} fill="none" strokeWidth="3"/>
    <path d={"M"+(117-w/2)+" "+(153+h/2)+"h"+w} stroke={copper} strokeWidth="5"/>
    {values.map((n,i)=><g key={i} transform={"translate(310 "+(115+85*i)+")"}>
      <text y="-15">{i?"2y":"Width cost"} = {f(n)}</text>
      <rect data-cost x="-82" y="0" height="16" width={164*n/sum} fill={i?jade:copper}/>
    </g>)}
    <text x="220" y="269">Total {f(t.y)} · slope {f(t.gradient)}</text>
    <text x="220" y="306">Unrestricted minimum ≈ {f(t.bound)}</text>
  </>;
}
function Cubic({t}:{t:Trial}){
  const id=useId();
  const X=(z:number)=>220+z*(t.map?56:42);
  const centre=t.map?t.d:t.q,spread=t.map?Math.max(3,Math.abs(t.a)*3):Math.max(4,3*Math.abs(t.h)**3);
  const Y=(z:number)=>154-(t.value(z)-centre)*82/spread;
  const points=Array.from({length:337},(_,i)=>{const z=(i-168)/(t.map?56:42);return X(z)+","+Y(z)}).join(" ");
  const extrema=t.stationary.map(z=>t.kind(z)+" ("+f(z)+", "+f(t.value(z))+")");
  return <>
    <text x="220" y="52">{t.map?"f(u) = u³−3u":"p = "+f(t.p)+" · q = "+f(t.q)}</text>
    <defs><clipPath id={id}><rect x="42" y="67" width="356" height="174"/></clipPath></defs>
    <g clipPath={"url(#"+id+")"}>
      <path className={s.grid} d="M220 67V241M52 154H388"/>
      <polyline points={points} stroke={jade} strokeWidth="3.5" fill="none"/>
      {t.stationary.map(z=><g key={z}>
        <path className={s.guide} d={"M"+(X(z)-25)+" "+Y(z)+"h50"}/>
        <circle data-turn={t.kind(z)} cx={X(z)} cy={Y(z)} r="6" className={s.dot}/>
      </g>)}
      <circle cx={X(t.x)} cy={Y(t.x)} r="10" stroke={copper} strokeWidth="3" fill="none"/>
    </g>
    <text x="220" y="270">{extrema.join(" · ")||"Constant function"}</text>
    <text x="220" y="307">Value {f(t.y)} · slope {f(t.gradient)}</text>
  </>;
}
export default function P1OptimisationLab({model,values,change}:ActivityProps<P1OptimisationModel>){
  const t=optimumTrial(model,values),{step,k,control,view}=t;
  const [[,lo,hi],[,,last],[,min,max]]=p1OptimisationLabs[model].fields;
  const action=t.fence?"Change budget":t.limit?"Change ends":t.cost?"Change price":t.map?"Change factor":"Change height";
  const tick=(v:number)=>t.fence?f(v*t.budget/(12*t.vertical)):t.limit||t.cost?v:v/2;
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)} formatTick={tick}>
      {t.fence?<Panels t={t}/>:t.limit?<Range t={t}/>:t.cost?<Cost t={t}/>:<Cubic t={t}/>}
    </RailPlot>
    <p>{t.fence?"The bar compares the current area with the best possible area. A zero side is a boundary case.":
      t.limit?"The ring tracks the chosen input. Hollow endpoints are excluded.":
      t.cost?"The bars show each share of the total cost. The drawing rescales to fit the rectangle.":
      t.map&&t.a===0?"The graph is a horizontal line. The slope is zero at every input.":
      "The sketch is clipped around the stationary points. The horizontal guide marks the centre of the cubic."} Values are rounded where needed.</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?1:k+1)}>Next case</button>
      <button type="button" onClick={()=>change(2,control===max?min:control+1)}>{action}</button>
      {t.map&&<button type="button" onClick={()=>change(2,-control)}>Reflect</button>}
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{t.guide}</p>}
    {view===2&&<>
      <p><LessonFormula tex={t.formula}/></p>
      <p data-optimisation-report>{t.report}</p>
    </>}
  </div>;
}
