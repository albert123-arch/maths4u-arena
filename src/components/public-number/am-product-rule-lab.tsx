import type {ActivityProps} from "@/lib/public-activities";
import {productTrial,type AmProductRuleModel} from "@/lib/public-am-product-rule-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot} from "./am-vector-plane";
import {RatePanel} from "./am-rate-panel";
import {FactorPairs,FactorTable,TwoRates} from "./am-two-rates";
import s from "./curve-plane.module.css";

function AreaGrowth({data,step}:{data:[number,number,number,number];step:number}){
  const [u,du,v,dv]=data,w=18*u,h=18*v,a=18*du*step,b=18*dv*step;
  const left=220-(w+a)/2,top=176-h;
  return <g data-growth>
    <rect x={left} y={top} width={w} height={h} fill="currentColor" opacity=".1"/>
    <rect x={left+w} y={top} width={a} height={h} fill="var(--jade)" data-width-strip/>
    <rect x={left} y={top-b} width={w} height={b} fill="var(--copper)" data-height-strip/>
    <rect x={left+w} y={top-b} width={a} height={b} fill="currentColor" data-corner/>
    <rect x={left} y={top} width={w} height={h} className={s.axis}/>
    <text x="71" y="85">u = {u}</text>
    <text x="71" y="121">u′ = {du}</text>
    <text x="369" y="85">v = {v}</text>
    <text x="369" y="121">v′ = {dv}</text>
  </g>;
}
export default function AmProductRuleLab({model,values:v,change}:ActivityProps<AmProductRuleModel>){
  const d=productTrial(model,v);
  return <div className={s.lab}>
    <p><LessonFormula tex={d.expression}/></p>
    <RailPlot title={d.title} desc={d.title+" · "+d.caption+" · "+(d.view===2?d.report:d.guide)}
      lo={d.lo} hi={d.hi} probe={d.k} move={k=>change(0,k)} caption={d.caption}>
      {d.area?<AreaGrowth data={d.data!} step={d.step}/>:d.table?<FactorPairs data={d.data!}/>:
        <RatePanel {...d.frame} label="y = uv" top={54} bottom={148}/>}
      <TwoRates labels={["u′v","uv′"]} parts={d.parts} view={d.view}/>
    </RailPlot>
    {(d.table||d.view>0&&!d.area)&&d.data&&<FactorTable data={d.data}/>}
    <p>{d.guide}</p>
    <div>
      {d.area?<button type="button" onClick={()=>change(0,(d.k+1)%6)}>{d.k===5?"Widen step":"Shrink step"}</button>:
        d.table?<button type="button" onClick={()=>change(0,-d.k)}>Reverse first rate</button>:
          <button type="button" onClick={()=>change(1,v[1]%d.count+1)}>Next product</button>}
      {d.area?<button type="button" onClick={()=>change(4,0)}>Fix height</button>:
        d.table?<button type="button" onClick={()=>change(1,0)}>Zero first value</button>:
          <button type="button" onClick={()=>change(0,0)}>Try zero</button>}
    </div>
    <Modes view={d.view} choose={n=>change(v.length-1,n)}/>
    {d.view>0&&<>
      {d.derivatives&&<p><LessonFormula tex={d.derivatives}/></p>}
      <p><LessonFormula tex={d.area?"A'=u'v+uv'":"y'=u'v+uv'"}/></p>
      {d.area&&<p><LessonFormula tex={"\\frac{\\Delta A}{h}=A'+u'v'h"}/> for constant side rates and step h.</p>}
    </>}
    {d.view===2&&<>
      <p data-product-rate>{d.report}</p>
      <p>Diagram values use up to four decimal places. The check uses up to eight.</p>
    </>}
  </div>;
}
