import type {ActivityProps} from "@/lib/public-activities";
import {decimal} from "@/lib/public-am-derived-function-tools";
import {givenRead,givenScale,productTrial,proofTrial,radicalTrial,suppliedBounds,type AmSuppliedIntegralsModel} from "@/lib/public-am-supplied-integrals-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Props=ActivityProps<AmSuppliedIntegralsModel>;
type Fn=(x:number)=>number;
function Traces({goal,slope,x}:{goal:Fn;slope:Fn;x?:number}){
  const samples=Array.from({length:161},(_,j)=>j/80-1);
  const limit=Math.max(1,...samples.flatMap(t=>[Math.abs(goal(t)),Math.abs(slope(t))]));
  const X=(t:number)=>220+152*t,Y=(v:number)=>174-99*v/limit;
  const path=(fn:Fn)=>samples.map((t,j)=>(j?"L":"M")+X(t).toFixed(2)+" "+Y(fn(t)).toFixed(2)).join("");
  return <>
    <text x="220" y="53">Solid target · dashed derivative</text>
    <path d="M56 174H384M220 65V283" className={s.axis}/>
    <path d={path(goal)} data-supplied-goal stroke={jade} strokeWidth="5" fill="none"/>
    <path d={path(slope)} data-supplied-trial stroke={copper} strokeWidth="3" fill="none" strokeDasharray="7 4"/>
    {x!==undefined&&<>
      <path className={s.guide} d={"M"+X(x)+" 65V283"}/>
      <circle cx={X(x)} cy={Y(goal(x))} r="10" stroke={jade} fill="none" strokeWidth="3"/>
      <circle cx={X(x)} cy={Y(slope(x))} r="6" fill={copper}/>
    </>}
    {[-1,0,1].map(t=><text x={X(t)} y="311" key={t}>x = {decimal(t)}</text>)}
  </>;
}

function Multiple({values,change}:Props){
  const d=givenScale(values);
  return <div className={s.lab}>
    <p>Given <LessonFormula tex={"G(x)="+d.source}/></p>
    <p>Target <LessonFormula tex={"f(x)="+d.target}/></p>
    <RailPlot title="Differentiate A times G" desc={d.report} lo={-6} hi={6} probe={d.k}
      move={n=>change(0,n)} caption={"A = "+d.factor.replace("-","−")}>
      <Traces {...d}/>
    </RailPlot>
    <p>Drag A to match the target on the displayed window. Prove the rule for the required interval.</p>
    <div>
      <button type="button" onClick={()=>change(0,-d.k)}>Reverse sign</button>
      <button type="button" onClick={()=>change(1,d.i%d.count+1)}>Next function</button>
    </div>
    <Modes view={d.view} choose={n=>change(2,n)}/>
    {d.view>0&&<p>Match the multipliers by solving <LessonFormula tex={d.from+"A="+d.to}/>.</p>}
    {d.view===2&&<p data-given-scale>{d.report}</p>}
  </div>;
}

function Root({values,change}:Props){
  const d=radicalTrial(values),X=(x:number)=>220+40*x,Y=(v:number)=>174-96*v/(Math.abs(d.w)*Math.sqrt(d.c+16));
  const trace=Array.from({length:161},(_,j)=>j/20-4).filter(t=>d.fn(t)!==null)
    .map((t,j)=>(j?"L":"M")+X(t).toFixed(2)+" "+Y(d.fn(t)!).toFixed(2)).join("");
  return <div className={s.lab}>
    <p>Given <LessonFormula tex={"G(x)="+d.root}/></p>
    <p><LessonFormula tex={"\\displaystyle\\int_{"+d.a+"}^{"+d.k+"}\\frac{"+d.goal+"}{"+d.root+"}\\,\\mathrm dx"}/></p>
    <RailPlot title="Heights of the scaled root" desc={d.report} lo={-4} hi={4} probe={d.k}
      move={n=>change(0,n)} caption={"End x = "+decimal(d.k)}>
      <text x="220" y="53">Start ring at {decimal(d.a)} · end dot</text>
      <path className={s.axis} d="M48 174H392M220 67V275"/>
      <path className={s.line} data-root-curve d={trace}/>
      {d.s<0&&d.c<=16&&[-1,1].map(t=><g key={t}>
        <path d={"M"+X(t*Math.sqrt(d.c))+" 68V275"} className={s.guide}/>
        <circle cx={X(t*Math.sqrt(d.c))} cy="174" r="6" fill={paper} stroke={copper} strokeWidth="3"/>
      </g>)}
      <circle cx={X(d.a)} cy={Y(d.left)} r="11" fill="none" stroke={jade} strokeWidth="3"/>
      {d.right!==null&&<circle cx={X(d.k)} cy={Y(d.right)} r="6" className={s.point} data-root-end/>}
      {[-4,-3,-2,-1,0,1,2,3,4].map(t=><text key={t} x={X(t)} y="305">{decimal(t)}</text>)}
    </RailPlot>
    <p>The root is in the denominator. Open circles exclude endpoints from this calculation.</p>
    <div>
      <button type="button" onClick={()=>change(0,d.a)}>Equal limits</button>
      <button type="button" onClick={()=>change(1,d.i%d.count+1)}>Next root</button>
    </div>
    <Modes view={d.view} choose={n=>change(2,n)}/>
    {d.view>0&&<p>The required function is <LessonFormula tex={"F(x)="+(d.w===d.s?"":d.w===-d.s?"-":d.w/d.s)+"G(x)"}/>. Verify it on the open interval.</p>}
    {d.view===2&&<p data-root-result>{d.report}</p>}
  </div>;
}

function Product({values,change}:Props){
  const d=productTrial(values),Y=(v:number)=>173-99*v/d.limit;
  return <div className={s.lab}>
    <p><LessonFormula tex={"G(x)="+d.source}/></p>
    <p>Target <LessonFormula tex={d.target}/></p>
    <RailPlot title="Separate the product change" desc={d.report} lo={-4} hi={4} probe={d.k}
      move={n=>change(0,n)} caption={"From "+givenRead(d.a)+" to "+givenRead(d.b)}>
      <path className={s.axis} d="M36 173H410"/>
      <text x="21" y="179">0</text>
      {[d.whole,d.remove,d.result].map((v,i)=><g key={i} data-product-bar={i}>
        <text x={84+136*i} y="52">{["Product","Extra","Target"][i]}</text>
        <path d={"M"+(84+136*i)+" 173V"+Y(v)} stroke={i===1?copper:jade} strokeWidth="38"/>
        <circle cx={84+136*i} cy={Y(v)} r="5" className={s.point}/>
        <text x={84+136*i} y="306">{d.view?givenRead(v):"?"}</text>
      </g>)}
    </RailPlot>
    <p>Subtract the middle change from the first. The bars share a scale that adapts to the interval.</p>
    <div>
      <button type="button" onClick={()=>change(0,4)}>Use full step</button>
      <button type="button" onClick={()=>change(1,d.i%d.count+1)}>Next product</button>
    </div>
    <Modes view={d.view} choose={n=>change(2,n)}/>
    {d.view>0&&<p>The extra term in the derivative is <LessonFormula tex={d.extra}/>. Subtract the change in <LessonFormula tex={"H(x)="+d.rule}/>.</p>}
    {d.view===2&&<p data-product-result>{d.report}</p>}
  </div>;
}

function Proof({values,change}:Props){
  const d=proofTrial(values);
  return <div className={s.lab}>
    <p>Target <LessonFormula tex={d.target}/></p>
    <p>{d.fix?"Repair":"Trial"} <LessonFormula tex={"G(x)="+d.source}/></p>
    <RailPlot title="One match or a whole identity?" desc={d.report} lo={-4} hi={4} probe={d.k}
      move={n=>change(0,n)} caption={"x = "+decimal(d.x)}>
      <Traces {...d}/>
    </RailPlot>
    <p>The ring marks the target and the dot gives the derivative. Check more than one input.</p>
    <div>
      <button type="button" onClick={()=>change(2,1-d.fix)}>{d.fix?"Restore trial":"Test repair"}</button>
      <button type="button" onClick={()=>change(1,d.i%d.count+1)}>Next trial</button>
    </div>
    <Modes view={d.view} choose={n=>change(3,n)}/>
    {d.view>0&&<p>A single differing value disproves the identity. To prove a match, differentiate the entire formula.</p>}
    {d.view===2&&<p data-proof-result>{d.report}</p>}
  </div>;
}

export default function AmSuppliedIntegralsLab(props:Props){
  if(props.model==="amGivenScale")return <Multiple {...props}/>;
  if(props.model==="amRadicalEnds")return <Root {...props}/>;
  if(props.model==="amProductRemainder")return <Product {...props}/>;
  if(props.model==="amProofCheck")return <Proof {...props}/>;
  const {values,change}=props,d=suppliedBounds(values),X=(k:number)=>220+40*k;
  return <div className={s.lab}>
    <p><LessonFormula tex={"G(x)="+d.source+"+C"}/></p>
    <p><LessonFormula tex={"\\displaystyle\\int_{"+d.from+"}^{"+d.to+"}"+d.target+"\\,\\mathrm dx"}/></p>
    <RailPlot title="Inspect the route by tick number" desc={d.report} lo={-4} hi={4} probe={d.k}
      move={n=>change(0,n)} caption={"C = "+decimal(d.c)+" · end tick "+decimal(d.k)}>
      <text x="220" y="63">Start ring · end dot</text>
      <path className={s.axis} d="M50 146H390"/>
      <path d={"M"+X(d.t)+" 105H"+X(d.k)} stroke={d.result===null?copper:jade} strokeWidth="5"/>
      <circle cx={X(d.t)} cy="105" stroke={jade} fill="none" strokeWidth="3" r="12"/>
      <circle cx={X(d.k)} cy="105" className={s.point} r="6"/>
      {d.poles.map(h=><g key={h} data-supplied-gap>
        <path d={"M"+X(h)+" 83V154"} strokeWidth="2" stroke={copper} strokeDasharray="5 4"/>
        <circle cx={X(h)} cy="146" fill={paper} stroke={copper} strokeWidth="3" r="6"/>
      </g>)}
      {[-4,-3,-2,-1,0,1,2,3,4].map(n=><text key={n} x={X(n)} y="176">{decimal(n)}</text>)}
      <text x="220" y="222">{d.poles.length?"Open circles mark breaks":"Continuous across this window"}</text>
      <text x="220" y="268">Start x ≈ {givenRead(d.a)}</text>
      <text x="220" y="307">End x ≈ {givenRead(d.b)}</text>
    </RailPlot>
    <p>Read the exact bounds in the integral. The rail chooses inputs by index. Graph readings are rounded.</p>
    <div>
      <button type="button" onClick={()=>change(0,d.t)}>Equal limits</button>
      <button type="button" onClick={()=>change(2,d.c===2?-2:d.c+1)}>{d.c===2?"Set C to −2":"Raise C"}</button>
      <button type="button" onClick={()=>change(1,d.i%d.count+1)}>Next function</button>
    </div>
    <Modes view={d.view} choose={n=>change(3,n)}/>
    {d.view>0&&<p>Check <LessonFormula tex={"G'(x)="+d.target}/>. Only subtract on a continuous interval.</p>}
    {d.view===2&&<p data-supplied-result>{d.report}</p>}
  </div>;
}
