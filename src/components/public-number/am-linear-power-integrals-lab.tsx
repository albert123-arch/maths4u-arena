import type {ActivityProps} from "@/lib/public-activities";
import {decimal} from "@/lib/public-am-derived-function-tools";
import {bracketFit,bracketGraph,innerTrial,multiplierTrial,rounded,signed,type AmLinearPowerIntegralsModel} from "@/lib/public-am-linear-power-integrals-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import {RatePanel} from "./am-rate-panel";
import s from "./curve-plane.module.css";

type Props=ActivityProps<AmLinearPowerIntegralsModel>;
function Match({values,change}:Props){
  const d=multiplierTrial(values);
  return <div className={s.lab}>
    <p>Target <LessonFormula tex={d.target}/></p>
    <p>Trial <LessonFormula tex={d.attempt}/></p>
    <RailPlot title="Differentiate the trial" desc={d.report} lo={-12} hi={12} probe={d.k}
      move={n=>change(0,n)} caption={"A = "+signed(d.trial)+" · tick size 1/"+d.scale}>
      <text x="220" y="62">A × new power × inner derivative</text>
      <text x="220" y="98">{d.view?signed(d.trial)+" × "+d.next+" × "+d.a+" = "+decimal(d.k):"Which two factors undo A?"}</text>
      {[d.k,d.w].map((n,i)=><g key={i} data-scale={n}>
        <path className={s.grid} d={"M40 "+(141+85*i)+"h360"}/>
        <path d={"M220 "+(141+85*i)+"h"+n*14} strokeWidth="16" stroke={i?copper:jade}/>
        <text x="220" y={180+85*i}>{(i?"Target ":"Derivative ")+decimal(n)}</text>
      </g>)}
      <text x="220" y="306">{d.k===d.w?"Match":"Move A to align the bars"}</text>
    </RailPlot>
    <div>
      <button type="button" onClick={()=>change(0,-d.k)}>Reverse sign</button>
      <button type="button" onClick={()=>change(1,d.i%d.count+1)}>Next target</button>
    </div>
    <Modes view={d.view} choose={n=>change(2,n)}/>
    {d.view>0&&<p>One tick changes the derivative multiplier by 1.</p>}
    {d.view===2&&<><p data-bracket-match>{d.report}</p><p><LessonFormula tex={"F(x)="+d.primitive+"+C"}/></p></>}
  </div>;
}

function ChangeSlope({values,change}:Props){
  const d=innerTrial(values),Y=(u:number)=>211-15*u;
  return <div className={s.lab}>
    <p><LessonFormula tex={"F'(x)="+d.target}/></p>
    <RailPlot title="The inner line" desc={d.report} lo={-5} hi={5} probe={d.k}
      move={n=>change(0,n)} caption={"Inner slope = "+decimal(d.k)}>
      <path d="M55 211H385M220 57V292" className={s.axis}/>
      <text x="399" y="217">x</text><text x="220" y="48">u</text>
      <path data-inner className={s.line} d={"M72 "+Y(d.b-d.a)+"L368 "+Y(d.b+d.a)}/>
      <path d={"M220 "+Y(d.b)+"H368V"+Y(d.b+d.a)} stroke={copper} fill="none" strokeDasharray="5 4" strokeWidth="3"/>
      <circle cx="220" cy={Y(d.b)} r="6" className={s.point}/>
      <circle cx="368" cy={Y(d.b+d.a)} r="6" className={s.partner}/>
      {[-1,0,1].map(x=><text key={x} x={220+148*x} y="317">({decimal(x)}, {decimal(d.b+x*d.a)})</text>)}
    </RailPlot>
    <p><LessonFormula tex={"u="+d.inner}/>. Compare u at 0 and 1. Try a horizontal line.</p>
    <div>
      <button type="button" onClick={()=>change(0,-d.a)}>Flip slope</button>
      <button type="button" onClick={()=>change(0,0)}>Zero slope</button>
      <button type="button" onClick={()=>change(1,d.i%d.count+1)}>Next expression</button>
    </div>
    <Modes view={d.view} choose={n=>change(2,n)}/>
    {d.view>0&&<p>{d.a?"Divide by the signed change in u for one unit of x and by the new power.":"The bracket has a fixed value. Multiply the constant integrand by x."}</p>}
    {d.view===2&&<><p data-slope-change>{d.report}</p><p><LessonFormula tex={"F(x)="+d.primitive+"+C"}/></p></>}
  </div>;
}

function Fit({values,change}:Props){
  const d=bracketFit(values),X=(x:number)=>80+280*(x-d.left)/(d.right-d.left),Y=(n:number)=>175-100*n/d.limit;
  const trace=Array.from({length:121},(_,i)=>{
    const t=d.left+(d.right-d.left)*i/120;
    return (i?"L":"M")+X(t).toFixed(2)+" "+Y(d.fn(t)).toFixed(2);
  }).join("");
  return <div className={s.lab}>
    <p><LessonFormula tex={"F'(x)="+d.target+",\\quad F("+d.start+")="+d.y}/></p>
    <RailPlot title="Slide the curve through the ring" desc={d.report} lo={-6} hi={6} probe={d.k}
      move={n=>change(0,n)} caption={"C = "+decimal(d.k)}>
      <path className={s.axis} d="M54 175H386"/>
      <text x="36" y="181">0</text>
      <path data-fit-bracket className={s.line} d={trace}/>
      {[d.start,d.end].map((t,i)=><g key={i}>
        <path d={"M"+X(t)+" 69V282"} className={s.guide}/>
        <text x={X(t)} y="53">x = {decimal(t)}</text>
        <circle cx={X(t)} cy={Y(d.fn(t))} r="6" className={s.point}/>
        <text x={X(t)} y="308">{d.view?rounded(d.fn(t)):i?"New":"Given"}</text>
      </g>)}
      <circle cx={X(d.start)} cy={Y(d.y)} r="13" stroke={copper} strokeWidth="3" fill="none"/>
    </RailPlot>
    <p>Change C to meet the given point. Predict the height at x = {decimal(d.end)}.</p>
    <div>
      <button type="button" onClick={()=>change(0,d.need)}>Fit point</button>
      <button type="button" onClick={()=>change(1,d.i%d.count+1)}>Next condition</button>
    </div>
    <Modes view={d.view} choose={n=>change(2,n)}/>
    {d.view>0&&<p><LessonFormula tex={"F(x)="+d.primitive+"+C"}/></p>}
    {d.view===2&&<p data-bracket-fit>{d.report}</p>}
  </div>;
}

export default function AmLinearPowerIntegralsLab(props:Props){
  if(props.model==="amBracketMatch")return <Match {...props}/>;
  if(props.model==="amSubstituteSlope")return <ChangeSlope {...props}/>;
  if(props.model==="amFitBracket")return <Fit {...props}/>;
  const {model,values,change}=props,d=bracketGraph(model,values);
  return <div className={s.lab}>
    <p><LessonFormula tex={"F'(x)="+d.target}/></p>
    <RailPlot title={d.root?"Where is the power real?":"Where does the bracket vanish?"}
      desc={d.report} lo={-4} hi={4} probe={d.k} move={n=>change(0,n)} caption={"x = "+d.input+" · bracket = "+decimal(d.u)}>
      <RatePanel {...d.frame} label="Antiderivative F" fn={d.fn} limit={d.top} top={54} bottom={148} slope={d.note?null:d.gradient}/>
      <RatePanel {...d.frame} label="Integrand" fn={d.slope} limit={d.bottom} top={202} bottom={296}/>
      {d.gap&&<path d="M220 54V148M220 202V296" stroke={copper} strokeDasharray="5 4" strokeWidth="3"/>}
    </RailPlot>
    <p>{d.note||"Read the tangent slope above and the integrand below. Change C and compare."}</p>
    <div>
      <button type="button" onClick={()=>change(0,0)}>Test bracket zero</button>
      <button type="button" onClick={()=>change(0,-d.k)}>Other side</button>
      <button type="button" onClick={()=>change(1,d.i%d.count+1)}>Next expression</button>
    </div>
    <Modes view={d.view} choose={n=>change(3,n)}/>
    {d.view>0&&<p><LessonFormula tex={"F(x)="+d.primitive+"+C"}/>{d.gap?" on each permitted interval.":" inside the domain."}</p>}
    {d.view===2&&<p data-bracket-graph>{d.report}</p>}
  </div>;
}
