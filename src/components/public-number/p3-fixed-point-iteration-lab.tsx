import type {ActivityProps} from "@/lib/public-activities";
import {iterationTrial,type P3FixedPointModel} from "@/lib/public-p3-fixed-point-iteration-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function P3FixedPointLab({model,values,change}:ActivityProps<P3FixedPointModel>){
  const t=iterationTrial(model,values),X=(n:number)=>54+30*n,Y=(x:number)=>234-42*x;
  return <div className={s.lab}>
    <p><LessonFormula tex={"g(x)="+t.rule+",\\qquad x_0="+t.start}/></p>
    <p><LessonFormula tex={"x_{n+1}=g(x_n)"}/> {t.j?"with rounding to two places at each step":"with full calculator precision"}</p>
    <RailPlot title={t.title} desc={t.report} caption={t.caption}
      lo={0} hi={10} probe={t.probe} move={n=>change(0,n)}>
      <text x="220" y="46">Value against index n</text>
      {[0,1,2,3,4].map(y=><g key={y}>
        <path className={s.grid} d={"M54 "+Y(y)+"H386"}/><text x="32" y={Y(y)+6}>{y}</text>
      </g>)}
      <path className={s.axis} d="M54 60V234H390"/>
      {[0,2,4,6,8,10].map(n=><text key={n} x={X(n)} y="257">{n}</text>)}
      <text x="405" y="241">n</text>
      <path className={s.line} d={t.series.slice(0,t.probe+1).map((x,n)=>(n?"L":"M")+X(n)+" "+Y(x)).join("")}/>
      <path className={s.other} d={"M"+X(t.probe)+" "+Y(t.current)+"L"+X(t.probe+1)+" "+Y(t.output)}/>
      {t.series.slice(0,t.probe+2).map((x,n)=>
        <circle key={n} data-term={n} cx={X(n)} cy={Y(x)} r={n<t.probe?4:7} className={n>t.probe?s.point:s.partner}/>)}
      <text x="220" y="289">Current index n = {t.probe}</text>
      <text x="220" y="318">Current value = {t.fmt(t.current)}</text>
    </RailPlot>
    <p>Move the index. The dashed step shows the next output. Values shown to six places keep full precision internally. Use the rounding switch to see what changes.</p>
    <div>
      <button type="button" onClick={()=>change(0,Math.min(10,t.probe+1))} disabled={t.probe===10}>Step forward</button>
      <button type="button" onClick={()=>change(1,1-t.i)}>Start from {t.i?1:4}</button>
      <button type="button" onClick={()=>change(2,1-t.j)}>{t.j?"Keep full value":"Round to 2 d.p."}</button>
    </div>
    <Modes view={t.view} choose={v=>change(3,v)}/>
    {t.view>0&&<><p>{t.hint}</p><p><LessonFormula tex={t.equation}/></p></>}
    {t.view===2&&<><p data-iteration-report>{t.report}</p>
      <p>Residual in the equation above at the current input, to eight decimal places, is {t.f(t.current).toFixed(8)}. A displayed zero may hide a small error.</p></>}
  </div>;
}
