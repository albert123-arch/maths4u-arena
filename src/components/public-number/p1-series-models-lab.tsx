import type {ActivityProps} from "@/lib/public-activities";
import {modelTrial,modelText as f,p1SeriesModelsLabs,type P1SeriesModelsModel} from "@/lib/public-p1-series-models-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof modelTrial>;
function Plans({t}:{t:Trial}){
  const {points,current}=t;
  const high=Math.max(...points.flatMap(p=>[p.right,p.left])),X=(n:number)=>46+348*(n-1)/(points.length-1),Y=(v:number)=>240-134*v/high;
  return <>
    <text x="220" y="51">A · first {t.a}, step {t.d}</text>
    <text x="220" y="79">B · first {t.b}, multiplier {f(t.r)}</text>
    <path className={s.axis} d="M36 240H404"/>
    <path className={s.guide} d={"M"+X(t.n)+" 98V252"}/>
    <polyline className={s.line} points={points.filter(p=>p.valid).map(p=>X(p.j)+","+Y(p.left)).join(" ")}/>
    <polyline className={s.other} points={points.map(p=>X(p.j)+","+Y(p.right)).join(" ")}/>
    {points.map(p=><g key={p.j}>
      {p.valid&&<circle data-plan-a cx={X(p.j)} cy={Y(p.left)} r="6" className={s.partner}/>}
      <circle cx={X(p.j)} cy={Y(p.right)} r="4" className={s.point}/>
      <text x={X(p.j)} y="278">{p.j}</text>
    </g>)}
    <text x="220" y="312">A · {current.valid?f(current.left):"out of range"}  /  B · {f(current.right)}</text>
  </>;
}
function Timeline({t}:{t:Trial}){
  const max=Math.max(...t.deposits.map(p=>p.future)),X=(i:number)=>52+336*i/t.n;
  return <>
    <text x="220" y="51">Deposit {t.amount} · growth {t.rate}% per period</text>
    <text x="220" y="80">Growth periods above each bar</text>
    <path className={s.axis} d="M39 236H401"/>
    <path className={s.other} d="M388 99V249"/>
    {t.deposits.map(p=>{
      const h=102*p.future/max;
      return <g key={p.at}>
        <rect data-time={p.at} x={X(p.at)-13} y={236-h} width="26" height={h} fill={jade} rx="3"/>
        <text x={X(p.at)} y={227-h}>{p.periods}</text>
      </g>;
    })}
    {Array.from({length:t.n+1},(_,i)=><g key={i}>
      <path className={s.axis} d={"M"+X(i)+" 236v8"}/>
      <text x={X(i)} y="269">{i}</text>
    </g>)}
    <text x="220" y="309">Balance at time {t.n} · {f(t.balance)}</text>
  </>;
}
function Journey({t}:{t:Trial}){
  const y=(h:number)=>248-142*h/t.height;
  // In constant gravity a flight to height h takes time proportional to the square root of h.
  const ratio=344/(Math.sqrt(t.height)+2*t.peaks.reduce((s,h)=>s+Math.sqrt(h),0)-t.control*Math.sqrt(t.last));
  const initial=ratio*Math.sqrt(t.height);
  const spans=t.peaks.map(h=>ratio*Math.sqrt(h));
  const flights=t.peaks.map((h,i)=>{
    const start=46+initial+spans.slice(0,i).reduce((s,v)=>s+2*v,0);
    const w=spans[i],top=y(h),peak=start+w;
    const half=!!t.control&&i===t.n-1;
    const x=half?peak:peak+w;
    return {d:"M"+start+" 248Q"+(half?start+w/2:peak)+" "+(half?top:2*top-248)+" "+x+" "+(half?top:248),peak,top};
  });
  return <>
    <text x="220" y="51">Initial height {t.height} · ratio {f(t.rebound)}</text>
    <text x="220" y="80">Height against time</text>
    <path className={s.axis} d="M35 248H405"/>
    <path className={s.line} d={"M46 106Q"+(46+initial/2)+" 106 "+(46+initial)+" 248"}/>
    {flights.map((p,i)=><g key={i}>
      <path data-flight={i+1} d={p.d} className={s.line}/>
      <circle cx={p.peak} cy={p.top} className={s.dot} r="4"/>
    </g>)}
    <circle data-stop={t.control?"peak":"floor"} cx="390" cy={t.control?y(t.last):248} r="7" className={s.point}/>
    <text x="220" y="280">Peak {t.n} · {f(t.last)}</text>
    <text x="220" y="313">Vertical distance · {f(t.distance)}</text>
  </>;
}
function Adjust({t}:{t:Trial}){
  const {original,revised,residual,gp}=t.trial;
  return <>
    <text x="220" y="53">Add {t.extra} to entry {t.place+1}</text>
    <text x="220" y="83">Original AP</text>
    {original.map((v,i)=>{
      const x=100+120*i;
      return <g key={i}>
        <text x={x} y="118">{v}</text>
        <path d={"M"+x+" 130v33m-6 -7l6 7 6 -7"} className={i===t.place?s.span:s.axis}/>
        <rect x={x-41} y="179" width="82" height="39" rx="5" stroke={i===t.place?copper:jade} strokeWidth="2" fill="none"/>
        <text x={x} y="205">{revised[i]}</text>
      </g>;
    })}
    <text x="220" y="247">b² − ac = {residual}</text>
    {t.options.map((p,i)=><circle key={p.x} cx={52+24*i} cy="274" data-valid={p.valid}
      r={p.x===t.n?8:5} fill={p.valid?jade:"none"} stroke={p.x===t.n?copper:"currentColor"} strokeWidth={p.x===t.n?3:1.4}/>)}
    <text x="220" y="311">{gp?"GP · r = "+f(t.trial.ratio)+(t.trial.valid?"":" · excluded"):"No common ratio"}</text>
  </>;
}
export default function P1SeriesModelsLab({model,values,change}:ActivityProps<P1SeriesModelsModel>){
  const t=modelTrial(model,values),{n,k,control,view}=t;
  const [[,lo,hi],[,,last],[,min,max]]=p1SeriesModelsLabs[model].fields;
  const action=t.compare?control?"Show amounts":"Show totals":t.pay?control?"Pay at end":"Pay at start":
    t.path?control?"Return to floor":"Stop at peak":"Next restriction";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={n} move={v=>change(0,v)}>
      {t.compare?<Plans t={t}/>:t.pay?<Timeline t={t}/>:t.path?<Journey t={t}/>:<Adjust t={t}/>}
    </RailPlot>
    <p>{t.compare?"Solid line for A, dashed line for B.":t.pay?"Bar heights show final values. Use the time marks below to locate each deposit.":
      t.path?"Each full arc adds two vertical legs. The highlighted dot marks the stopping time.":"Filled circles mark valid steps from −7 to 7."}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?1:k+1)}>Next case</button>
      <button type="button" onClick={()=>change(2,control===max?min:control+1)}>{action}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{t.hint}</p>}
    {view===2&&<>
      <p><LessonFormula tex={t.formula}/></p>
      <p data-series-models-report>{t.report}</p>
    </>}
  </div>;
}
