import type {ActivityProps} from "@/lib/public-activities";
import {testTrial,type AmDerivativeTestsModel} from "@/lib/public-am-derivative-tests-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot} from "./am-vector-plane";
import {RatePanel} from "./am-rate-panel";
import s from "./curve-plane.module.css";

export default function AmDerivativeTestsLab({model,values,change}:ActivityProps<AmDerivativeTestsModel>){
  const d=testTrial(model,values);
  const first=d.panel===1;
  return <div className={s.lab}>
    <p><LessonFormula tex={"f(x)="+d.curve.tex}/>{d.curve.positive&&" for x > 0"}</p>
    <RailPlot title={"Stationary input c = "+d.centre} desc={d.probe+" · "+(d.view===2?d.report:d.guide)}
      lo={-d.hi} hi={d.hi} probe={d.k} move={n=>change(0,n)} caption={"Probe x = "+d.input}>
      <RatePanel {...d.frame} label="Height relative to f(c)" top={55} bottom={146}
        fn={d.relative} limit={d.top} slope={d.slope}/>
      <RatePanel {...d.frame} label={first?"Gradient f′":"Second derivative f″"} top={203} bottom={296}
        fn={d.lower} limit={d.limit}/>
    </RailPlot>
    <p>{d.guide}</p>
    <div>
      <button type="button" onClick={()=>change(0,-1)}>Test left</button>
      <button type="button" onClick={()=>change(0,0)}>At c</button>
      <button type="button" onClick={()=>change(0,1)}>Test right</button>
      <button type="button" onClick={()=>change(2,first?2:1)}>{first?"Show second derivative":"Show gradient"}</button>
      <button type="button" onClick={()=>change(1,d.index%d.count+1)}>Next point</button>
    </div>
    <Modes view={d.view} choose={n=>change(3,n)}/>
    {d.view>0&&<>
      <p>The upper graph measures height from the stationary point. The dashed line is the tangent at the probe.</p>
      <p><LessonFormula tex={first?"f'(x)="+d.curve.first:"f''(x)="+d.curve.second}/></p>
      <p data-probe-values>{d.probe}</p>
    </>}
    {d.view===2&&<>
      <table data-signs>
        <caption>Signs close to c = {d.centre}</caption>
        <thead><tr><th scope="col">Input</th><th scope="col">Left</th><th scope="col">At c</th><th scope="col">Right</th></tr></thead>
        <tbody>
          <tr><th scope="row">Sign of f′</th><td>{d.before?"+":"−"}</td><td>0</td><td>{d.after?"+":"−"}</td></tr>
          <tr><th scope="row">Function f</th><td>{d.before?"rises":"falls"}</td><td>{d.nature}</td><td>{d.after?"rises":"falls"}</td></tr>
        </tbody>
      </table>
      <p data-turn-check>{d.report}</p>
      <p>Readings use up to eight decimal places.</p>
    </>}
  </div>;
}
