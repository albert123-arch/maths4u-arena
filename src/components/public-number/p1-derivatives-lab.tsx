import type {ActivityProps} from "@/lib/public-activities";
import {derivativeTrial,p1DerivativesLabs,slopeText as f,type P1DerivativesModel} from "@/lib/public-p1-derivatives-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import {CalculusPlot} from "./am-calculus-plot";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof derivativeTrial>;
type Chain=Extract<Trial,{kind:"composite"}>;
function Gradients({t}:{t:Extract<Trial,{kind:"graph"}>}){
  const {chord,x,h,line,y,slope,secant}=t;
  const tip=chord?x+h:x;
  const limit=Math.ceil(1.12*Math.max(2,...Array.from({length:17},(_,i)=>Math.abs(line.value((i-8)/2)))));
  const through=(m:number)=>(a:number)=>y+(a-x)*m;
  return <>
    <CalculusPlot top={61} bottom={236} radius={4} limit={limit} name={chord?"Two points on the curve":"Height and tangent"}
      lines={[{value:line.value,style:"curve"},...chord?[{value:through(secant),style:"chord" as const}]:[],
        {value:through(slope),style:"tangent"}]}
      points={[{x,y,guide:true},...chord?[{x:tip,y:line.value(tip)}]:[]]}/>
    <text x="220" y="285">{chord?"a = "+f(x)+" · chord "+f(secant):"Height "+f(y)+" · slope "+f(slope)}</text>
    <text x="220" y="315">{chord?"Tangent gradient "+f(slope):"First "+f(t.m)+" · second "+f(t.next)}</text>
  </>;
}
function Exponents({t}:{t:Extract<Trial,{kind:"power"}>}){
  return <>
    {["Coefficient","Power"].map((name,i)=><g key={name} transform={"translate("+(122+i*196)+" 0)"}>
      <text y="67">{name}</text>
      <text y="102">{i?t.exponent:t.gain}</text>
      <path className={s.axis} d="M0 118V161m-7 -7l7 7l7 -7"/>
      <text y="194">{i?"Subtract 1":"Multiply by "+t.exponent}</text>
      <rect x="-66" y="210" width="132" height="39" fill={jade} fillOpacity=".1" stroke={jade} rx="6"/>
      <text y="235">{i?t.rule.index:t.rule.factor}</text>
    </g>)}
    <text x="220" y="283">Value {f(t.y)} · slope {f(t.m)}</text>
    <text x="220" y="315">{t.note||"Finite slope"}</text>
  </>;
}
function Domains({t}:{t:Chain}){
  return <>
    <text x="220" y="64">Function value exists</text>
    <text x="220" y="166">Finite two-sided slope exists</text>
    {Array.from({length:9},(_,i)=>i-4).map(x=>{
      const p=t.read(x);
      return <g key={x} transform={"translate("+(220+x*44)+" 0)"}>
        {t.step===x&&<rect x="-18" y="77" width="36" height="62" stroke="currentColor" fill="none" rx="4"/>}
        {t.step===x&&<rect x="-18" y="179" width="36" height="62" stroke="currentColor" fill="none" rx="4"/>}
        {[p.y,p.m].map((v,i)=><g key={i} transform={"translate(0 "+(102*i)+")"}>
          <circle data-included={v!==null} cy="97" r="9" fill={v===null?paper:jade} stroke={v===null?copper:jade} strokeWidth="3"/>
          <text y="132">{x}</text>
        </g>)}
      </g>;
    })}
    <text x="220" y="281">Value {f(t.y)} · slope {f(t.m)}</text>
    <text x="220" y="315">{t.status}</text>
  </>;
}
function ChainRates({t}:{t:Chain}){
  return <>
    <text x="220" y="62">x = {t.step} · u = {f(t.u)} · y = {f(t.y)}</text>
    {[t.inside,t.outer].map((v,i)=><g key={i} transform={"translate("+(122+i*196)+" 0)"}>
      <text y="109">{i?"Outer rate":"Inner rate"}</text>
      <rect x="-88" y="122" width="176" height="50" rx="6" stroke={i||!t.control?jade:copper} fill="none"/>
      <text y="153">{f(v)}</text>
      {!i&&!!t.control&&<path d="M-81 167L81 127" className={s.span}/>}
      <path className={i||!t.control?s.line:s.other} d={"M0 172l"+(i?-98:98)+" 56"}/>
    </g>)}
    <text x="220" y="259">Proposed {f(t.proposed)}</text>
    <text x="220" y="301">{t.m===null?t.status:"Gradient "+f(t.m)}</text>
  </>;
}
export default function P1DerivativesLab({model,values,change}:ActivityProps<P1DerivativesModel>){
  const t=derivativeTrial(model,values),{step,k,control,view}=t;
  const [[,lo,hi],[,,max]]=p1DerivativesLabs[model].fields;
  const label=t.kind==="graph"?t.chord?"Switch side":control?"Show original":"Plot derivative":t.kind==="power"?"Flip sign":
    t.domain?control?"Undo lift":"Lift inside":control?"Restore factor":"Drop factor";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.kind==="graph"?<Gradients t={t}/>:t.kind==="power"?<Exponents t={t}/>:t.domain?<Domains t={t}/>:<ChainRates t={t}/>}
    </RailPlot>
    <p>{t.kind==="graph"?t.chord?"The coloured dashed line is the chord. Move right to reduce the gap.":"The dashed line is tangent to the displayed graph.":
      t.kind==="power"?"Read the derivative in the boxes. A dash means there is no real value or finite two-sided slope.":
        t.domain?"Filled dots mark allowed integer inputs for each test.":"The gradient combines the inner and outer rates."} Values are shown to at most eight decimal places.</p>
    <div>
      <button type="button" onClick={()=>change(1,k===max?1:k+1)}>Next case</button>
      <button type="button" onClick={()=>change(2,1-control)}>{label}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{t.hint}</p>}
    {view===2&&<>
      <p><LessonFormula tex={t.formula}/></p>
      <p data-derivative-report>{t.report}</p>
    </>}
  </div>;
}
