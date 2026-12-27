import type {ActivityProps} from "@/lib/public-activities";
import {gpCondition,gpTrialText as f,p1GpConditionsLabs,type P1GpConditionsModel} from "@/lib/public-p1-gp-conditions-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof gpCondition>;
function Products({t}:{t:Trial}){
  const {a,b,z,r,matchA,matchB}=t.trial;
  const arrow=(y:number,from:number,to:number,match:boolean)=><g>
    <rect x="40" y={y-25} width="88" height="48" rx="6" className={s.grid}/>
    <text x="84" y={y+5}>{from}</text>
    <path d={"M139 "+y+"h146m-10 -7l10 7 -10 7"} className={s.axis}/>
    <text x="213" y={y-10}>× ({f(r)})</text>
    <rect data-product={match} x="298" y={y-25} width="102" height="48" rx="6" strokeWidth="3" stroke={match?jade:copper} fill="none"/>
    <text x="349" y={y+5}>{f(from*r)}</text>
    <text x="349" y={y+47}>Target {to}</text>
  </g>;
  return <>
    <text x="220" y="57">Given terms · {a}, {b}, {z}</text>
    {arrow(108,a,b,matchA)}{arrow(205,b,z,matchB)}
    <text x="220" y="283">{t.control?"b² = "+b*b+" · ac = "+a*z:"Compare with both targets"}</text>
    <text x="220" y="313">{t.trial.message}</text>
  </>;
}
function Samples({t}:{t:Trial}){
  const {trial,samples}=t;
  const lo=Math.min(0,...samples.map(p=>p.a*p.z)),hi=Math.max(1,...samples.flatMap(p=>[p.a*p.z,p.b*p.b]));
  const X=(x:number)=>220+28*x,Y=(v:number)=>239-121*(v-lo)/(hi-lo);
  return <>
    <text x="220" y="50">{t.rule}</text>
    <text x="220" y="79">{trial.defined?"Terms · "+[trial.a,trial.b,trial.z].map(f).join(", "):"Original denominator = 0"}</text>
    {t.circular?<>
      <circle cx="220" cy="186" r="81" className={s.axis}/>
      <path className={s.grid} d="M108 186H332M220 94V278"/>
      <path className={s.span} d={"M220 186l"+81*trial.c+" "+(-81*trial.s)}/>
      <text x="80" y="190">{t.angle&&t.control?"π":"180°"}</text><text x="361" y="190">{t.angle&&t.control?"0":"0°"}</text>
      {samples.map(p=><g key={p.x} transform={"translate("+(220+81*p.c)+" "+(186-81*p.s)+")"}>
        {!p.defined?<path data-hole d="M-6 -6L6 6M-6 6L6 -6" className={s.span}/>:
          <circle data-accept={p.ok} r={p.ok?6:4} fill={p.ok?jade:paper} stroke={p.ok?jade:"currentColor"} strokeWidth="1.5"/>}
        {p.x===trial.x&&<circle r="9" fill="none" stroke={copper} strokeWidth="2.5"/>}
      </g>)}
    </>:<>
      <path d={"M37 "+Y(0)+"H403"} className={s.axis}/>
      <polyline className={s.line} points={samples.map(p=>X(p.x)+","+Y(p.b*p.b)).join(" ")}/>
      <polyline className={s.other} points={samples.map(p=>X(p.x)+","+Y(p.a*p.z)).join(" ")}/>
      <path d={"M"+X(t.step)+" 98V253"} className={s.guide}/>
      {samples.filter(p=>p.square).map(p=><circle data-accept={p.ok} key={p.x} cx={X(p.x)} cy={Y(p.b*p.b)}
        r="7" fill={p.ok?jade:paper} stroke="currentColor" strokeWidth="2"/>)}
      <text x="220" y="278">b² = {trial.b**2} · ac = {trial.a*trial.z}</text>
    </>}
    <text x="220" y="312">{trial.message}{trial.gp?" · r = "+t.ratio:""}</text>
  </>;
}
function Totals({t}:{t:Trial}){
  const {a,b,z,r,converges}=t.trial;
  const target=converges?a/(1-r):0;
  const lo=Math.min(0,...t.sums,target),hi=Math.max(0,...t.sums,target);
  const X=(n:number)=>48+43*(n-1),Y=(s:number)=>241-134*(s-lo)/(hi-lo);
  return <>
    <text x="220" y="52">Terms · {a}, {f(b)}, {z}</text>
    <text x="220" y="79">{converges?"Limit = "+t.bound:"No finite limit"}</text>
    <path className={s.axis} d={"M36 "+Y(0)+"H404"}/>
    {converges&&<path data-limit d={"M36 "+Y(target)+"H404"} className={s.other}/>}
    <polyline className={s.grid} points={t.sums.map((v,i)=>X(i+1)+","+Y(v)).join(" ")}/>
    {t.sums.map((v,i)=><g key={i}>
      <circle cy={Y(v)} cx={X(i+1)} r={i+1===t.step?7:5} className={i+1===t.step?s.point:s.partner}/>
      <text x={X(i+1)} y="278">{i+1}</text>
    </g>)}
    <text x="220" y="313">S({t.step}) = {f(t.sums[t.step-1])}</text>
  </>;
}
export default function P1GpConditionsLab({model,values,change}:ActivityProps<P1GpConditionsModel>){
  const t=gpCondition(model,values),{step,k,control,view}=t;
  const [[,lo,hi],[,,last],[,min,max]]=p1GpConditionsLabs[model].fields;
  const action=t.test?control?"Hide square test":"Show square test":t.param?"Next filter":t.angle?control?"Degrees":"Radians":
    t.domain?control?"Allow finite GPs":"Require convergence":"Switch sign";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.test?<Products t={t}/>:t.limit?<Totals t={t}/>:<Samples t={t}/>}
    </RailPlot>
    <p>{t.test?"The second row starts with the given middle term.":t.param?"Solid line for b², dashed for ac. Filled circles pass both tests.":
      t.limit?"Each dot shows a partial sum.":"Filled dots pass. Crosses mark a zero denominator. Samples are 15° apart."}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?1:k+1)}>Next case</button>
      <button type="button" onClick={()=>change(2,control===max?min:control+1)}>{action}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{t.hint}</p>}
    {view===2&&<>
      <p><LessonFormula tex={t.formula}/></p>
      <p data-gp-conditions-report>{t.report}</p>
    </>}
  </div>;
}
