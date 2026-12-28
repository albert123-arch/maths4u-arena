import type {ActivityProps} from "@/lib/public-activities";
import {bracketTrial,p3BracketsLabs,type P3BracketsModel} from "@/lib/public-p3-sign-change-brackets-tools";
import {slopeRead as read} from "@/lib/public-p3-elementary-derivatives-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function P3BracketsLab({model,values,change}:ActivityProps<P3BracketsModel>){
  const t=bracketTrial(model,values),limit=p3BracketsLabs[model].fields[0][2];
  const xs=Array.from({length:161},(_,n)=>t.lo+(t.hi-t.lo)*n/160);
  const ys=xs.map(t.curve),min=Math.min(0,...ys),max=Math.max(0,...ys);
  const X=(x:number)=>65+310*(x-t.lo)/(t.hi-t.lo),Y=(y:number)=>223-157*(y-min)/(max-min);
  const path=(f:(x:number)=>number)=>xs.map((x,n)=>(n?"L":"M")+X(x)+" "+Y(f(x))).join("");
  return <div className={s.lab}>
    <p><LessonFormula tex={"f(x)="+t.expr}/></p>
    <RailPlot title={t.title} desc={t.report} caption={t.caption}
      lo={0} hi={limit} probe={t.probe} move={n=>change(0,n)}>
      <text x="220" y="48">{t.pair?"Exponential and line":"Graph of f"}</text>
      <rect x={X(t.a)} y="61" width={X(t.b)-X(t.a)} height="167" fill={jade} opacity=".13"/>
      <path className={s.axis} d={"M65 60V230M65 "+Y(0)+"H380"}/>
      <text x="51" y={Y(0)+5} textAnchor="end">0</text><text x="398" y={Y(0)+5}>x</text>
      <path className={s.line} d={path(t.curve)}/>
      {t.pair&&<path className={s.other} d={path(t.right)}/>}
      {[t.a,t.b].map(x=><g key={x}>
        <path className={s.guide} d={"M"+X(x)+" 62V228"}/>
        <circle className={s.partner} r="6" cx={X(x)} cy={Y(t.curve(x))}/>
        {t.pair&&<circle className={s.point} r="5" cx={X(x)} cy={Y(t.right(x))}/>}
      </g>)}
      {[0,1,2,3,4].map(i=>{
        const x=t.lo+(t.hi-t.lo)*i/4;
        return <g key={x}><path className={s.axis} d={"M"+X(x)+" "+Y(0)+"v5"}/><text x={X(x)} y="251">{x}</text></g>;
      })}
      <text x="112" y="285">a = {t.a}</text><text x="328" y="285">b = {t.b}</text>
      <text x="112" y="313">f(a) = {read(t.fa)}</text><text x="328" y="313">f(b) = {read(t.fb)}</text>
    </RailPlot>
    <p>Move the shaded interval. Check the signs at both edges. Each curve is continuous on the displayed interval.</p>
    <div>
      <button type="button" onClick={()=>change(1,1-t.i)}>Switch function</button>
      <button type="button" onClick={()=>change(2,1-t.j)}>{t.j?"Use longer span":"Use shorter span"}</button>
    </div>
    <Modes view={t.view} choose={v=>change(3,v)}/>
    {t.view>0&&<p>{t.hint}</p>}
    {t.view===2&&<p data-bracket-report>{t.report} {t.cross?"At least one root lies strictly inside.":t.exact?"Record the exact root separately.":"The endpoint signs alone give no conclusion."} Values are rounded to at most four decimal places.</p>}
  </div>;
}
