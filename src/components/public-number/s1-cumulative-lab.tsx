import type {ActivityProps} from "@/lib/public-activities";
import {cumulativeTrial,cfLabel as f,s1CumulativeLabs,type S1CumulativeModel} from "@/lib/public-s1-cumulative-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof cumulativeTrial>;
function Graph({t}:{t:Trial}){
  const X=(x:number)=>65+340*x/24,Y=(y:number)=>239-159*y/t.total;
  const levels=t.quartiles?[0,.25,.5,.75,1]:[0,.5,1];
  const end=t.build?t.step+1:5;
  const probes=t.interval?[t.from,t.to]:t.quartiles?t.q:[t.x];
  const detail=t.interval?f(t.upper)+" − "+f(t.lower)+" = "+f(t.diff)+" readings":
    t.quartiles?"Q₁ "+f(t.q[0])+" · Q₂ "+f(t.q[1])+" · Q₃ "+f(t.q[2]):
    "Time "+f(t.x)+" s · count "+f(t.y);
  return <>
    <text x="220" y="51">Cumulative frequency</text>
    {levels.map(u=><g key={u}>
      <text x="32" y={Y(u*t.total)+6}>{f(u*t.total)}</text>
      <path className={s.grid} d={"M65 "+Y(u*t.total)+"H405"}/>
    </g>)}
    {t.times.map(z=><g key={z}>
      <path className={s.grid} d={"M"+X(z)+" 80V239"}/>
      <text x={X(z)} y="264">{z}</text>
    </g>)}
    {t.interval&&<>
      <rect data-time-band x={X(t.from)} y="80" width={X(t.to)-X(t.from)} height="159" fill={jade} fillOpacity=".14"/>
      <path d={"M60 "+Y(t.lower)+"V"+Y(t.upper)} stroke={copper} strokeWidth="6"/>
    </>}
    <path className={s.axis} d="M65 73V239H412"/>
    <polyline className={s.line} points={t.times.slice(0,end).map((x,i)=>X(x)+","+Y(t.sums[i])).join(" ")}/>
    {t.times.slice(0,end).map((x,i)=><circle key={x} data-boundary className={s.dot} r="5" cx={X(x)} cy={Y(t.sums[i])}/>)}
    {probes.map((x,i)=>{
      const y=t.count(x),hot=!t.quartiles||i===t.step-1;
      return <g key={i}>
        <path className={s.guide} opacity={hot?1:.5} d={"M65 "+Y(y)+"H"+X(x)+"V239"}/>
        <circle data-reading cx={X(x)} cy={Y(y)} r={hot?7:5} className={hot?s.point:s.partner}/>
      </g>;
    })}
    <text x="220" y="291">Time (s)</text>
    <text x="220" y="320">{detail}</text>
  </>;
}
export default function S1CumulativeLab({model,values,change}:ActivityProps<S1CumulativeModel>){
  const t=cumulativeTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],,[,min,max]]=s1CumulativeLabs[model].fields;
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)} formatTick={n=>t.inverse?5*n+"%":n}>
      <Graph t={t}/>
    </RailPlot>
    <p>Class frequencies · {t.freq.join(", ")}. Each segment assumes uniform spread inside the class. Estimates use up to three decimal places.</p>
    <div>
      <button type="button" onClick={()=>change(1,k===3?1:k+1)}>Next sample</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.build?"Change frequency":t.interval?"Move second cut":t.quartiles?"Transfer one":t.forward?c?"Read below":"Read at least":c?"Lower tail":"Upper tail"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<>
      <p>{t.hint}</p>
      <table>
        <caption>Time classes and running counts</caption>
        <thead><tr><th scope="col">Below (s)</th><th scope="col">Added</th><th scope="col">Total</th></tr></thead>
        <tbody>{t.sums.map((y,i)=><tr key={i}><th scope="row">{t.times[i]}</th><td>{i?t.freq[i-1]:0}</td><td>{y}</td></tr>)}</tbody>
      </table>
    </>}
    {view===2&&<>
      <p><LessonFormula tex={t.formula}/></p>
      <p data-cf-report>{t.report}</p>
    </>}
  </div>;
}
