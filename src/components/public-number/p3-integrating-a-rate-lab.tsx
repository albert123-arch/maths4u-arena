import type {ActivityProps} from "@/lib/public-activities";
import {familyTrial,familyText,p3RateFamiliesLabs,type P3RateFamiliesModel} from "@/lib/public-p3-integrating-a-rate-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot} from "./am-vector-plane";
import {CalculusPlot} from "./am-calculus-plot";
import s from "./curve-plane.module.css";

export default function P3RateFamiliesLab({model,values,change}:ActivityProps<P3RateFamiliesModel>){
  const t=familyTrial(model,values),fields=p3RateFamiliesLabs[model].fields;
  const at=(n:number)=>familyText((n-4)*(t.exp?0.25:t.wave?Math.PI/8:.5));
  return <div className={s.lab}>
    <p><LessonFormula tex={"\\frac{\\mathrm dy}{\\mathrm dx}="+t.derivative}/></p>
    <RailPlot title={t.title} desc={t.report} caption={t.caption} lo={0} hi={8} probe={t.probe} move={v=>change(0,v)} formatTick={at}>
      <CalculusPlot top={63} bottom={263} radius={t.radius} limit={t.limit} name="y"
        lines={[{value:t.base,style:"chord"},{value:t.f,style:"curve"},
          {value:t.rise?()=>t.f(t.a):(v:number)=>t.y+t.m*(v-t.x),style:"tangent"}]}
        points={t.rise?[{x:t.x,y:t.y,guide:true},{x:t.a,y:t.f(t.a)}]:[{x:t.x,y:t.y}]}/>
      <text x="220" y="314">{t.rise?"a = "+t.a+" · y(a) = "+t.f(t.a):"Gradient = "+familyText(t.m)} · C = {t.c}</text>
    </RailPlot>
    <p>Solid curve for the chosen C. The dashed curve shows C = 0.
      {t.rise?" The horizontal guide marks the starting height.":" The straight guide is the tangent."}</p>
    <div>
      <button type="button" disabled={t.c===-2} onClick={()=>change(1,t.c-1)}>Lower C</button>
      <button type="button" disabled={t.c===2} onClick={()=>change(1,t.c+1)}>Raise C</button>
      <button type="button" aria-pressed={!!t.j} onClick={()=>change(2,1-t.j)}>{fields[2][0]}</button>
    </div>
    <Modes view={t.view} choose={v=>change(3,v)}/>
    {t.view>0&&<p>{t.hint}</p>}
    {t.view===2&&<>
      <p><LessonFormula tex={"y="+t.primitive+"+C"}/></p>
      <p data-family-report>{t.report} Values are shown to at most four decimal places.</p>
    </>}
  </div>;
}
