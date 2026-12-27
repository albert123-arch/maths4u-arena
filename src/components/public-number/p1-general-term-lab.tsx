import type {ActivityProps} from "@/lib/public-activities";
import {powerTrial,p1GeneralTermLabs,type P1GeneralTermModel} from "@/lib/public-p1-general-term-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof powerTrial>;
function Positions({t}:{t:Trial}){
  const X=(i:number)=>45+350*i/t.n;
  return <>
    <text x="220" y="83">Position</text>
    {t.list.map(({i,exponent})=><g key={i} transform={"translate("+X(i)+" 0)"}>
      {i===t.r&&<rect data-position={i+1} x="-20" y="92" width="40" height="129" rx="6" stroke={jade} fill={jade} fillOpacity=".14"/>}
      <text y="115">{i+1}</text>
      <path className={i===t.r?s.line:s.axis} d="M0 126V151m-6 -6l6 6l6 -6"/>
      <text y="174">{i}</text>
      <text y="210">{exponent}</text>
    </g>)}
    <text x="220" y="245">Index r, then exponent of x</text>
    {t.domain?<g>
      <path className={s.axis} d="M40 277H400"/>
      {[-3,-2,-1,0,1,2,3].map(v=><g key={v}>
        <circle data-input={v} cx={220+55*v} cy="277" r={v===t.step?10:6} fill={v?jade:paper} stroke={v===t.step?"currentColor":copper} strokeWidth="2"/>
        {v===0&&<path className={s.span} d="M212 285l16 -16"/>}
        <text x={220+55*v} y="309">{v}</text>
      </g>)}
    </g>:<>
      <text x="220" y="281">{t.valid?t.n-t.r+" first choices · "+t.r+" second choices":"The row has "+(t.n+1)+" terms"}</text>
      <text x="220" y="314">{t.valid?"Coefficient "+t.coefficient:"Position unavailable"}</text>
    </>}
  </>;
}
function Powers({t}:{t:Trial}){
  const X=(i:number)=>46+348*i/t.n;
  const exps=t.list.map(v=>v.exponent);
  const low=Math.min(...exps,t.target),high=Math.max(...exps,t.target);
  const Y=(p:number)=>243-132*(p-low)/(high-low);
  return <>
    <text x="220" y="81">Step in exponent · {t.q-t.p}</text>
    <path className={s.axis} d="M23 261H417"/>
    <path data-target={t.target} className={s.other} d={"M23 "+Y(t.target)+"H417"}/>
    {t.list.map(({i,exponent:e})=><g key={i}>
      <path className={s.grid} d={"M"+X(i)+" 261V"+Y(e)}/>
      <rect x={X(i)-17} y={Y(e)-29} width="34" height="20" fill={paper}/>
      <text x={X(i)} y={Y(e)-13}>{e}</text>
      <circle data-power={e} className={i===t.r?s.partner:s.dot} cx={X(i)} cy={Y(e)} r={i===t.r?10:6}/>
      <text x={X(i)} y="285">{i}</text>
    </g>)}
    <text x="220" y="317">Index r = {t.indexText} · {t.valid?"coefficient "+t.coefficient:"no match"}</text>
  </>;
}
function Balance({t}:{t:Trial}){
  const X=(i:number)=>46+348*i/t.n;
  const scale=122/(Math.max(t.p,-t.q)*t.n);
  return <>
    <text x="220" y="81">First power and size of second power</text>
    <path className={s.axis} d="M20 232H420"/>
    {t.list.map(({i,exponent})=>{
      const left=t.p*(t.n-i)*scale,right=-t.q*i*scale;
      return <g key={i} transform={"translate("+X(i)+" 0)"}>
        {exponent===0&&<rect data-equal={i} x="-16" y={221-left} width="32" height={left+42} fill="none" stroke="currentColor" strokeWidth="2" rx="4"/>}
        <rect x="-12" y={232-left} width="11" height={left} fill={jade}/>
        <rect x="1" y={232-right} width="11" height={right} fill={copper}/>
        <text y="254">{i}</text>
        <text y="285">{exponent}</text>
      </g>;
    })}
    <text x="220" y="317">Zero at r = {t.indexText} · {t.valid?"constant "+t.coefficient:"no constant"}</text>
  </>;
}
export default function P1GeneralTermLab({model,values,change}:ActivityProps<P1GeneralTermModel>){
  const t=powerTrial(model,values),{step,k,control,view}=t;
  const [[,lo,hi],[,,last]]=p1GeneralTermLabs[model].fields;
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.label,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      <text x="220" y="52">{t.label}</text>
      {t.ordinal||t.domain?<Positions t={t}/>:t.constant?<Balance t={t}/>:<Powers t={t}/>}
    </RailPlot>
    <p>{t.domain?"The lower line shows the inputs. Zero is excluded, even for a constant term.":t.ordinal?"Use the bracket in the order shown. Read each column from top to bottom.":
      t.constant?"Read index r, then the signed difference. A matching pair gives a constant.":
        "Follow the dashed line to a dot. Read the power above it and the index along the base."}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?1:k+1)}>Next case</button>
      <button type="button" onClick={()=>change(2,t.domain?control>=t.n?0:control+1:control?0:1)}>
        {t.domain?"Next index":t.ordinal||t.grid?"Swap entries":"Change sign"}
      </button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{t.hint}</p>}
    {view===2&&<>
      <p><LessonFormula tex={t.formula}/></p>
      <p data-power-report>{t.report}</p>
    </>}
  </div>;
}
