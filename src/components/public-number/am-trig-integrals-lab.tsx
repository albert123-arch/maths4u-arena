import type {ActivityProps} from "@/lib/public-activities";
import {decimal} from "@/lib/public-am-derived-function-tools";
import {radLabel} from "@/lib/public-am-trig-derivatives-tools";
import {angleTex,pairIntegral,trigIntegralGraph,trigPoint,type AmTrigIntegralsModel} from "@/lib/public-am-trig-integrals-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import {RatePanel} from "./am-rate-panel";
import s from "./curve-plane.module.css";

type Props=ActivityProps<AmTrigIntegralsModel>;
function Pair({values,change}:Props){
  const d=pairIntegral(values),X=(c:number)=>220+20*c/d.a,Y=(j:number)=>172-20*j/d.a;
  return <div className={s.lab}>
    <p>Target <LessonFormula tex={d.target}/></p>
    <p>Trial <LessonFormula tex={"F(x)="+(d.attempt==="0"?"":d.attempt+"+")+"C"}/></p>
    <RailPlot title="Where does the derivative land?" desc={d.report} lo={-5} hi={5} probe={d.k}
      move={n=>change(0,n)} caption={"Trial cos "+decimal(d.k)+" · sin "+decimal(d.j)}>
      <text x="220" y="51">Sine ↑</text>
      {Array.from({length:11},(_,n)=>d.a*(n-5)).map(v=><path key={v} className={v?s.grid:s.axis}
        d={"M120 "+Y(v)+"H320M"+X(v)+" 72V272"}/>)}
      <text x="374" y="178">Cosine →</text>
      <text x="85" y="78">{5*d.a}</text>
      <text x="85" y="278">{decimal(-5*d.a)}</text>
      <text x="220" y="309">{d.match?"Match":"One square = "+d.a}</text>
      <path d={"M220 172H"+X(d.cos)+"V"+Y(d.sin)} stroke={jade} fill="none" strokeWidth="3" strokeDasharray="4 3"/>
      <circle data-pair-ring cx={X(d.q)} cy={Y(d.p)} r="12" fill="none" stroke={copper} strokeWidth="3"/>
      <circle data-pair-dot cx={X(d.cos)} cy={Y(d.sin)} className={s.point} r="6"/>
    </RailPlot>
    <p>Move the derivative dot to the ring. The bottom rail adjusts the cosine coefficient of F.</p>
    <div>
      <button type="button" disabled={d.j===-5} onClick={()=>change(1,d.j-1)}>Less sine</button>
      <button type="button" disabled={d.j===5} onClick={()=>change(1,d.j+1)}>More sine</button>
      <button type="button" onClick={()=>change(2,d.i%d.count+1)}>Next target</button>
    </div>
    <Modes view={d.view} choose={n=>change(3,n)}/>
    {d.view>0&&<p><LessonFormula tex={"F'(x)="+d.derivative}/>. Read the cosine coefficient first, then the sine coefficient.</p>}
    {d.view===2&&<p data-wave-pair>{d.report}</p>}
  </div>;
}

function Fit({values,change}:Props){
  const d=trigPoint(values),X=(t:number)=>80+280*(t-d.left)/(d.right-d.left),Y=(n:number)=>175-101*n/d.limit;
  const path=Array.from({length:121},(_,i)=>{
    const t=d.left+(d.right-d.left)*i/120;
    return (i?"L":"M")+X(t).toFixed(2)+" "+Y(d.fn(t)).toFixed(2);
  }).join("");
  return <div className={s.lab}>
    <p><LessonFormula tex={"F'(x)="+d.target}/></p>
    <p><LessonFormula tex={"F("+angleTex(d.t)+")="+d.y}/>. Find <LessonFormula tex={"F("+angleTex(d.v)+")"}/>.</p>
    <RailPlot title="Translate without changing slope" desc={d.report} lo={-5} hi={5} probe={d.k}
      move={n=>change(0,n)} caption={"C = "+decimal(d.k)}>
      <path className={s.axis} d="M54 175H386"/>
      <text x="36" y="181">0</text>
      <path className={s.line} data-wave-fit d={path}/>
      {[d.start,d.end].map((t,i)=><g key={i}>
        <text x={X(t)} y="53">x = {radLabel(i?d.v:d.t)}</text>
        <path className={s.guide} d={"M"+X(t)+" 67V284"}/>
        <circle cx={X(t)} cy={Y(d.fn(t))} r="6" className={s.point}/>
        <text x={X(t)} y="308">{d.view?decimal(d.fn(t)):i?"Find":"Given"}</text>
      </g>)}
      <circle data-wave-target cx={X(d.start)} cy={Y(d.y)} r="13" stroke={copper} strokeWidth="3" fill="none"/>
    </RailPlot>
    <p>Drag C to meet the ring. Use exact angles in radians to check the second height.</p>
    <div>
      <button type="button" onClick={()=>change(0,0)}>Zero constant</button>
      <button type="button" onClick={()=>change(1,d.i%d.count+1)}>Next condition</button>
    </div>
    <Modes view={d.view} choose={n=>change(2,n)}/>
    {d.view>0&&<p><LessonFormula tex={"F(x)="+d.primitive+"+C"}/></p>}
    {d.view===2&&<p data-wave-height>{d.report}</p>}
  </div>;
}

export default function AmTrigIntegralsLab(props:Props){
  if(props.model==="amPairIntegral")return <Pair {...props}/>;
  if(props.model==="amTrigThroughPoint")return <Fit {...props}/>;
  const {model,values,change}=props,d=trigIntegralGraph(model,values);
  return <div className={s.lab}>
    <p><LessonFormula tex={"F'(x)="+d.target}/></p>
    <RailPlot title="Angles in radians" desc={d.report} lo={-12} hi={12} probe={d.k}
      move={n=>change(0,n)} caption={"x = "+d.angle+" · inner angle = "+d.phase}>
      <RatePanel {...d.frame} label="Antiderivative F" fn={d.fn} limit={d.top} top={54} bottom={148} slope={d.gradient}/>
      <RatePanel {...d.frame} label="Integrand" fn={d.slope} limit={d.bottom} top={202} bottom={296}/>
      {d.gaps.map(t=><path key={t} d={"M"+(220+166*t/Math.PI)+" 54v94m0 54v94"} stroke={copper} strokeWidth="2" strokeDasharray="4 4"/>)}
    </RailPlot>
    <p>{d.sec?"Each dashed line marks a break. The constant can differ between branches.":"Slide x in steps of π/12. Compare the upper tangent with the lower reading."}</p>
    <div>
      <button type="button" onClick={()=>change(0,0)}>Test zero</button>
      <button type="button" onClick={()=>change(2,d.c===2?-2:d.c+1)}>{d.c===2?"Set C to −2":"Raise curve"}</button>
      <button type="button" onClick={()=>change(1,d.i%d.count+1)}>Next wave</button>
    </div>
    <Modes view={d.view} choose={n=>change(3,n)}/>
    {d.view>0&&<p><LessonFormula tex={"F(x)="+d.primitive+"+C"}/>. The inner rate is {decimal(d.a)}.</p>}
    {d.view===2&&<p data-wave-integral>{d.report}</p>}
  </div>;
}
