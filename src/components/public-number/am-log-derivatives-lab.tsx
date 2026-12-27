import type {ActivityProps} from "@/lib/public-activities";
import {logArguments,logRateTrial,type AmLogDerivativesModel} from "@/lib/public-am-log-derivatives-tools";
import {decimal} from "@/lib/public-am-derived-function-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot} from "./am-vector-plane";
import {RatePanel} from "./am-rate-panel";
import s from "./curve-plane.module.css";

export default function AmLogDerivativesLab({model,values:v,change}:ActivityProps<AmLogDerivativesModel>){
  const d=logRateTrial(model,v);
  const frame={ticks:d.ticks,left:d.left,right:d.right,x:d.x,gaps:d.gaps};
  const X=(t:number)=>54+332*(t-d.left)/(d.right-d.left);
  return <div className={s.lab}>
    <p><LessonFormula tex={"y="+d.expression}/></p>
    <RailPlot title={d.title} desc={d.title+" · x = "+decimal(d.x)+" · "+(d.view===2?d.report:d.guide)}
      lo={d.wide?-6:-2} hi={d.wide?6:8} probe={d.k} move={k=>change(0,k)}
      caption={"x = "+decimal(d.x)+(d.chord&&d.y!==null?" · step "+decimal(d.step):"")}>
      {d.excluded.map(({from,to})=><g key={from} fill="currentColor" opacity=".13" data-excluded>
        <rect x={X(from)} y="53" width={X(to)-X(from)} height="95"/>
        <rect x={X(from)} y="200" width={X(to)-X(from)} height="98"/>
      </g>)}
      <RatePanel {...frame} label="Function" top={53} bottom={148} fn={t=>d.point(t).y} slope={d.m}
        chord={d.estimate!==null?{step:d.step,rate:d.estimate}:undefined} limit={d.top}/>
      <RatePanel {...frame} label="Gradient" top={200} bottom={298} fn={t=>d.point(t).m}
        limit={d.lower} show={d.view!==0}/>
    </RailPlot>
    {d.gaps.length>0&&<p>{d.excluded.length?"Shaded regions and dashed vertical guides":"Dashed vertical guides"} mark excluded inputs.</p>}
    <p>{d.guide}</p>
    <div>
      {d.chord&&<>
        <button type="button" onClick={()=>change(1,(v[1]+1)%5)}>{v[1]===4?"Widen step":"Shrink step"}</button>
        <button type="button" onClick={()=>change(2,1-v[2])}>Flip step</button>
      </>}
      {!d.wide&&<button type="button" onClick={()=>change(0,d.k===2?4:2)}>{d.k===2?"Try two":"Try one"}</button>}
      {d.stretch&&<button type="button" onClick={()=>change(2,v[2]%5+1)}>Next inside scale</button>}
      {d.line&&<>
        <button type="button" onClick={()=>change(0,0)}>On boundary</button>
        <button type="button" onClick={()=>change(3,1-v[3])}>Reverse inside</button>
      </>}
      {d.curved&&<button type="button" onClick={()=>change(1,v[1]%logArguments.length+1)}>Next argument</button>}
      {d.wide&&<button type="button" onClick={()=>change(0,d.k?-d.k:1)}>Other side</button>}
      {d.sum&&<button type="button" onClick={()=>change(2,-v[1])}>Balance at one</button>}
    </div>
    <Modes view={d.view} choose={n=>change(v.length-1,n)}/>
    {d.view>0&&<>
      <p><LessonFormula tex={"\\frac{\\mathrm dy}{\\mathrm dx}="+d.tex}/></p>
      <p>Valid for <LessonFormula tex={d.domain}/></p>
    </>}
    {d.view===2&&<>
      <p data-log-rate>{d.report}</p>
      <p>Readings use up to eight decimal places.</p>
    </>}
  </div>;
}
