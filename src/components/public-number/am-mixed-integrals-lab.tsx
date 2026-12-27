import type {ActivityProps} from "@/lib/public-activities";
import {decimal} from "@/lib/public-am-derived-function-tools";
import {constantTrial,mixedAnchor,mixedDomain,mixedRead,repairIntegral,splitIntegral,type AmMixedIntegralsModel} from "@/lib/public-am-mixed-integrals-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import {RatePanel} from "./am-rate-panel";
import s from "./curve-plane.module.css";

type Props=ActivityProps<AmMixedIntegralsModel>;
const path=(f:(x:number)=>number,right:number,limit:number,left=-1)=>Array.from({length:121},(_,j)=>{
  const x=left+j*(right-left)/120;
  return (j?"L":"M")+(68+304*j/120).toFixed(2)+" "+(173-99*f(x)/limit).toFixed(2);
}).join("");

function Split({values,change}:Props){
  const d=splitIntegral(values);
  return <div className={s.lab}>
    <p><LessonFormula tex={"F'(x)="+d.target}/></p>
    <RailPlot title="Signed contributions at one input" desc={d.report} lo={-4} hi={4} probe={d.k}
      move={n=>change(0,n)} caption={"x = "+decimal(d.x)}>
      <path data-origins d="M220 55v40M220 147v40M220 239v40" className={s.axis}/>
      {[d.left,d.right,d.total].map((v,j)=><g data-addend={j} key={j}>
        <path d={"M53 "+(75+j*92)+"H387"} className={s.grid}/>
        <path d={"M220 "+(75+j*92)+"h"+161*v/d.limit} stroke={j===2?copper:jade} strokeWidth="16"/>
        <text x="220" y={115+j*92}>{["First","Second","Total"][j]}{d.view?" = "+mixedRead(v):""}</text>
      </g>)}
    </RailPlot>
    <p>Negative contributions go left. Hide a term and predict the total when it returns.</p>
    <div>
      {["Both terms","First only","Second only"].map((label,j)=><button type="button" key={j} aria-pressed={j===d.j} onClick={()=>change(2,j)}>{label}</button>)}
      <button type="button" onClick={()=>change(1,d.i%d.count+1)}>Next pair</button>
    </div>
    <Modes view={d.view} choose={n=>change(3,n)}/>
    {d.view>0&&<p>With both terms <LessonFormula tex={"F(x)="+d.primitive+"+C"}/>.</p>}
    {d.view===2&&<p data-mixed-split>{d.report}</p>}
  </div>;
}

function Domain({values,change}:Props){
  const d=mixedDomain(values);
  return <div className={s.lab}>
    <p><LessonFormula tex={"F'(x)="+d.target}/></p>
    <RailPlot title="Where do both rules apply?" desc={d.report} lo={-4} hi={4} probe={d.k}
      move={n=>change(0,n)} caption={"x = "+d.input}>
      <RatePanel {...d.frame} label="Antiderivative F" fn={d.fn} limit={d.top} top={54} bottom={148} slope={d.note?null:d.gradient}/>
      <RatePanel {...d.frame} label="Integrand" fn={d.slope} limit={d.bottom} top={202} bottom={296}/>
      <path d="M220 54V148M220 202V296" stroke={copper} strokeWidth="2" strokeDasharray="5 4"/>
    </RailPlot>
    <p>{d.note||"Check the marked input before comparing heights across it."}</p>
    <div>
      <button type="button" onClick={()=>change(0,0)}>Test marker</button>
      <button type="button" onClick={()=>change(0,d.k?-d.k:-1)}>Other side</button>
      <button type="button" onClick={()=>change(1,d.i%d.count+1)}>Next expression</button>
    </div>
    <Modes view={d.view} choose={n=>change(3,n)}/>
    {d.view>0&&<p>On each open interval of validity <LessonFormula tex={"F(x)="+d.primitive+"+C"}/>.</p>}
    {d.view===2&&<p data-mixed-domain>{d.report}</p>}
  </div>;
}

function Repair({values,change}:Props){
  const d=repairIntegral(values);
  return <div className={s.lab}>
    <p>Target <LessonFormula tex={d.target}/></p>
    <p>Trial <LessonFormula tex={"F(x)="+d.attempt}/></p>
    <RailPlot title="Compare complete derivatives" desc={d.report} lo={-5} hi={5} probe={d.k}
      move={n=>change(0,n)} caption={"K = "+decimal(d.k)}>
      <text x="220" y="54">{d.k===d.w?"Match across the window":"Solid target · dashed trial"}</text>
      <path d="M55 173H385M220 65V280" className={s.axis}/>
      <path data-goal d={path(d.goal,1,d.limit)} stroke={jade} strokeWidth="5" fill="none"/>
      <path data-trial d={path(d.slope,1,d.limit)} stroke={copper} strokeWidth="3" strokeDasharray="7 5" fill="none"/>
      {[-1,0,1].map(t=><text key={t} x={220+152*t} y="306">x = {decimal(t)}</text>)}
    </RailPlot>
    <p>K multiplies <LessonFormula tex={d.unit[1]}/>. Match the entire trace, then justify the coefficient.</p>
    <div>
      <button type="button" onClick={()=>change(0,-d.k)}>Reverse sign</button>
      <button type="button" onClick={()=>change(1,d.i%d.count+1)}>Next target</button>
    </div>
    <Modes view={d.view} choose={n=>change(2,n)}/>
    {d.view>0&&<p>Differentiating the adjustable part gives <LessonFormula tex={"K\\left("+d.unit[0]+"\\right)"}/>.</p>}
    {d.view===2&&<p data-mixed-repair>{d.report}</p>}
  </div>;
}

function Constants({values,change}:Props){
  const d=constantTrial(values);
  return <div className={s.lab}>
    <p><LessonFormula tex={"F'(x)="+d.target}/></p>
    <p><LessonFormula tex={"F(x)=("+d.first[1]+"+A)+("+d.second[1]+"+B)"}/></p>
    <RailPlot title="The curve of the sum" desc={d.report} lo={-4} hi={4} probe={d.a}
      move={n=>change(0,n)} caption={"A = "+decimal(d.a)+" · B = "+decimal(d.b)}>
      <text x="220" y="53">Original dashed · shifted solid</text>
      <path className={s.axis} d="M55 173H385M220 65V278"/>
      <path data-original d={path(d.base,1,d.limit)} className={s.other}/>
      <path data-sum d={path(d.fn,1,d.limit)} className={s.line}/>
      <circle className={s.point} r="6" cx="220" cy={173-99*d.height/d.limit}/>
      {[-1,0,1].map(t=><text key={t} x={220+t*152} y="307">x = {decimal(t)}</text>)}
    </RailPlot>
    <p>Move A along the rail. Increase A by 1, then decrease B by 1. Watch the point at x = 0.</p>
    <div>
      <button type="button" disabled={d.a===4} onClick={()=>change(0,d.a+1)}>Increase A</button>
      <button type="button" disabled={d.b===-4} onClick={()=>change(1,d.b-1)}>Decrease B</button>
      <button type="button" onClick={()=>change(2,d.i%d.count+1)}>Next sum</button>
    </div>
    <Modes view={d.view} choose={n=>change(3,n)}/>
    {d.view>0&&<p>The combined constant is <LessonFormula tex="C=A+B"/>. Both constants have derivative zero.</p>}
    {d.view===2&&<p data-mixed-constants>{d.report}</p>}
  </div>;
}

export default function AmMixedIntegralsLab(props:Props){
  if(props.model==="amIntegralSplit")return <Split {...props}/>;
  if(props.model==="amMixedDomain")return <Domain {...props}/>;
  if(props.model==="amIntegralRepair")return <Repair {...props}/>;
  if(props.model==="amCombineConstants")return <Constants {...props}/>;
  const {values,change}=props,d=mixedAnchor(values),Y=(v:number)=>173-99*v/d.limit;
  return <div className={s.lab}>
    <p><LessonFormula tex={"F'(x)="+d.target}/></p>
    <p><LessonFormula tex={"F(0)="+d.y}/>. Find <LessonFormula tex={"F("+d.label+")"}/>.</p>
    <RailPlot title="Slide the sum through the ring" desc={d.report} lo={-5} hi={5} probe={d.k}
      move={n=>change(0,n)} caption={"C = "+decimal(d.k)}>
      <path className={s.axis} d="M54 173H386"/>
      <text x="34" y="179">0</text>
      <path className={s.line} data-mixed-anchor d={path(d.fn,d.end,d.limit,0)}/>
      {[d.height,d.result].map((v,i)=><g key={i}>
        <text x={68+304*i} y="52">x = {i?d.label.replace("\\pi","π"):"0"}</text>
        <circle className={s.point} cx={68+304*i} cy={Y(v)} r="6"/>
        <text x={68+304*i} y="308">{d.view?mixedRead(v):i?"New":"Given"}</text>
      </g>)}
      <circle cx="68" cy={Y(d.y)} r="12" fill="none" stroke={copper} strokeWidth="3"/>
    </RailPlot>
    <p>Use exact values in your answer. The graph rounds its readings.</p>
    <div>
      <button type="button" onClick={()=>change(0,d.need)}>Fit point</button>
      <button type="button" onClick={()=>change(1,d.i%d.count+1)}>Next condition</button>
    </div>
    <Modes view={d.view} choose={n=>change(2,n)}/>
    {d.view>0&&<p><LessonFormula tex={"F(x)="+d.primitive+"+C"}/></p>}
    {d.view===2&&<p data-mixed-fit>{d.report}</p>}
  </div>;
}
