import type {ActivityProps} from "@/lib/public-activities";
import {stationaryTrial,type AmStationaryPointsModel} from "@/lib/public-am-stationary-points-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot} from "./am-vector-plane";
import {RatePanel} from "./am-rate-panel";
import s from "./curve-plane.module.css";

export default function AmStationaryPointsLab({model,values:v,change}:ActivityProps<AmStationaryPointsModel>){
  const d=stationaryTrial(model,v);
  const {left,right}=d.frame;
  const X=(x:number)=>54+332*(x-left)/(right-left),Y=(y:number)=>101-41*y/d.top;
  const hole=d.curve.hole;
  return <div className={s.lab}>
    <p><LessonFormula tex={"y="+d.curve.tex}/></p>
    {d.curve.domain&&<p>Allowed inputs <LessonFormula tex={d.curve.domain}/></p>}
    <RailPlot title="Find the horizontal tangent" desc={"x = "+d.input+" · "+(d.view===2?d.report:d.guide)}
      lo={d.lo} hi={d.hi} probe={d.k} move={k=>change(0,k)} caption={"x = "+d.input}>
      <RatePanel {...d.frame} label="Function" top={54} bottom={148} fn={d.fn} slope={d.m} limit={d.top}/>
      <RatePanel {...d.frame} label="Gradient" top={200} bottom={298} fn={d.slope} limit={d.lower} show={d.view>0}/>
      {hole&&[Y(hole[1]),249].map(y=><circle key={y} data-open cx={X(hole[0])} cy={y}
        r="5" fill="var(--page)" stroke="var(--jade)" strokeWidth="3"/>)}
      {d.view===2&&d.curve.roots.map(x=><g key={x} data-stationary>
        <circle cx={X(x)} cy={Y(d.curve.value(x))} r="7" fill="none" stroke="var(--copper)" strokeWidth="2"/>
        <circle cx={X(x)} cy="249" r="7" fill="none" stroke="var(--copper)" strokeWidth="2"/>
      </g>)}
    </RailPlot>
    <p>{d.guide}</p>
    <div>
      {d.vertex?<button type="button" onClick={()=>change(2,v[2]===4?-4:v[2]+1)}>Change constant</button>:
        <button type="button" onClick={()=>change(1,v[1]%d.count+1)}>Next curve</button>}
      <button type="button" onClick={()=>change(0,0)}>Try zero</button>
      {d.view===2&&d.indices.length>0&&<button type="button" onClick={()=>change(0,d.next)}>
        {d.indices.length===1?"Go to point":"Next point"}
      </button>}
    </div>
    <Modes view={d.view} choose={n=>change(v.length-1,n)}/>
    {d.view>0&&<p><LessonFormula tex={"y'="+d.curve.rule}/></p>}
    {d.view===2&&<>
      <p data-stationary-check>{d.report}</p>
      <p>{d.summary}</p>
      <p>Readings use up to eight decimal places.</p>
    </>}
  </div>;
}
