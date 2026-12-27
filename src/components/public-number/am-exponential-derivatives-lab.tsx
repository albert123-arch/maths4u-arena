import type {ActivityProps} from "@/lib/public-activities";
import {curvedExponents,expRateTrial,type AmExponentialDerivativesModel} from "@/lib/public-am-exponential-derivatives-tools";
import {decimal} from "@/lib/public-am-derived-function-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot} from "./am-vector-plane";
import {RatePanel} from "./am-rate-panel";
import s from "./curve-plane.module.css";

export default function AmExponentialDerivativesLab({model,values:v,change}:ActivityProps<AmExponentialDerivativesModel>){
  const d=expRateTrial(model,v);
  const frame={ticks:d.ticks,left:d.left,right:d.right,x:d.x};
  return <div className={s.lab}>
    <p><LessonFormula tex={"y="+d.expression}/></p>
    <RailPlot title={d.panelTitle} desc={d.title+" · "+(d.view===2?d.report:d.guide)}
      lo={-8} hi={8} probe={d.k} move={k=>change(0,k)}
      caption={"x = "+d.mark+(d.chord?" · step "+decimal(d.step):"")}>
      <RatePanel {...frame} label="Function" top={53} bottom={148} fn={t=>d.point(t).y} slope={d.m}
        chord={d.chord?{step:d.step,rate:d.estimate}:undefined} limit={d.top}/>
      <RatePanel {...frame} label="Gradient" top={200} bottom={298} fn={t=>d.point(t).m}
        limit={d.lower} show={d.view!==0}/>
    </RailPlot>
    <p>{d.guide}</p>
    <div>
      <button type="button" onClick={()=>change(0,0)}>Centre</button>
      {d.chord&&<>
        <button type="button" onClick={()=>change(1,(v[1]+1)%5)}>{v[1]===4?"Widen step":"Shrink step"}</button>
        <button type="button" onClick={()=>change(2,1-v[2])}>Flip step</button>
      </>}
      {!d.linear&&!d.bend&&<button type="button" onClick={()=>change(0,d.k===8?-8:8)}>Swap ends</button>}
      {d.lifted&&<button type="button" onClick={()=>change(2,0)}>Remove lift</button>}
      {d.linear&&<button type="button" onClick={()=>change(2,-v[2])}>Flip rate</button>}
      {d.bend&&<button type="button" onClick={()=>change(1,v[1]%curvedExponents.length+1)}>Next curve</button>}
      {d.balance&&<button type="button" onClick={()=>change(2,-v[1])}>Balance at zero</button>}
    </div>
    <Modes view={d.view} choose={n=>change(v.length-1,n)}/>
    {d.view>0&&<p><LessonFormula tex={"\\frac{\\mathrm dy}{\\mathrm dx}="+d.tex}/></p>}
    {d.view===2&&<>
      <p data-exp-rate>{d.report}</p>
      <p>Readings use up to eight decimal places.</p>
    </>}
  </div>;
}
