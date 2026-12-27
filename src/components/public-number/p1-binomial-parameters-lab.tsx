import type {ActivityProps} from "@/lib/public-activities";
import {parameterTrial,p1BinomialParametersLabs,type P1BinomialParametersModel} from "@/lib/public-p1-binomial-parameters-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof parameterTrial>;
function Matches({t}:{t:Trial}){
  const numbers=t.table.flatMap(p=>[p.actual,p.expected]);
  const min=Math.min(...numbers,0),max=Math.max(...numbers,0);
  const X=(v:number)=>48+(v-t.choices[0])*344/(t.choices.length-1);
  const Y=(v:number)=>246-(v-min)*128/Math.max(1,max-min);
  return <>
    <path className={s.axis} d={"M24 "+Y(0)+"H416"}/>
    {!t.zero&&<path className={s.other} d={"M24 "+Y(t.expected)+"H416"}/>}
    {t.table.map(({v,actual,expected,allowed,match})=>{
      const h=Y(actual),k=Y(expected),selected=t.step===v;
      return <g key={v} transform={"translate("+X(v)+" 0)"}>
        {selected&&<rect x="-15" y="103" width="30" height="178" rx="5" fill={jade} fillOpacity=".1" stroke="currentColor"/>}
        {t.zero?<g>
          <rect x="-12" y={Math.min(Y(0),h)} width="10" height={Math.abs(h-Y(0))} fill={jade}/>
          <rect x="2" y={Math.min(Y(0),k)} width="10" height={Math.abs(k-Y(0))} fill={copper}/>
        </g>:<path className={s.grid} d={"M0 246V"+h}/>}
        {match&&<circle data-match cy={h} r="11" fill={paper} stroke={jade} strokeWidth="3"/>}
        {(!t.zero||match)&&<circle cy={h} r={selected?6:4} fill={match?jade:"currentColor"}/>}
        {!allowed&&<path className={s.span} d="M-7 248l14 10m0 -10l-14 10"/>}
        <text y="277">{v}</text>
      </g>;
    })}
    <text x="220" y="311">{t.zero?"Left "+t.actual+" · right "+t.expected:"Value "+t.actual+" · linear "+t.first}</text>
  </>;
}
function Pairs({t}:{t:Trial}){
  const X=(v:number)=>130+24*v,Y=(w:number)=>188-22*w;
  return <>
    <path className={s.axis} d="M20 188H239M130 88V287"/>
    {t.table.map(({v,w,match,left})=><circle key={v+","+w} data-pair={match} cx={X(v)} cy={Y(w)}
      r={match?7:4} fill={match?jade:left===t.constant?copper:paper} stroke="currentColor"/>)}
    <circle cx={X(t.a)} cy={Y(t.b)} r="10" fill="none" stroke="currentColor" strokeWidth="2.5"/>
    {[-4,-2,0,2,4].map(v=><g key={v}>
      <text x={X(v)} y="308">{v}</text>
      <text x="238" y={Y(v)+6} textAnchor="start">{v}</text>
    </g>)}
    <text x="339" y="130">a across · b up</text>
    <text x="339" y="170">Constant {t.left}</text>
    <text x="339" y="207">Linear {t.first}</text>
    <text x="339" y="244">Quadratic {t.second}</text>
    <text x="339" y="284">{t.status}</text>
  </>;
}

export default function P1BinomialParametersLab({model,values,change}:ActivityProps<P1BinomialParametersModel>){
  const t=parameterTrial(model,values),{step,k,control,view}=t;
  const [[,lo,hi],[,,last],[,low,max]]=p1BinomialParametersLabs[model].fields;
  const action=t.pair?"Flip b":t.fit?"Flip target":t.zero?control?"Allow zero":"Rule out zero":
    t.sign?"Next rule":"Flip inner sign";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.label,t.caption,t.target,t.rule,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      <text x="220" y="49">{t.label}</text>
      <text x="220" y="79">{t.target}</text>
      {t.pair?<Pairs t={t}/>:<Matches t={t}/>}
    </RailPlot>
    <p>{t.rule} · {t.pair?"Small filled dots fit the constant. Large filled dots fit both requirements.":
      t.zero?"Left bars show the quadratic coefficient. Right bars show the comparison. Rings mark matches.":
        "Rings mark matches at the integers shown. A box marks your trial."}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?1:k+1)}>Next case</button>
      {t.pair&&<button type="button" onClick={()=>change(0,-step)}>Flip a</button>}
      <button type="button" onClick={()=>change(2,t.pair?-control:control===max?low:control+1)}>{action}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{t.hint}</p>}
    {view===2&&<>
      <p><LessonFormula tex={t.formula}/></p>
      <p data-parameter-report>{t.report}</p>
    </>}
  </div>;
}
