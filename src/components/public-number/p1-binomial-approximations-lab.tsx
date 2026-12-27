import type {ActivityProps} from "@/lib/public-activities";
import {approximationTrial,p1BinomialApproximationsLabs} from "@/lib/public-p1-binomial-approximations-tools";
import type {P1BinomialApproximationsModel} from "@/lib/public-p1-binomial-approximations-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof approximationTrial>;
type Numeric=Extract<Trial,{pair:false}>;
function Input({t}:{t:Numeric}){
  return <>
    {["Input x","Base","Power "+t.n].map((v,i)=><g key={v} transform={"translate("+(78+142*i)+" 0)"}>
      <text y="95">{v}</text>
      <rect x="-58" y="111" width="116" height="48" rx="6" stroke={jade} fill={jade} fillOpacity=".12"/>
      <text y="141">{[t.xText,t.baseText,t.n][i]}</text>
      {i<2&&<path className={s.axis} d="M60 135h21l-6 -6m6 6l-6 6"/>}
    </g>)}
    <text x="220" y="203">Through degree {t.degree}</text>
    <text x="220" y="243">Estimate {t.show(t.estimate)}</text>
    <text x="220" y="278">Exact {t.show(t.exact)}</text>
    <text x="220" y="314">Remainder {t.show(t.rest)}</text>
  </>;
}
function Terms({t}:{t:Numeric}){
  const terms=t.parts.slice(1);
  const scale=54/Math.max(1,...terms.map(Math.abs));
  return <>
    <text x="220" y="85">x = {t.xText} · constant {t.show(t.parts[0])}</text>
    <path className={s.axis} d="M22 165H418"/>
    {terms.map((p,i)=>{
      const x=44+352*i/(terms.length-1),kept=i<t.degree;
      return <g key={i}>
        <rect data-kept={kept} x={x-15} y={Math.min(165,165-p*scale)} width="30" height={Math.abs(p*scale)} fill={kept?jade:copper}/>
        <path className={kept?s.line:s.other} d={"M"+(x-17)+" 230h34"}/>
        <text x={x} y="254">{i+1}</text>
      </g>;
    })}
    <text x="220" y="286">Estimate {t.show(t.estimate)}</text>
    <text x="220" y="316">Omitted sum {t.show(t.rest)}</text>
  </>;
}
function ErrorSize({t}:{t:Numeric}){
  const extent=160*t.error/Math.max(1,t.cap);
  return <>
    <text x="220" y="86">Through degree {t.degree}</text>
    <text x="220" y="124">Signed remainder {t.show(t.rest)}</text>
    <path className={s.axis} d="M30 164H410M220 151V177"/>
    {t.cap>0&&<path className={s.other} d="M60 144V184M380 144V184"/>}
    <path className={s.line} d={"M220 164h"+Math.sign(t.rest)*extent}/>
    <circle data-side={Math.sign(t.rest)} className={s.partner} cx={220+Math.sign(t.rest)*extent} cy="164" r="8"/>
    {t.cap>0&&<><text x="60" y="208">−B</text><text x="380" y="208">B</text></>}
    <text x="220" y="208">0</text>
    <text x="220" y="250">Absolute error {t.show(t.error)}</text>
    <text x="220" y="283">Bound B = {t.show(t.cap)}</text>
    <text x="220" y="314">{t.error===t.cap?"Equality":"Some cancellation"}</text>
  </>;
}
function Rounded({t}:{t:Numeric}){
  return <>
    <text x="220" y="84">Degree {t.degree} · decimal places {t.dp}</text>
    {["Estimate","Exact"].map((v,i)=><g key={v} transform={"translate("+(114+212*i)+" 0)"}>
      <text y="128">{v}</text>
      <text y="159">{t.show(i?t.exact:t.estimate)}</text>
      <path className={s.axis} d="M0 175V202m-6 -6l6 6l6 -6"/>
      <rect x="-89" y="218" width="178" height="46" rx="5" stroke={t.agree?jade:copper} fill="none"/>
      <text y="247">{i?t.exactResult:t.estimateResult}</text>
    </g>)}
    <text data-agree={t.agree} x="220" y="307">{t.agree?"Same rounded value":"Different rounded values"}</text>
  </>;
}
function Range({t}:{t:Extract<Trial,{pair:true}>}){
  const X=(x:number)=>60+320*(x-t.lo)/(t.hi-t.lo),Y=(y:number)=>238-116*(y-t.low)/(t.high-t.low);
  const path=Array.from({length:81},(_,i)=>{
    const x=t.lo+i*(t.hi-t.lo)/80;
    return (i?"L":"M")+X(x)+" "+Y(t.value(x));
  }).join("");
  return <>
    <text x="220" y="82">{t.operation} · k + b = {t.s}</text>
    <path className={s.grid} d="M60 122H380M60 238H380"/>
    <text x="32" y="128">{t.high}</text>
    <text x="32" y="244">{t.low}</text>
    <path className={s.line} d={path}/>
    {[t.lo,t.hi].map(v=><g key={v}>
      <circle data-open={!t.allowed(v)} cx={X(v)} cy={Y(t.value(v))} r="7" fill={t.allowed(v)?jade:paper} stroke={jade} strokeWidth="3"/>
      <text x={X(v)} y="273">{v}</text>
    </g>)}
    {t.allowed(t.point)&&<circle data-current className={s.point} cx={X(t.point)} cy={Y(t.value(t.point))} r="8"/>}
    <text x="220" y="273">k</text>
    <text x="220" y="312">{t.allowed(t.point)?"Value "+t.value(t.point):"Excluded"} · Range {t.range}</text>
  </>;
}
export default function P1BinomialApproximationsLab({model,values,change}:ActivityProps<P1BinomialApproximationsModel>){
  const t=approximationTrial(model,values),{step,k,control,view}=t;
  const [[,lo,hi],[,,last],[,low,max]]=p1BinomialApproximationsLabs[model].fields;
  const action=t.pair?control?"Use sum":"Multiply squares":t.cut?"Reverse input":t.rounding?control===max?"Whole numbers":"More precision":
    control>=t.n?"Constant only":"Keep next term";
  const next=t.pair||t.rounding?control===max?low:control+1:t.cut?-control:control>=t.n?0:control+1;
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.label,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)} formatTick={x=>t.pair?x/2:t.cut?x:x/100}>
      <text x="220" y="50">{t.label}</text>
      {t.pair?<Range t={t}/>:t.input?<Input t={t}/>:t.cut?<Terms t={t}/>:t.bound?<ErrorSize t={t}/>:<Rounded t={t}/>}
    </RailPlot>
    <p>{t.pair?"Read the quadratic coefficient against k. Hollow endpoints are excluded.":
      t.cut?"Degrees after the constant are shown below the bars. Solid lines mark retained terms, dashed lines mark omitted ones.":
      t.bound?"B is the sum of the absolute values of the omitted terms.":t.rounding?"Compare the two numbers after rounding to the same precision.":
      "Move x in steps of one hundredth. Check the base before raising it to the power shown."}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?1:k+1)}>Next case</button>
      <button type="button" onClick={()=>change(2,next)}>{action}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{t.hint}</p>}
    {view===2&&<>
      <p><LessonFormula tex={t.formula}/></p>
      <p data-approximation-report>{t.report}</p>
    </>}
  </div>;
}
