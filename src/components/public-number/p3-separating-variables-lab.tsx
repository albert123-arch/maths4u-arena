import type {ActivityProps} from "@/lib/public-activities";
import {separationTrial,separateText,p3SeparationLabs,type P3SeparationModel} from "@/lib/public-p3-separating-variables-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,jade,copper} from "./am-vector-plane";
import {CalculusPlot} from "./am-calculus-plot";
import s from "./curve-plane.module.css";

function Levels({t}:{t:ReturnType<typeof separationTrial>}){
  return <>
    <text x="86" y="48">y</text><text x="330" y="48">Rate</text>
    {Array.from({length:9},(_,n)=>{
      const v=t.a-2+n,r=t.levelRate(v),p=273-25*n;
      return <g key={v} transform={"translate(0 "+p+")"}>
        <text x="86" y="6">{v}</text>
        <path className={s.grid} d="M118 0H275"/>
        <text x="330" y="6">{r||0}</text>
        {r===0?<circle cx="193" r="8" fill="none" stroke="currentColor" strokeWidth="2"/>:
          <path transform={"translate(193 0) scale(1 "+(r>0?1:-1)+")"} d="M0 9V-8M-6 -2L0 -8L6 -2" strokeWidth="3" stroke={r>0?jade:copper} fill="none"/>}
        {n===t.probe&&<rect data-level={v} x="55" y="-12" width="312" height="24" fill="none" stroke={jade} strokeWidth="2" rx="5"/>}
      </g>;
    })}
  </>;
}

export default function P3SeparationLab({model,values,change}:ActivityProps<P3SeparationModel>){
  const t=separationTrial(model,values),fields=p3SeparationLabs[model].fields;
  const tick=(n:number)=>t.levels?t.a-2+n:(n-4)/2;
  return <div className={s.lab}>
    <p><LessonFormula tex={"\\frac{\\mathrm dy}{\\mathrm dx}="+t.rate}/></p>
    <p>{t.note}</p>
    <RailPlot title={t.title} desc={t.report} caption={t.caption} lo={0} hi={8} probe={t.probe} move={v=>change(0,v)} formatTick={tick}>
      {t.levels?<Levels t={t}/>:<CalculusPlot top={63} bottom={263} radius={2} limit={t.limit} name="y"
        lines={[{value:t.f,style:"curve"},t.shift||t.partial?{value:()=>t.shift?1:t.cap,style:"chord"}:
          {value:(v:number)=>t.y+t.m*(v-t.x),style:"tangent"}]}
        points={[{x:t.x,y:t.y,guide:true}]}/>}
      <text x="220" y="314">Rate = {separateText(t.m)}</text>
    </RailPlot>
    <div>
      {t.shift?[0,1,2].map(n=><button type="button" key={n} aria-pressed={n===t.i} onClick={()=>change(1,n)}>y(0) = {n}</button>):
        <button type="button" aria-pressed={!!t.i} onClick={()=>change(1,1-t.i)}>{fields[1][0]}</button>}
      <button type="button" aria-pressed={!!t.j} onClick={()=>change(2,1-t.j)}>{fields[2][0]}</button>
    </div>
    <Modes view={t.view} choose={v=>change(3,v)}/>
    {t.view>0&&<p>{t.hint}</p>}
    {t.view===2&&<>
      <p><LessonFormula tex={t.separated}/></p>
      <p data-separation-report>{t.report} Values are shown to at most four decimal places.</p>
    </>}
  </div>;
}
