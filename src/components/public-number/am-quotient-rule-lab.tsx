import type {ActivityProps} from "@/lib/public-activities";
import {quotientTrial,type AmQuotientRuleModel} from "@/lib/public-am-quotient-rule-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot} from "./am-vector-plane";
import {RatePanel} from "./am-rate-panel";
import {FactorPairs,FactorTable,TwoRates} from "./am-two-rates";
import s from "./curve-plane.module.css";

export default function AmQuotientRuleLab({model,values:v,change}:ActivityProps<AmQuotientRuleModel>){
  const d=quotientTrial(model,v);
  const {left,right,limit}=d.frame;
  const top=54,bottom=148,mid=(top+bottom)/2;
  return <div className={s.lab}>
    <p><LessonFormula tex={d.expression}/></p>
    <RailPlot title={d.title} desc={d.title+" · "+d.caption+" · "+(d.view===2?d.report:d.guide)}
      lo={d.lo} hi={d.hi} probe={d.k} move={k=>change(0,k)} caption={d.caption}>
      {d.table?<FactorPairs data={d.data!}/>:<>
        <RatePanel {...d.frame} label="y = u / v" top={top} bottom={bottom}/>
        {d.hole&&<circle data-hole cx={54+(d.hole[0]-left)*332/(right-left)}
          cy={mid-d.hole[1]*(mid-top-6)/limit} r="5" fill="var(--page)" stroke="var(--jade)" strokeWidth="3"/>}
      </>}
      <TwoRates labels={["u′/v","−uv′/v²"]} parts={d.parts} view={d.view}/>
    </RailPlot>
    {(d.table||d.view>0)&&d.data&&<FactorTable data={d.data}/>}
    <p>{d.guide}</p>
    <div>
      {d.table?<button type="button" onClick={()=>change(3,-v[3])}>Reverse bottom rate</button>:
        d.lines?<button type="button" onClick={()=>change(4,1-v[4])}>Reverse bottom slope</button>:
          <button type="button" onClick={()=>change(1,v[1]%d.count+1)}>Next quotient</button>}
      <button type="button" onClick={()=>change(0,0)}>{d.table?"Zero denominator":"Try zero"}</button>
      {d.lines&&<button type="button" onClick={()=>change(0,2*v[3]*(v[4]?1:-1))}>Find gap</button>}
      {d.hole&&!d.lines&&<button type="button" onClick={()=>change(0,2*d.hole![0])}>Test open circle</button>}
    </div>
    <Modes view={d.view} choose={n=>change(v.length-1,n)}/>
    {d.view>0&&<>
      {d.derivatives&&<p><LessonFormula tex={d.derivatives}/></p>}
      <p><LessonFormula tex={"y'=\\frac{u'v-uv'}{v^2},\\quad v\\ne0"}/></p>
      {d.lines&&<p><LessonFormula tex={"u'v-uv'="+d.determinant}/> at every input.</p>}
    </>}
    {d.view===2&&<>
      <p data-quotient-rate>{d.report}</p>
      <p>Diagram values use up to four decimal places. The check uses up to eight.</p>
    </>}
  </div>;
}
