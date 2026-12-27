import type {ActivityProps} from "@/lib/public-activities";
import {decimal} from "@/lib/public-am-derived-function-tools";
import {intervalTrial,logFactorTrial,logFitTrial,logGraphTrial,type AmLogIntegralsModel} from "@/lib/public-am-log-integrals-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import {RatePanel} from "./am-rate-panel";
import s from "./curve-plane.module.css";

type Props=ActivityProps<AmLogIntegralsModel>;
function Factor({values,change}:Props){
  const d=logFactorTrial(values);
  return <div className={s.lab}>
    <p>Target <LessonFormula tex={d.target}/></p>
    <p>Trial <LessonFormula tex={d.trial}/></p>
    <RailPlot title="Differentiate the log term" desc={d.report} lo={-15} hi={15} probe={d.k}
      move={n=>change(0,n)} caption={"Multiplier = "+d.selected.replace("-","−")}>
      <text x="220" y="65">Inner derivative {d.view?decimal(d.a):"?"}</text>
      <path d="M220 121V164M220 225V267" className={s.axis}/>
      {[d.product,d.n].map((n,i)=><g key={i} data-numerator={n}>
        <text x="220" y={113+103*i}>{(i?"Target numerator ":"Trial numerator ")+decimal(n)}</text>
        <path d={"M55 "+(139+i*103)+"h330"} className={s.grid}/>
        <path d={"M220 "+(139+i*103)+"h"+n*11} stroke={i?copper:jade} strokeWidth="14"/>
      </g>)}
      <text x="220" y="309">{d.matched?"Match":"One tick = 1/"+Math.abs(d.a)}</text>
    </RailPlot>
    <p>Match the bars. Check the sign of the inner derivative before dividing.</p>
    <div>
      <button type="button" onClick={()=>change(0,-d.k)}>Reverse sign</button>
      <button type="button" onClick={()=>change(1,d.i%d.count+1)}>Next target</button>
    </div>
    <Modes view={d.view} choose={n=>change(2,n)}/>
    {d.view>0&&<p><LessonFormula tex={"\\frac{\\mathrm d}{\\mathrm dx}"+d.log+"=\\frac{"+d.a+"}{"+d.inner+"}"}/></p>}
    {d.view===2&&<><p data-log-factor>{d.report}</p><p><LessonFormula tex={"F(x)="+d.answer+"+C"}/></p></>}
  </div>;
}

function Interval({values,change}:Props){
  const d=intervalTrial(values),X=(v:number)=>220+34*v;
  return <div className={s.lab}>
    <p><LessonFormula tex={"F'(x)="+d.target}/></p>
    <RailPlot title="Can the heights be compared?" desc={d.report} lo={-10} hi={10} probe={d.k}
      move={n=>change(0,n)} caption={"End x = "+decimal(d.end)}>
      <text x="220" y="60">Start {decimal(d.from)} · end {decimal(d.end)}</text>
      <rect x="50" y="100" width={X(d.pole)-50} height="96" fill={jade} fillOpacity=".12"/>
      <rect x={X(d.pole)} y="100" width={390-X(d.pole)} height="96" fill={copper} fillOpacity=".13"/>
      <path className={s.axis} d="M50 148H390"/>
      <path d={"M"+X(d.pole)+" 79V197"} className={s.other}/>
      <path d={"M"+X(d.from)+" 112V148H"+X(d.end)+"V184"} className={s.line}/>
      <circle data-start className={s.partner} cx={X(d.from)} cy="112" r="8"/>
      <circle data-end className={s.point} cx={X(d.end)} cy="184" r="8"/>
      <circle data-hole cx={X(d.pole)} cy="148" r="7" fill="var(--page)" stroke={copper} strokeWidth="3"/>
      {Array.from({length:11},(_,n)=>n-5).map(n=><text x={X(n)} y="218" key={n}>{decimal(n)}</text>)}
      <text x="220" y="264">Excluded input {d.zero.replace("-","−")}</text>
      <text x="220" y="306">{d.view?"Denominators "+decimal(d.u)+" and "+decimal(d.w):"Watch the open circle"}</text>
    </RailPlot>
    <p>The upper dot is the start. The lower dot is the end. Move the end along the rail in half steps.</p>
    <div>
      <button type="button" onClick={()=>change(2,d.k)}>Start here</button>
      <button type="button" onClick={()=>change(0,2*d.pole)}>Test the gap</button>
      <button type="button" onClick={()=>change(1,d.i%d.count+1)}>Next rule</button>
    </div>
    <Modes view={d.view} choose={n=>change(3,n)}/>
    {d.view>0&&<p><LessonFormula tex={"F(x)="+d.answer+"+C"}/></p>}
    {d.view===2&&<p data-log-interval>{d.report}</p>}
  </div>;
}

function Fit({values,change}:Props){
  const d=logFitTrial(values),Y=(n:number)=>178-10*n;
  return <div className={s.lab}>
    <p><LessonFormula tex={"F'(x)="+d.target+",\\quad F("+d.x+")="+d.y}/></p>
    <RailPlot title="Lift the two heights together" desc={d.report} lo={-6} hi={6} probe={d.k}
      move={n=>change(0,n)} caption={"C = "+decimal(d.k)}>
      <text x="137" y="57">x = {decimal(d.x)}</text><text x="306" y="57">x = {decimal(d.end)}</text>
      <path d="M60 178H388" className={s.axis}/>
      <text x="43" y="184">0</text>
      {[d.height,d.finish].map((h,i)=><g key={i}>
        <path d={"M"+(137+169*i)+" 178V"+Y(h)} stroke={jade} strokeWidth="18"/>
        <circle cx={137+169*i} cy={Y(h)} r="6" className={s.point}/>
        <text x={137+169*i} y="309">{d.view?decimal(Number(h.toFixed(4))):"?"}</text>
      </g>)}
      <circle data-fit-target cx="137" cy={Y(d.y)} r="13" fill="none" stroke={copper} strokeWidth="3"/>
    </RailPlot>
    <p>Move C until the left dot meets the ring. Predict the new height on the right.</p>
    <div>
      <button type="button" onClick={()=>change(0,0)}>Zero constant</button>
      <button type="button" onClick={()=>change(1,d.i%d.count+1)}>Next point</button>
    </div>
    <Modes view={d.view} choose={n=>change(2,n)}/>
    {d.view>0&&<p><LessonFormula tex={"F(x)="+d.answer+"+C"}/></p>}
    {d.view===2&&<p data-log-fit>{d.report}</p>}
  </div>;
}

export default function AmLogIntegralsLab(props:Props){
  if(props.model==="amLogFactor")return <Factor {...props}/>;
  if(props.model==="amLogInterval")return <Interval {...props}/>;
  if(props.model==="amLogFit")return <Fit {...props}/>;
  const {model,values,change}=props,d=logGraphTrial(model,values),gap=220+d.pole*332/6;
  return <div className={s.lab}>
    <p><LessonFormula tex={"F'(x)="+d.target}/></p>
    <RailPlot title={d.branch?"Two independent constants":"Check the recovered curve"}
      desc={d.report} lo={-6} hi={6} probe={d.k} move={n=>change(0,n)} caption={"x = "+decimal(d.x)+" · gap at "+decimal(d.pole)}>
      <RatePanel {...d.frame} label="Antiderivative F" fn={d.fn} limit={d.top} top={54} bottom={148} slope={d.m}/>
      <RatePanel {...d.frame} label="Integrand" fn={d.slope} limit={d.bottom} top={202} bottom={296}/>
      <path d={"M"+gap+" 54V148M"+gap+" 202V296"} stroke={copper} strokeDasharray="5 4" strokeWidth="3"/>
    </RailPlot>
    {d.branch?<p>Left C = {decimal(d.i)} · Right C = {decimal(d.j)}. Lift one branch and watch the gradient below.</p>:
      <p>Test the excluded input. Compare a tangent with the lower reading on each side.</p>}
    <div>
      {d.branch?<button type="button" onClick={()=>change(1,d.i===4?0:d.i+1)}>{d.i===4?"Reset left":"Raise left"}</button>:
        <button type="button" onClick={()=>change(1,d.i%d.count+1)}>Next expression</button>}
      {d.branch&&<button type="button" onClick={()=>change(2,d.j===4?0:d.j+1)}>{d.j===4?"Reset right":"Raise right"}</button>}
      <button type="button" onClick={()=>change(0,2*d.pole)}>Test the gap</button>
    </div>
    <Modes view={d.view} choose={n=>change(3,n)}/>
    {d.view>0&&<p><LessonFormula tex={"F(x)="+d.answer+"+C"}/></p>}
    {d.view===2&&<p data-log-graph>{d.report}</p>}
  </div>;
}
