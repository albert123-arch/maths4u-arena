import type {ActivityProps} from "@/lib/public-activities";
import {apCondition,apText,p1ApConditionsLabs,type P1ApConditionsModel} from "@/lib/public-p1-ap-conditions-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof apCondition>;
function Gaps({t}:{t:Trial}){
  const {values,changes}=t.trial;
  const low=Math.min(...values),high=Math.max(...values);
  const Y=(v:number)=>high===low?181:241-(v-low)*118/(high-low);
  const X=(k:number)=>50+340*k/(values.length-1);
  return <>
    <text x="220" y="57">Terms · {values.join(", ")}</text>
    <text x="220" y="88">Gaps · {changes.join(", ")}</text>
    <polyline className={s.line} points={values.map((v,i)=>X(i)+","+Y(v)).join(" ")}/>
    {values.map((v,i)=><g key={i}>
      <path className={s.grid} d={"M"+X(i)+" 105V251"}/>
      <circle data-value={v} cx={X(i)} cy={Y(v)} className={s.point} r="6"/>
      <text x={X(i)} y="279">{i+1}</text>
    </g>)}
    <text x="220" y="313">{t.outcome}</text>
  </>;
}
function Balance({t}:{t:Trial}){
  const {plot,trial}=t;
  const low=Math.min(0,...plot.map(p=>p.error)),high=Math.max(0,...plot.map(p=>p.error));
  const X=(x:number)=>47+346*(x-plot[0].x)/(plot.length-1);
  const Y=(v:number)=>high-low<1e-8?177:237-118*(v-low)/(high-low);
  const mid=2*plot[7].error-(plot[0].error+plot.at(-1)!.error)/2;
  return <>
    <text x="220" y="50">{t.rule}</text>
    <text x="220" y="78">Terms · {trial.values.map(apText).join(", ")}</text>
    <path d={"M34 "+Y(0)+"H406"} className={s.axis}/>
    <path className={s.guide} d={"M"+X(trial.x)+" 99V255"}/>
    {t.angle?<polyline className={s.grid} points={plot.map(p=>X(p.x)+","+Y(p.error)).join(" ")}/>:
      <path className={s.line} d={"M47 "+Y(plot[0].error)+" Q220 "+Y(mid)+" 393 "+Y(plot.at(-1)!.error)}/>}
    {plot.map(({x,error,ok,arithmetic})=><g key={x}>
      {t.angle&&<circle cx={X(x)} cy={Y(error)} r="4" className={s.dot}/>}
      {ok&&<circle data-allowed cx={X(x)} cy={Y(error)} r="6" className={s.partner}/>}
      {arithmetic&&!ok&&<path data-filtered className={s.span} d={"M"+(X(x)-6)+" "+(Y(0)-6)+"l12 12m-12 0l12 -12"}/>}
    </g>)}
    <circle cx={X(trial.x)} cy={Y(trial.error)} r="9" fill="none" stroke={copper} strokeWidth="2.5"/>
    <text x="220" y="280">a + c − 2b = {apText(trial.error)}</text>
    <text x="220" y="311">{t.outcome}</text>
  </>;
}
function Linked({t}:{t:Trial}){
  const {lines,now}=t;
  const values=lines.flatMap(p=>[p.left,p.right]);
  const low=Math.min(0,...values),high=Math.max(0,...values);
  const X=(n:number)=>44+32*(n-1),Y=(v:number)=>246-(v-low)*132/(high-low||1);
  return <>
    <text x="220" y="50">A · first {t.a}, step {t.d}   /   B · first {t.b}, step {t.e}</text>
    <text x="220" y="79">{t.sum?"Totals":"Terms"} · m = {t.rightIndex}</text>
    <path className={s.grid} d={"M35 "+Y(0)+"H405"}/>
    <path className={s.guide} d={"M"+X(now.n)+" 98V256"}/>
    <polyline className={s.line} points={lines.map(p=>X(p.n)+","+Y(p.left)).join(" ")}/>
    <polyline className={s.other} points={lines.map(p=>X(p.n)+","+Y(p.right)).join(" ")}/>
    {lines.map(p=><g key={p.n}>
      <circle cx={X(p.n)} cy={Y(p.left)} r="5" className={s.partner}/>
      <circle cx={X(p.n)} cy={Y(p.right)} r="4" className={s.point}/>
      {p.match&&<circle data-match cx={X(p.n)} cy={Y(p.left)} r="9" fill="none" stroke="currentColor" strokeWidth="2"/>}
      <text x={X(p.n)} y="279">{p.n}</text>
    </g>)}
    <text x="220" y="312">A = {now.left} · B = {now.right}{now.match?" · equal":""}</text>
  </>;
}
export default function P1ApConditionsLab({model,values,change}:ActivityProps<P1ApConditionsModel>){
  const t=apCondition(model,values),{step,k,control,view}=t;
  const [[,lo,hi],[,,last],[,min,max]]=p1ApConditionsLabs[model].fields;
  const action=t.gaps?control?"Hide fourth":"Include fourth":t.root?"Next filter":t.angle?control?"Degrees":"Radians":t.index?"Switch index":"Switch length";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.gaps?<Gaps t={t}/>:t.linked?<Linked t={t}/>:<Balance t={t}/>}
    </RailPlot>
    <p>{t.gaps?"Each dot represents a term in the given order.":t.linked?"A is solid and B is dashed. Rings mark equal values at whole n.":
      "The horizontal line is zero. The ring marks your trial."}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?1:k+1)}>Next case</button>
      <button type="button" onClick={()=>change(2,control===max?min:control+1)}>{action}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{t.hint}</p>}
    {view===2&&<>
      <p><LessonFormula tex={t.formula}/></p>
      <p data-ap-conditions-report>{t.report}</p>
    </>}
  </div>;
}
