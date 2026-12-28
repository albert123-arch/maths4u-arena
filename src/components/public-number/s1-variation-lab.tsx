import type {ActivityProps} from "@/lib/public-activities";
import {variationTrial,s1VariationLabs,type S1VariationModel} from "@/lib/public-s1-variation-tools";
import {codeLabel as f} from "@/lib/public-s1-coding-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof variationTrial>;
const X=(x:number)=>44+22*x;
function Scale({y}:{y:number}){
  return <g transform={"translate(0 "+y+")"}>
    <path className={s.axis} d="M44 0H396"/>
    {[0,4,8,12,16].map(x=><text key={x} x={X(x)} y="24">{x}</text>)}
  </g>;
}
function Compare({t}:{t:Trial}){
  return <>
    {[t.fixed,t.values].map((xs,i)=><g key={i} transform={"translate(0 "+(56+117*i)+")"}>
      <text x="220">{i?"B":"A"} · mean {t.centre} · SD {i?t.step:t.c}</text>
      <path className={s.guide} d={"M"+X(t.mean)+" 12v77"}/>
      {xs.map((x,j)=><circle data-reading key={j} cx={X(x)} cy={79-17*xs.slice(0,j).filter(z=>z===x).length} r="7" fill={i?copper:jade}/>)}
      {i===0?<path className={s.axis} d="M44 90H396"/>:<Scale y={90}/>}
    </g>)}
    <text x="220" y="317">{t.c===t.step?"Equal SDs":t.c<t.step?"A is more consistent":"B is more consistent"}</text>
  </>;
}
function Spans({t}:{t:Trial}){
  return <>
    <text x="220" y="63">Ordered values · {t.values.join(", ")}</text>
    <text x="220" y="115">Full span {t.min} to {t.max} · range {t.range}</text>
    <path data-range className={s.line} d={"M"+X(t.min)+" 133v20m0 -10H"+X(t.max)+"v10v-20"}/>
    <text x="220" y="204">Middle span {t.q1} to {t.q3} · IQR {t.iqr}</text>
    <path className={s.span} d={"M"+X(t.q1)+" 219v20m0 -10H"+X(t.q3)+"v10v-20"}/>
    <Scale y={280}/>
  </>;
}
function Halves({t}:{t:Trial}){
  const start=220-22*(t.n-1);
  return <>
    <text x="220" y="60">{t.n%2?"Omit one middle position":"Split the list in half"}</text>
    {t.values.map((x,i)=><g key={i} transform={"translate("+(start+44*i)+" 0)"}>
      <text y="104">{x}</text>
      <circle data-half={i<t.h?"lower":i>=t.n-t.h?"upper":"middle"} cy="127" r="7"
        fill={i<t.h?jade:i>=t.n-t.h?copper:"currentColor"}/>
    </g>)}
    <text x="220" y="173">Median {t.q2}</text>
    <text x="220" y="215">Lower · {t.lower.join(", ")} · quartile {t.q1}</text>
    <text x="220" y="254">Upper · {t.upper.join(", ")} · quartile {t.q3}</text>
    <text x="220" y="304">Interquartile range {t.iqr}</text>
  </>;
}
function Contributions({t}:{t:Trial}){
  const top=Math.max(...t.values.map(x=>(x-t.mean)**2),1);
  return <>
    <text x="220" y="59">Squared distances from {f(t.mean)}</text>
    <path className={s.axis} d="M42 221H398"/>
    {t.values.map((x,i)=>{
      const h=(x-t.mean)**2/top*136;
      return <g key={i} transform={"translate("+(220+44*(i-(t.n-1)/2))+" 0)"}>
        <rect data-square x="-16" y={221-h} width="32" height={h} fill={x<t.mean?copper:jade}/>
        <text y="250">{x}</text>
      </g>;
    })}
    <text x="220" y="283">Total {f(t.centred)} · count {t.n}</text>
    <text x="220" y="314">Variance {f(t.variance)} · SD {f(t.sd)}</text>
  </>;
}
function Reference({t}:{t:Trial}){
  const Y=(v:number)=>231-145*v/Math.max(t.distance(0),t.distance(16));
  return <>
    <text x="220" y="59">Sum of squared distances</text>
    <path className={s.axis} d="M44 76V231"/>
    <Scale y={231}/>
    <polyline className={s.line} points={Array.from({length:81},(_,i)=>X(i/5)+","+Y(t.distance(i/5))).join(" ")}/>
    <path className={s.guide} d={"M"+X(t.step)+" 231V"+Y(t.trial)}/>
    <circle data-minimum cx={X(t.mean)} cy={Y(t.centred)} r="9" fill={jade}/>
    <circle data-reference cx={X(t.step)} cy={Y(t.trial)} r="5" fill={copper}/>
    <text x="220" y="286">At mean {f(t.mean)} · minimum {f(t.centred)}</text>
    <text x="220" y="316">At {t.step} · total {t.trial}</text>
  </>;
}
export default function S1VariationLab({model,values,change}:ActivityProps<S1VariationModel>){
  const t=variationTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],,[,min,max]]=s1VariationLabs[model].fields;
  const note=t.same?"One dot represents one observation. The dashed markers locate the shared mean.":
    t.best?"The large dot marks the minimum. The small one uses the chosen reference on the horizontal axis.":
    (c?"Editing the last entry. ":"Editing the first entry. ")+(t.halves?"Dots mark positions in the ordered list.":
    t.ends?"Compare both spans on one scale.":"Each bar belongs to the value below it. Heights are rescaled to fit the tallest bar.");
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption} lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.same?<Compare t={t}/>:t.ends?<Spans t={t}/>:t.halves?<Halves t={t}/>:t.squared?<Contributions t={t}/>:<Reference t={t}/>}
    </RailPlot>
    <p>{note} Figures are rounded where needed.</p>
    <div>
      <button type="button" onClick={()=>change(1,k===3?1:k+1)}>Next sample</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.same?"Change A":t.best?c?"Mean formula":"Trial formula":c?"Edit first":"Edit last"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<>
      <p>{t.hint}</p>
      <p>{t.same?"Group B":"Readings"} · {t.raw.join(", ")}</p>
      <table>
        <caption>Distances from {t.best?step:"the mean"}</caption>
        <thead><tr><th scope="col">Value</th><th scope="col">Deviation</th><th scope="col">Square</th></tr></thead>
        <tbody>{t.values.map((x,i)=>{
          const d=x-(t.best?step:t.mean);
          return <tr key={i}><th scope="row">{x}</th><td>{f(d)}</td><td>{f(d*d)}</td></tr>;
        })}</tbody>
      </table>
    </>}
    {view===2&&<><p><LessonFormula tex={t.formula}/></p><p data-variation-report>{t.report}</p></>}
  </div>;
}
