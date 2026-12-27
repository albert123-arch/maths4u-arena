import type {ActivityProps} from "@/lib/public-activities";
import {trigChains,trigRateTrial,type AmTrigDerivativesModel} from "@/lib/public-am-trig-derivatives-tools";
import {decimal} from "@/lib/public-am-derived-function-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot} from "./am-vector-plane";
import {RatePanel} from "./am-rate-panel";
import s from "./curve-plane.module.css";

const ticks:[number,string][]=[[-Math.PI,"−π"],[-Math.PI/2,"−π/2"],[0,"0"],[Math.PI/2,"π/2"],[Math.PI,"π"]];
export default function AmTrigDerivativesLab({model,values:v,change}:ActivityProps<AmTrigDerivativesModel>){
  const d=trigRateTrial(model,v);
  const common={ticks,x:d.x,left:-Math.PI,right:Math.PI,gaps:d.asymptotes};
  return <div className={s.lab}>
    <RailPlot title={d.title} desc={d.title+" · "+(d.view===2?d.report:d.guide)} lo={-12} hi={12} probe={d.k}
      move={k=>change(0,k)} caption={"x = "+d.angle+(d.sine?" · step "+decimal(d.h):"")+" rad"}>
      <RatePanel {...common} label="Function" top={53} bottom={148} fn={t=>d.point(t).y} slope={d.m}
        chord={d.sine?{step:d.h,rate:d.estimate}:undefined} limit={d.top}/>
      <RatePanel {...common} label="Gradient" top={200} bottom={298} fn={t=>d.point(t).m}
        limit={d.lower} show={d.view!==0}/>
    </RailPlot>
    <p>{d.guide}</p>
    <div>
      {d.sine&&<>
        <button type="button" onClick={()=>change(1,(v[1]+1)%5)}>{v[1]===4?"Widen step":"Shrink step"}</button>
        <button type="button" onClick={()=>change(2,1-v[2])}>Flip step</button>
      </>}
      {d.chain&&<button type="button" onClick={()=>change(1,v[1]%trigChains.length+1)}>Next curve</button>}
      {d.mix&&<button type="button" onClick={()=>change(2,-v[2])}>Reverse cosine</button>}
      {model==="amCosineGradient"&&<button type="button" onClick={()=>change(1,-v[1])}>Reverse multiplier</button>}
      <button type="button" onClick={()=>change(0,d.k>6?d.k-18:d.k+6)}>Quarter turn</button>
    </div>
    <Modes view={d.view} choose={n=>change(v.length-1,n)}/>
    {d.view>0&&<p><LessonFormula tex={"\\frac{\\mathrm dy}{\\mathrm dx}="+d.tex}/></p>}
    {d.view===2&&<>
      <p data-trig-rate>{d.report}</p>
      <p>Values shown to at most eight decimal places.</p>
    </>}
  </div>;
}
