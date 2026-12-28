import type {ActivityProps} from "@/lib/public-activities";
import {frequencySynthesisTrial,s1FrequencySynthesisLabs,type S1FrequencySynthesisModel} from "@/lib/public-s1-frequency-synthesis-tools";
import {codeLabel as f} from "@/lib/public-s1-coding-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof frequencySynthesisTrial>;
const X=(v:number)=>50+17*v;
function Weights({t}:{t:Trial}){
  return <>
    <text x="220" y="57">Count {t.totals.n} · mean {f(t.totals.mean)}</text>
    {["Value","Count","Sum","Squares"].map((label,i)=><text x={62+i*104} key={i} y="105">{label}</text>)}
    {t.xs.map((x,i)=><g data-row key={x} transform={"translate(0 "+(145+i*39)+")"}>
      {i===1&&<rect x="18" y="-24" width="404" height="34" fill={jade} opacity=".12"/>}
      {[x,t.fs[i],x*t.fs[i],x*x*t.fs[i]].map((n,j)=><text key={j} x={62+j*104}>{n}</text>)}
    </g>)}
    <path d="M18 243H422" className={s.axis}/>
    {["Total",t.totals.n,t.totals.sum,t.totals.squares].map((n,i)=><text x={62+i*104} y="269" key={i}>{n}</text>)}
    <text x="220" y="312">Variance {f(t.totals.variance)} · SD {f(t.totals.sd)}</text>
  </>;
}
function Classes({t}:{t:Trial}){
  const Y=(n:number)=>236-3.9*n;
  return <>
    <text x="220" y="56">{t.tail?"Cumulative frequency":"Frequency density"}</text>
    <path d="M50 78V236H390" className={s.axis}/>
    {t.tail?<><polyline className={s.line} points={t.edges.map((x,i)=>X(x)+","+Y(t.cum[i])).join(" ")}/>
      {[0,10,20,30,40].map(n=><text x="25" y={Y(n)+6} key={n}>{n}</text>)}
      <path className={s.other} d={"M50 "+Y(t.rank)+"H"+X(t.value)+"V236"}/>
      <circle data-cutoff cx={X(t.value)} cy={Y(t.rank)} r="6" fill={copper}/>
    </>:<>
      {t.density.map((d,i)=><g data-bar key={i}>
        <rect x={X(t.edges[i])} y={236-d*40} width={t.width[i]*17} height={d*40} stroke={jade} strokeWidth="2"
          fill={i===1?copper:jade} fillOpacity=".18"/>
        <text x={X(t.xs[i])} y={225-d*40}>{f(d)}</text>
      </g>)}
      {[0,1,2,3].map(n=><text key={n} x="28" y={242-40*n}>{n}</text>)}
    </>}
    {t.edges.map(x=><text key={x} x={X(x)} y="261">{x}</text>)}
    <text x="220" y="290">Frequencies · {t.fs.join(", ")}</text>
    <text x="220" y="319">{t.tail?"Count "+t.rank+" gives "+f(t.value):
      "Mean "+f(t.totals.mean)+" · SD "+f(t.totals.sd)}</text>
  </>;
}
function Inside({t}:{t:Trial}){
  const P=(n:number)=>44+22*n;
  return <>
    <text x="220" y="58">{["Split pairs","Move inwards","Move outwards"][t.c]}</text>
    {[4,12].map(n=><path key={n} className={s.guide} d={"M"+P(n)+" 76V218"}/>)}
    <path d="M44 218H396M220 76V218" className={s.axis}/>
    {t.actual.map((x,i)=><circle key={i} data-raw cx={P(x)} cy={206-21*t.actual.slice(0,i).filter(y=>x===y).length}
      r="8" fill={x<8?jade:copper}/>)}
    {[0,4,8,12,16].map(n=><text key={n} x={P(n)} y="245">{n}</text>)}
    <text x="220" y="281">Midpoint variance {t.mid.variance}</text>
    <text x="220" y="315">Actual variance {t.raw.variance}</text>
  </>;
}
function Unknown({t}:{t:Trial}){
  return <>
    <text x="220" y="62">Three 2s · three 6s · {t.mult} of each unknown</text>
    <text x="220" y="100">Trial pair · {t.trial} and {12-t.trial}</text>
    <text x="73" y="150">Totals</text><text x="215" y="150">Sum</text><text x="351" y="150">Squares</text>
    {[t.target,t.attempt].map((g,i)=><g key={i} data-total transform={"translate(0 "+(188+39*i)+")"}>
      <text x="73">{i?"Trial":"Required"}</text><text x="215">{g.sum}</text><text x="351">{g.squares}</text>
    </g>)}
    <rect x="30" y="249" width="380" height="38" fill={t.gap?copper:jade} opacity=".12"/>
    <text x="220" y="275">{t.gap?"Square-sum error · "+f(t.gap):"Both totals agree"}</text>
    <text x="220" y="315">Required variance {f(t.target.variance)}</text>
  </>;
}
export default function S1FrequencySynthesisLab({model,values,change}:ActivityProps<S1FrequencySynthesisModel>){
  const t=frequencySynthesisTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],,[,min,max]]=s1FrequencySynthesisLabs[model].fields;
  const note=t.exact?"Squares gives the total of the individual squares in a row. The middle row follows the slider.":
    t.area?"The labels above the bars are heights. The estimated mean and SD use the three midpoints.":
    t.tail?"Read from the cumulative count on the vertical axis to the cutoff on the horizontal axis. There are 40 readings.":
    t.hidden?"The solid divider is a class boundary. Dashed lines mark the two midpoints. Each dot is one reading.":
    "The required totals include both known and unknown readings. Compare them with the trial totals.";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption} lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.exact?<Weights t={t}/>:t.hidden?<Inside t={t}/>:t.missing?<Unknown t={t}/>:<Classes t={t}/>}
    </RailPlot>
    <p>{note} Figures are rounded where needed.</p>
    <div>
      <button type="button" onClick={()=>change(1,k===3?1:k+1)}>Next sample</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.exact?"Change high count":t.area?"Change last bar":
        t.tail?c?"Count below":"Count above":t.hidden?"Next pattern":"Change copies"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<>
      <p>{t.hint}</p>
      {(t.area||t.tail)&&<table>
        <caption>Class information</caption>
        <thead><tr><th scope="col">Class</th><th scope="col">Count</th><th scope="col">{t.area?"Midpoint":"Running total"}</th></tr></thead>
        <tbody>{t.fs.map((n,i)=><tr key={i}><th scope="row">[{t.edges[i]}, {t.edges[i+1]})</th>
          <td>{n}</td><td>{t.area?t.xs[i]:t.cum[i+1]}</td></tr>)}</tbody>
      </table>}
      {t.hidden&&<p>Readings · {t.actual.join(", ")}</p>}
    </>}
    {view===2&&<><p><LessonFormula tex={t.formula}/></p><p data-frequency-report>{t.report}</p></>}
  </div>;
}
