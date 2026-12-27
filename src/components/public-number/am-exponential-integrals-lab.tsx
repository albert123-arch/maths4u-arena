import type {ActivityProps} from "@/lib/public-activities";
import {decimal} from "@/lib/public-am-derived-function-tools";
import {expChanges,expIntegralGraph,expPointTrial,expScaleTrial,signedExp,type AmExponentialIntegralsModel} from "@/lib/public-am-exponential-integrals-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import {RatePanel} from "./am-rate-panel";
import s from "./curve-plane.module.css";

type Props=ActivityProps<AmExponentialIntegralsModel>;
function Scale({values,change}:Props){
  const d=expScaleTrial(values),limit=Math.max(Math.abs(d.product),Math.abs(d.w))*Math.E;
  const Y=(y:number)=>172-103*y/limit;
  const path=(a:number)=>Array.from({length:121},(_,i)=>{
    const u=i/60-1;
    return (i?"L":"M")+(220+155*u).toFixed(2)+" "+Y(a*Math.exp(u)).toFixed(2);
  }).join("");
  return <div className={s.lab}>
    <p>Target <LessonFormula tex={d.target}/></p>
    <p>Trial <LessonFormula tex={"F(x)="+d.attempt}/></p>
    <RailPlot title="Compare derivatives at exponent u" desc={d.report} lo={-12} hi={12} probe={d.k}
      move={n=>change(0,n)} caption={"A = "+signedExp(d.trial)+" · rate of u = "+decimal(d.a)}>
      <text x="220" y="52">{d.product===d.w?"Matched for every u":"Solid target · dashed trial"}</text>
      <path d="M50 172H390M220 65V279" className={s.axis}/>
      <path data-exp-target d={path(d.w)} fill="none" strokeWidth="5" stroke={jade}/>
      <path data-exp-trial d={path(d.product)} fill="none" stroke={copper} strokeDasharray="7 4" strokeWidth="3"/>
      <circle cx="220" cy={Y(d.w)} r="9" fill="none" stroke={jade} strokeWidth="3"/>
      <circle cx="220" cy={Y(d.product)} r="5" fill={copper}/>
      {[-1,0,1].map(t=><text key={t} x={220+155*t} y="307">u = {decimal(t)}</text>)}
    </RailPlot>
    <p>At u = 0 the exponential is 1. Move A until the dot meets the ring and both traces coincide.</p>
    <div>
      <button type="button" onClick={()=>change(0,-d.k)}>Reverse sign</button>
      <button type="button" onClick={()=>change(1,d.i%d.count+1)}>Next target</button>
    </div>
    <Modes view={d.view} choose={n=>change(2,n)}/>
    {d.view>0&&<p>At u = 0 the trial derivative is {decimal(d.product)}. The target is {decimal(d.w)}.</p>}
    {d.view===2&&<><p data-exp-match>{d.report}</p><p><LessonFormula tex={"F(x)="+d.primitive+"+C"}/></p></>}
  </div>;
}

function Changes({values,change}:Props){
  const d=expChanges(values),Y=(v:number)=>174-101*v/d.limit;
  const tag=(j:number)=>j===0?"0":j===1?"h":j===-1?"−h":decimal(j)+"h";
  return <div className={s.lab}>
    <p><LessonFormula tex={"F'(x)="+d.target+",\\quad h="+d.step}/></p>
    <RailPlot title="Signed changes over equal steps" desc={d.report} lo={-3} hi={3} probe={d.k}
      move={n=>change(0,n)} caption={"Start x = "+tag(d.k)}>
      <path className={s.axis} d="M50 174H390"/>
      <text x="30" y="180">0</text>
      {[d.first,d.second].map((v,i)=><g key={i} data-exp-change={i}>
        <text x={130+i*180} y="54">{tag(d.k+i)+" to "+tag(d.k+i+1)}</text>
        <path d={"M"+(130+i*180)+" 174V"+Y(v)} stroke={i?copper:jade} strokeWidth="58"/>
        <text x={130+i*180} y="310">{d.view?signedExp(i?d.two:d.one):i?"Second":"First"}</text>
      </g>)}
    </RailPlot>
    <p>Bar heights share a scale that adapts to each pair. Up means increase. Down means decrease.</p>
    <div>
      <button type="button" onClick={()=>change(0,0)}>Start at zero</button>
      <button type="button" onClick={()=>change(1,d.i%d.count+1)}>Next rate</button>
    </div>
    <Modes view={d.view} choose={n=>change(2,n)}/>
    {d.view>0&&<p>Subtract successive values of <LessonFormula tex={d.primitive+"+C"}/>. Compare the second change with the first.</p>}
    {d.view===2&&<p data-exp-steps>{d.report}</p>}
  </div>;
}

function Fit({values,change}:Props){
  const d=expPointTrial(values),X=(x:number)=>80+280*(x-d.left)/(d.right-d.left),Y=(n:number)=>175-100*n/d.limit;
  const trace=Array.from({length:121},(_,i)=>{
    const t=d.left+(d.right-d.left)*i/120;
    return (i?"L":"M")+X(t).toFixed(2)+" "+Y(d.fn(t)).toFixed(2);
  }).join("");
  return <div className={s.lab}>
    <p><LessonFormula tex={"F'(x)="+d.target+",\\quad F("+d.first+")="+d.y}/></p>
    <RailPlot title="Slide the curve through the ring" desc={d.report} lo={-5} hi={5} probe={d.k}
      move={n=>change(0,n)} caption={"C = "+decimal(d.k)}>
      <path className={s.axis} d="M54 175H386"/>
      <text x="36" y="181">0</text>
      <path data-fit-exponential className={s.line} d={trace}/>
      {[d.start,d.end].map((t,i)=><g key={i}>
        <path d={"M"+X(t)+" 69V282"} className={s.guide}/>
        <text x={X(t)} y="53">{i?"New input":"Given input"}</text>
        <circle cx={X(t)} cy={Y(d.fn(t))} r="6" className={s.point}/>
        <text x={X(t)} y="308">{d.view?decimal(d.fn(t)):"?"}</text>
      </g>)}
      <circle cx={X(d.start)} cy={Y(d.y)} r="13" stroke={copper} strokeWidth="3" fill="none"/>
    </RailPlot>
    <p>Change C to meet the given point. Predict the height at <LessonFormula tex={"x="+d.last}/>.</p>
    <div>
      <button type="button" onClick={()=>change(0,d.need)}>Fit point</button>
      <button type="button" onClick={()=>change(1,d.i%d.count+1)}>Next condition</button>
    </div>
    <Modes view={d.view} choose={n=>change(2,n)}/>
    {d.view>0&&<><p><LessonFormula tex={"F(x)="+d.primitive+"+C"}/></p><p>At the new input <LessonFormula tex={d.power+"="+d.ratio}/>.</p></>}
    {d.view===2&&<p data-exponential-fit>{d.report}</p>}
  </div>;
}

export default function AmExponentialIntegralsLab(props:Props){
  if(props.model==="amExponentialScale")return <Scale {...props}/>;
  if(props.model==="amExponentialPoint")return <Fit {...props}/>;
  if(props.model==="amExponentialIntervals")return <Changes {...props}/>;
  const {model,values,change}=props,d=expIntegralGraph(model,values);
  return <div className={s.lab}>
    <p><LessonFormula tex={"F'(x)="+d.target}/></p>
    <RailPlot title={d.sum?"Add the two contributions":"Check a negative inner rate"}
      desc={d.report} lo={-4} hi={4} probe={d.k} move={n=>change(0,n)} caption={"x = "+d.input+" · exponent = "+decimal(d.u(d.x))}>
      <RatePanel {...d.frame} label="Antiderivative F" fn={d.fn} limit={d.top} top={54} bottom={148} slope={d.gradient}/>
      <RatePanel {...d.frame} label="Integrand" fn={d.slope} limit={d.bottom} top={202} bottom={296}/>
    </RailPlot>
    <p>Read the upper tangent and the lower dot. Change C to test which reading stays fixed.</p>
    <div>
      <button type="button" onClick={()=>change(0,0)}>Set exponent to zero</button>
      <button type="button" onClick={()=>change(2,d.c===3?-3:d.c+1)}>{d.c===3?"Set C to −3":"Raise curve"}</button>
      <button type="button" onClick={()=>change(1,d.i%d.count+1)}>Next expression</button>
    </div>
    <Modes view={d.view} choose={n=>change(3,n)}/>
    {d.view>0&&<p><LessonFormula tex={"F(x)="+d.primitive+"+C"}/></p>}
    {d.view===2&&<p data-exp-graph>{d.report}</p>}
  </div>;
}
