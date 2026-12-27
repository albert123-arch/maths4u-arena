import type {ActivityProps} from "@/lib/public-activities";
import {inverseTrial,type S1InverseModel} from "@/lib/public-s1-inverse-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot} from "./am-vector-plane";
import {NormalCurve} from "./s1-normal-curve";
import s from "./curve-plane.module.css";

export default function S1InverseLab({model,values,change}:ActivityProps<S1InverseModel>){
  const d=inverseTrial(model,values),{step,mean,sd,raw,fit,pair,view}=d;
  const [lo,hi]=d.limits;
  return <div className={s.lab}>
    {(raw||fit)&&<p><LessonFormula tex={"X\\sim N("+mean+","+sd+"^2)"}/></p>}
    {fit&&<table>
      <caption>{pair?"Match both measurements":"Match the measurement"}</caption>
      <thead><tr><th scope="col">Score z</th><th scope="col">Target x</th><th scope="col">Trial x</th></tr></thead>
      <tbody>{d.target.map((t,i)=><tr key={t.z}><th scope="row">{t.z}</th><td>{t.x}</td>
        <td>{d.predicted[i]}{d.predicted[i]===t.x?" ✓":""}</td></tr>)}</tbody>
    </table>}
    <RailPlot title={d.title} desc={d.title+". "+d.caption} caption={d.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)} formatTick={v=>fit?v:v*5+"%"}>
      <NormalCurve boundaries={d.boundaries} spans={d.spans} mean={raw||fit?mean:undefined} sd={sd}/>
    </RailPlot>
    <div>
      {fit&&<>
        <button type="button" disabled={step<=lo} onClick={()=>change(0,step-1)}>Decrease by 1</button>
        <button type="button" disabled={step>=hi} onClick={()=>change(0,step+1)}>Increase by 1</button>
      </>}
      {d.count>0&&<button type="button" onClick={()=>change(1,d.index%d.count+1)}>{fit?"Next case":"Change units"}</button>}
      {!fit&&!d.centre&&<button type="button" onClick={()=>change(raw?2:1,d.right?0:1)}>Opposite tail</button>}
    </div>
    <Modes view={view} choose={v=>change(values.length-1,v)}/>
    {view>0&&<p>{d.hint}</p>}
    {view===2&&<>
      <p><LessonFormula tex={pair?"\\sigma=\\dfrac{x_2-x_1}{z_2-z_1}":d.location?"\\mu=x-\\sigma z":
        d.spread&&d.z===0?"x=\\mu+0\\sigma":d.spread?"\\sigma=\\dfrac{x-\\mu}{z}":"z=\\Phi^{-1}("+d.left.toFixed(3)+")"}/></p>
      {pair&&<p><LessonFormula tex={"\\mu=x_1-\\sigma z_1"}/></p>}
      <p data-inverse-report>{d.report}</p>
    </>}
  </div>;
}
