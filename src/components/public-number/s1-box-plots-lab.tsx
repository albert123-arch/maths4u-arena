import type {ActivityProps} from "@/lib/public-activities";
import {boxTrial,boxNumber as f,s1BoxPlotsLabs,type S1BoxPlotsModel} from "@/lib/public-s1-box-plots-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof boxTrial>;
const X=(x:number)=>40+8*x;
function Box({g,y,ends}:{g:Trial["A"];y:number;ends?:number[]}){
  const [min,l,m,r,max]=g.five;
  const [a,b]=ends??[min,max];
  return <g transform={"translate(0 "+y+")"}>
    <path data-whiskers className={s.axis} d={"M"+X(a)+" -13v26m0 -13H"+X(l)+"M"+X(b)+" -13v26m0 -13H"+X(r)}/>
    <rect data-box x={X(l)} y="-21" width={X(r)-X(l)} height="42" stroke={jade} strokeWidth="3" fill={jade} fillOpacity=".18"/>
    <path d={"M"+X(m)+" -21v42"} className={s.span}/>
  </g>;
}
function Single({t}:{t:Trial}){
  const {A:g}=t;
  return <>
    <text x="220" y="65">{g.data.join("   ")}</text>
    <Box y={153} g={g} ends={t.ends}/>
    {(t.rule||t.probe)&&<>
      {[g.l,g.r].map(z=><path key={z} className={s.guide} d={"M"+X(z)+" 87v130"}/>)}
      {t.rule&&t.trimmed&&g.outliers.map(z=><circle key={z} data-outlier cx={X(z)} cy="153" r="6" className={s.point}/>)}
    </>}
    {(t.five||t.probe)&&<g transform={"translate("+X(t.selected)+" 0)"}>
      <path className={s.span} d="M0 83v33l-7 -9m7 9l7 -9"/>
      <circle data-probe-value cx="0" cy={t.probe?201:153} r="6" className={s.point}/>
    </g>}
    <text x="220" y="300">{t.five?t.caption+" · "+t.selected+" s":
      "Fences "+g.l+" and "+g.r+" · "+(t.probe?t.status:t.trimmed?"modified":"full")}</text>
  </>;
}
function Pair({t}:{t:Trial}){
  return <>
    {[t.A,t.B].map((g,i)=>{
      const y=101+101*i;
      const label=t.hidden?g.data.join("   "):g.five.join("   ");
      return <g key={i}>
        <text x="220" y={y-39}>{i?"B":"A"} · {label}</text>
        <Box y={y} g={g}/>
        {t.hidden&&<path data-mean d={"M"+X(g.mean)+" "+(y+25)+"v12"} stroke={copper} strokeWidth="4"/>}
      </g>;
    })}
    <text x="220" y="302">{t.hidden?"Mean · A "+f(t.A.mean)+" · B "+f(t.B.mean):
      t.label+" · A "+t.measure(t.A)+" · B "+t.measure(t.B)}</text>
  </>;
}
export default function S1BoxPlotsLab({model,values,change}:ActivityProps<S1BoxPlotsModel>){
  const t=boxTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],,[,min,max]]=s1BoxPlotsLabs[model].fields;
  const note=t.compare?"The numbers above each plot are the five summary values. Both plots use full whiskers.":
    t.hidden?"The lists show the recorded times. The short tick below each box gives the mean, shown to three decimal places where needed.":
    t.five?"Match the ordered times above the plot with each landmark. These whiskers reach the two extremes.":
    t.probe?"Dashed lines mark the fences. The probe tests a possible time against the fixed summary.":
    "Dashed lines mark the fences. Modified plots show observations outside them as separate dots.";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {[0,5,10,15,20,25,30,35,40,45].map(z=><g key={z}>
        <path className={s.grid} d={"M"+X(z)+" 77V242"}/>
        <text x={X(z)} y="265">{z}</text>
      </g>)}
      <path className={s.axis} d="M40 242H400"/>
      {t.hidden||t.compare?<Pair t={t}/>:<Single t={t}/>}
    </RailPlot>
    <p>Scale in seconds. {note}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===3?1:k+1)}>Next sample</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.rule?c?"Full whiskers":"Modified whiskers":t.hidden?"Switch half":t.compare?"Next measure":"Shift sample"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{t.hint}</p>}
    {view===2&&<>
      <p><LessonFormula tex={t.formula}/></p>
      <p data-box-report>{t.report}</p>
    </>}
  </div>;
}
