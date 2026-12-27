import type {ActivityProps} from "@/lib/public-activities";
import {decimal} from "@/lib/public-am-derived-function-tools";
import {incrementTrial,type AmSmallIncrementsModel} from "@/lib/public-am-small-increments-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot} from "./am-vector-plane";
import s from "./curve-plane.module.css";

const ticks=Array.from({length:81},(_,i)=>i/4-10);
const X=(t:number)=>220+17*t;

export default function AmSmallIncrementsLab({model,values,change}:ActivityProps<AmSmallIncrementsModel>){
  const d=incrementTrial(model,values),{k,view}=d;
  const reach=Math.max(...ticks.flatMap(t=>[Math.abs(d.rise(t)),Math.abs(d.line(t))]));
  const extent=Math.max(...ticks.map(t=>Math.abs(d.gap(t))));
  const Y=(n:number)=>95-50*n/reach,Z=(n:number)=>246-46*n/extent;
  const plot=(fn:(t:number)=>number)=>ticks.map(t=>X(t)+","+fn(t)).join(" ");
  return <div className={s.lab}>
    <p><LessonFormula tex={"f(x)="+d.rule.tex}/></p>
    <p>Target input {decimal(d.a+d.h)}{d.degrees?"°":d.zero&&d.b>2?" rad":""}</p>
    <RailPlot title="Output change" desc={d.caption+" · "+(view===2?d.report:d.guide)}
      lo={-10} hi={10} probe={k} move={n=>change(0,n)} caption={d.caption}>
      <path d="M50 95H390M220 38V152M50 246H390M220 192V300" className={s.grid}/>
      <text x="32" y="101">0</text><text x="32" y="252">0</text>
      <path d={"M"+X(k)+" 38V152M"+X(k)+" 192V300"} className={s.guide} opacity=".55"/>
      <polyline className={s.line} points={plot(t=>Y(d.rise(t)))}/>
      <circle cx={X(k)} cy={Y(d.change)} r="7" className={s.partner}/>
      {view>0&&<>
        <polyline className={s.other} points={plot(t=>Y(d.line(t)))}/>
        <circle cx={X(k)} cy={Y(d.predicted)} r="10" fill="none" stroke="var(--copper)" strokeWidth="2"/>
      </>}
      <text x="220" y="179">Actual minus tangent · enlarged</text>
      <polyline data-gap className={s.line} points={plot(t=>Z(d.gap(t)))}/>
      <path d={"M"+X(k)+" 246V"+Z(d.error)} className={s.span}/>
      <circle cx={X(k)} cy={Z(d.error)} r="7" className={s.partner}/>
      <text x="220" y="320">{view===2?"Gap = "+decimal(d.error):"One tick = "+(d.percent?"1% of a":d.degrees?"0.5°":"0.01")}</text>
    </RailPlot>
    <p>{d.guide}</p>
    <div>
      <button type="button" onClick={()=>change(0,k?-k:4)}>{k?"Reverse step":"Try four ticks"}</button>
      {k!==0&&k%2===0&&<button type="button" onClick={()=>change(0,k/2)}>Halve step</button>}
      {d.zero&&<button type="button" onClick={()=>change(1,d.b%d.functions+1)}>Next function</button>}
      {d.percent&&<button type="button" onClick={()=>change(2,values[2]%3+1)}>Next power</button>}
    </div>
    <Modes view={view} choose={n=>change(values.length-1,n)}/>
    {view>0&&<>
      <p>The dashed tangent predicts the change. The lower plot magnifies the gap on its own vertical scale.</p>
      <p><LessonFormula tex={"f'(x)="+d.rule.prime}/></p>
      <p>Start {decimal(d.base)} · gradient {decimal(d.m)}</p>
    </>}
    {view===2&&<>
      <p data-increment-check>{d.report}</p>
      <p>Readings use up to eight decimal places.</p>
    </>}
  </div>;
}
