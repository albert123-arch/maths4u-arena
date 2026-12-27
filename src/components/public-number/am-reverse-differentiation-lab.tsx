import type {ActivityProps} from "@/lib/public-activities";
import {recoverTrial,undoTrial,type AmReverseDifferentiationModel} from "@/lib/public-am-reverse-differentiation-tools";
import {decimal} from "@/lib/public-am-derived-function-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import {RatePanel} from "./am-rate-panel";
import s from "./curve-plane.module.css";

function Multiplier({values,change}:ActivityProps<AmReverseDifferentiationModel>){
  const d=undoTrial(values),end=(v:number)=>220+7*v;
  return <div className={s.lab}>
    <p>Target <LessonFormula tex={d.question}/></p>
    <p>Trial <LessonFormula tex={d.attempt}/></p>
    <RailPlot title="Match the derivative" desc={d.attempt+" · "+d.report} lo={-d.limit} hi={d.limit}
      probe={d.k} move={n=>change(0,n)} caption={"Trial coefficient = "+decimal(d.a)}>
      <text x="220" y="64">Multiply by the power {d.power}</text>
      <path d="M220 80V267" className={s.grid}/>
      {([[d.actual,"Trial derivative",jade],[d.target,"Target",copper]] as const).map(([n,name,colour],i)=>{
        const y=128+104*i;
        return <g key={i} data-factor={n}>
          <text x="220" y={y-21}>{name+" · "+decimal(n)}</text>
          <path className={s.grid} d={"M44 "+y+"H396"}/>
          <path d={"M220 "+y+"H"+end(n)} stroke={colour} strokeWidth="12"/>
          <circle cx={end(n)} cy={y} r="7" fill={colour}/>
        </g>;
      })}
      <text x="52" y="275">−24</text><text x="220" y="275">0</text><text x="388" y="275">24</text>
      <text x="220" y="314">{d.match?"Coefficients match":"Move the rail to match the bars"}</text>
    </RailPlot>
    <p>Each tick changes the trial coefficient by one half.</p>
    <div>
      <button type="button" onClick={()=>change(1,d.i%d.count+1)}>Next target</button>
      <button type="button" onClick={()=>change(0,-d.k)}>Flip sign</button>
    </div>
    <Modes view={d.view} choose={n=>change(2,n)}/>
    {d.view>0&&<p>Trial derivative <LessonFormula tex={d.derivative}/></p>}
    {d.view===2&&<p data-undo-check>{d.report}</p>}
  </div>;
}

export default function AmReverseDifferentiationLab({model,values,change}:ActivityProps<AmReverseDifferentiationModel>){
  if(model==="amUndoFactor")return <Multiplier model={model} values={values} change={change}/>;
  const d=recoverTrial(model,values),constantIndex=d.fit?0:2,max=d.fit?10:6;
  const X=(x:number)=>220+x*83,Y=(n:number)=>101-41*n/d.top,Z=(n:number)=>249-41*n/d.bottom;
  return <div className={s.lab}>
    <p><LessonFormula tex={d.question}/></p>
    {d.condition&&<p><LessonFormula tex={d.condition}/></p>}
    <RailPlot title={d.twice?"Fit a slope and a height":d.fit?"Fit a height":d.delta?"End minus start":"A family of curves"}
      desc={d.caption+" · "+(d.view===2?d.report:d.guide)} lo={-d.hi} hi={d.hi} probe={d.k} move={n=>change(0,n)} caption={d.caption}>
      <RatePanel {...d.frame} x={d.x} fn={d.value} label="Curve F" limit={d.top}
        top={54} bottom={148} slope={d.twice||d.delta?null:d.gradient}/>
      <RatePanel {...d.frame} x={d.twice?d.t:d.x} fn={d.slope} label="Gradient F′" limit={d.bottom} top={202} bottom={296}/>
      {(d.fit||d.twice)&&<circle data-height-target cx={X(d.x)} cy={Y(d.want)} r="8" stroke={jade} strokeWidth="3" fill="none"/>}
      {d.twice&&<circle data-rate-target cx={X(d.t)} cy={Z(d.rate)} r="8" stroke={jade} strokeWidth="3" fill="none"/>}
      {d.delta&&<g data-difference>
        <circle cx={X(d.start)} cy={Y(d.value(d.start))} r="7" stroke={copper} strokeWidth="2" fill="none"/>
        <path className={s.guide} d={"M"+X(d.start)+" "+Y(d.value(d.start))+"H"+X(d.x)+"V"+Y(d.finish)}/>
      </g>}
    </RailPlot>
    <p>{d.guide}</p>
    <div>
      <button type="button" disabled={d.constant<=-max} onClick={()=>change(constantIndex,d.constant-1)}>Lower curve</button>
      <button type="button" disabled={d.constant>=max} onClick={()=>change(constantIndex,d.constant+1)}>Raise curve</button>
      <button type="button" onClick={()=>change(1,d.i%d.count+1)}>{d.fit||d.twice?"Next condition":"Next family"}</button>
      {d.view===2&&d.fit&&<button type="button" onClick={()=>change(0,d.requiredConstant)}>Fit point</button>}
    </div>
    <Modes view={d.view} choose={n=>change(values.length-1,n)}/>
    {d.view>0&&<>
      <p><LessonFormula tex={d.attempt}/></p>
      {d.twice&&<p><LessonFormula tex={d.first}/></p>}
      <p>{d.twice?"A = "+decimal(d.linear)+" · B = ":"C = "}{decimal(d.constant)}</p>
    </>}
    {d.view===2&&<p data-recovery-check>{d.report}</p>}
  </div>;
}
