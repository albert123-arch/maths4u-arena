import type {ActivityProps} from "@/lib/public-activities";
import {accuracyTrial,type P3RootAccuracyModel} from "@/lib/public-p3-root-accuracy-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,jade,copper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function P3RootAccuracyLab({model,values,change}:ActivityProps<P3RootAccuracyModel>){
  const t=accuracyTrial(model,values);
  const mid=65+310*(t.mark-t.prev)/(t.next-t.prev),l=(65+mid)/2,r=(375+mid)/2;
  const print=(v:number)=>String(Number(v.toFixed(11)));
  return <div className={s.lab}>
    <p><LessonFormula tex={"f(x)="+t.rule}/></p>
    <RailPlot title={t.title} desc={t.report} caption={t.caption}
      lo={0} hi={8} probe={t.probe} move={n=>change(0,n)}>
      <text x="220" y="53">Test {t.candidate} to {t.precision}</text>
      <rect x={l} y="100" width={r-l} height="48" rx="4" fill={t.certified?jade:copper} opacity=".21"/>
      <path className={s.axis} d="M40 124H400"/>
      {[65,mid,375].map((x,n)=><g key={n}>
        <path className={s.axis} d={"M"+x+" 113v22"}/>
        {n===1?<path d={"M220 67L"+x+" 111"} stroke={jade} fill="none" strokeWidth="2"/>:
            <text x={x} y="91">{n===0?t.before:t.after}</text>}
      </g>)}
      <circle cx={mid} cy="124" r="7" className={s.partner}/>
      {[l,r].map((x,n)=>{
        const tx=n?327:113,y=n?t.fb:t.fa;
        return <g key={x}>
          <path className={s.guide} d={"M"+x+" 134V184L"+tx+" 211"}/>
          <circle className={s.point} cx={x} cy="124" r="6"/>
          <text x={tx} y="236">{n?"Upper bound":"Lower bound"}</text>
          <text x={tx} y="263">{n?t.upper:t.lower}</text>
          <text x={tx} y="303">{y>0?"f(x) > 0":"f(x) < 0"}</text>
        </g>;
      })}
    </RailPlot>
    <p>The tick linked to the label above is the proposed answer. The shaded interval ends halfway to each neighbouring answer. Drag to try another value.</p>
    <div>
      <button type="button" onClick={()=>change(1,1-t.i)}>{t.i?"One fewer digit":"One more digit"}</button>
      <button type="button" onClick={()=>change(2,1-t.j)}>Switch equation</button>
    </div>
    <Modes view={t.view} choose={v=>change(3,v)}/>
    {t.view>0&&<p>{t.hint}</p>}
    {t.view===2&&<><p data-accuracy-report>{t.report}</p><p>Function values at the bounds, to at most 11 decimal places, are {print(t.fa)} and {print(t.fb)}. Signs use the unrounded values.</p></>}
  </div>;
}
