import type {ActivityProps} from "@/lib/public-activities";
import {ratioText as p} from "@/lib/public-s1-distribution-tables-tools";
import {inverseBinomialTrial,s1InverseBinomialLabs,type S1InverseBinomialModel} from "@/lib/public-s1-inverse-binomial-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof inverseBinomialTrial>;
function Moments({t}:{t:Trial}){
  return <>
    <text x="220" y="56">B({t.n}, {p(t.step,10)}) · count {t.c?"failures":"successes"}</text>
    {[[t.a/10,t.mean,"Mean",t.n],[t.a*(10-t.a)/25,t.variance,"Variance",t.n/4]].map(([v,label,title,max],i)=>
      <g key={i} transform={"translate(0 "+(101+113*i)+")"}>
        <text x="220" data-moment={i}>{title} · {label}</text>
        <rect x="50" y="18" width="340" height="25" fill={jade} opacity=".13"/>
        <rect x="50" y="18" width={340*Number(v)} height="25" fill={i?copper:jade}/>
        <text x="50" y="67">0</text>
        <text x="390" y="67">{max}</text>
      </g>)}
    <text x="220" y="317">SD to 4 d.p. · {t.sd.toFixed(4)}</text>
  </>;
}
function Recover({t}:{t:Trial}){
  const labels=["Mean","Variance","Success chance","Trial count"];
  const data=[String(t.u),p(t.v,t.d),t.probability,t.count];
  return <>
    <text x="220" y="55">Given mean and {t.c?"standard deviation":"variance"}</text>
    {labels.map((label,i)=><g key={label} transform={"translate(0 "+(101+53*i)+")"}>
      <text x="103" y="6">{label}</text>
      <path className={s.axis} d="M192 0H236m-9 -7l9 7l-9 7"/>
      <rect x="249" y="-20" width="170" height="40" rx="4" fill={i<2||t.valid?jade:copper} fillOpacity=".13"/>
      <text x="334" y="6">{data[i]}</text>
    </g>)}
    <text x="220" y="314" data-valid={t.valid}>{t.valid?"Both parameters fit":t.delta<=0?"Need variance below mean":"Trial count must be an integer"}</text>
  </>;
}
function Curve({t}:{t:Trial}){
  const h=170*t.a*(10-t.a)/25;
  return <>
    <text x="220" y="53">{t.n} trials · {["Any mean","Mean ≤ "+t.n/2,"Mean > "+t.n/2][t.c]}</text>
    <path className={s.axis} d="M47 79V258H397"/>
    <path d="M47 258Q220 -82 393 258" fill="none" stroke={jade} strokeWidth="3"/>
    <path d={"M47 "+(258-h)+"h346"} stroke={copper} strokeWidth="2" strokeDasharray="6 3"/>
    {t.roots.map(x=><g key={x} transform={"translate("+(47+34.6*x)+" 0)"}>
      <path d={"M0 "+(258-h)+"V258"} stroke={copper} strokeDasharray="3 3"/>
      <circle data-candidate={x} data-allowed={t.allowed.includes(x)} cy={258-h} r="7" fill={t.allowed.includes(x)?copper:"none"} stroke={copper} strokeWidth="3"/>
      <text y="283">{p(x,10)}</text>
    </g>)}
    <text x="220" y="318">Variance · {t.variance}</text>
  </>;
}
function Threshold({t}:{t:Trial}){
  const rule=t.cut?"P(X ≥ r) ≤ ":t.survive?"P(X = 0) "+t.sign+" ":"P(X ≥ 1) "+t.sign+" ";
  const x=(i:number)=>33+374*i/(t.points.length-1);
  return <>
    <text x="220" y="54">{t.cut?"B(8, "+p(t.k,4)+")":"p = "+p(1,t.base)} · {rule}{t.target}</text>
    {t.points.map(({x:label,w,b,pass},i)=><g key={i} transform={"translate("+x(i)+" 0)"}>
      {label===t.step&&<rect x="-15" y="75" width="30" height="198" fill="none" stroke={copper} strokeWidth="2"/>}
      <rect x="-10" y={241-153*w/b} width="20" height={153*w/b} fill={jade} opacity={pass?1:.25}/>
      <text y="265" data-feasible={pass}>{label}</text>
    </g>)}
    <path className={s.axis} d="M17 241H423"/>
    <text x="220" y="312">{p(t.at.w,t.at.b)} · {t.at.pass?"meets":"misses"} target</text>
  </>;
}
function Results({t}:{t:Trial}){
  if(t.twins)return <table>
    <caption>Mean check</caption>
    <thead><tr><th scope="col">p</th><th scope="col">Mean</th><th scope="col">Allowed</th></tr></thead>
    <tbody>{t.roots.map(a=><tr key={a}><th scope="row">{p(a,10)}</th><td>{p(t.n*a,10)}</td><td>{t.allowed.includes(a)?"Yes":"No"}</td></tr>)}</tbody>
  </table>;
  if(!t.trials&&!t.cut)return null;
  return <table>
    <caption>Boundary check at the {t.survive?"maximum":"minimum"}</caption>
    <thead><tr><th scope="col">{t.cut?"r":"n"}</th><th scope="col">Chance (4 d.p.)</th><th scope="col">Meets</th></tr></thead>
    <tbody>{t.points.filter(({x})=>Math.abs(x-t.best)<=1).map(({x,w,b,pass})=>
      <tr key={x}><th scope="row">{x}</th><td>{(w/b).toFixed(4)}</td><td>{pass?"Yes":"No"}</td></tr>)}</tbody>
  </table>;
}
export default function S1InverseBinomialLab({model,values,change}:ActivityProps<S1InverseBinomialModel>){
  const t=inverseBinomialTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],[,first,last],[,min,max]]=s1InverseBinomialLabs[model].fields;
  const note=t.moments?"Each bar has its own scale. The upper bar runs to n. The lower one runs to n divided by four, the largest possible variance.":
    t.recover?"Follow the two inputs to their implied parameters. A deterministic count is possible if p is one and the mean is a whole number.":
    t.twins?"The horizontal axis is p from 0 to 1. Height gives variance. A filled point meets the mean condition and an open point fails it.":
    "The frame marks the selected "+(t.trials?"trial count.":"threshold.")+" Height gives the event probability. Strong bars meet the rule. Compare exact values before rounding.";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption} lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.moments?<Moments t={t}/>:t.recover?<Recover t={t}/>:t.twins?<Curve t={t}/>:<Threshold t={t}/>}
    </RailPlot>
    <p>{note}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?first:k+1)}>{t.moments||t.twins?"Change trials":t.recover?"Next mean":t.trials?"Next target":"Change chance"}</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.moments?"Swap count":t.recover?"Change input":t.cut?"Next ceiling":"Next rule"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<><p>{t.hint}</p><Results t={t}/></>}
    {view===2&&<><p><LessonFormula tex={t.formula}/></p><p data-binomial-report>{t.report}</p></>}
  </div>;
}
