import type {ActivityProps} from "@/lib/public-activities";
import {frequencyTrial,s1FrequencyLabs,type S1FrequencyModel} from "@/lib/public-s1-frequency-tools";
import {codeLabel as f} from "@/lib/public-s1-coding-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof frequencyTrial>;
function Rows({t}:{t:Trial}){
  return <>
    <text x="220" y="60">Value · copies · contribution</text>
    {t.rows.map((r,i)=><g key={i} transform={"translate(0 "+(103+i*44)+")"}>
      <text x="46">{r.x}</text>
      {Array.from({length:r.n},(_,j)=><circle key={j} data-copy cx={92+25*j} cy="-6" r="8" fill={i+1===t.c?copper:jade}/>)}
      <text x="378">{r.weight}</text>
    </g>)}
    <text x="220" y="282">Count {t.N} · total {t.totals.sum}</text>
    <text x="220" y="313">Mean {f(t.totals.mean)}</text>
  </>;
}
function Ranks({t}:{t:Trial}){
  const X=(rank:number)=>44+352*(rank-.5)/t.N;
  return <>
    <text x="220" y="64">Value and occupied ranks</text>
    {t.rows.map((r,i)=><g key={i} transform={"translate(0 "+(99+39*i)+")"}>
      <text x="78">{r.x}</text><text x="233">{r.n?r.pos+1+" to "+r.end:"empty"}</text>
      {r.n>0&&r.pos<t.high&&r.end>=t.low&&<text x="363" fill={copper}>middle</text>}
    </g>)}
    {Array.from({length:t.N},(_,i)=><circle key={i} data-rank={i+1} cx={X(i+1)} cy="250" r="7"
      fill={i+1===t.low||i+1===t.high?copper:jade}/>)}
    <text x="220" y="302">{t.low===t.high?"Rank "+t.low:"Ranks "+t.low+" and "+t.high} · median {t.exact}</text>
  </>;
}
function Hidden({t}:{t:Trial}){
  const X=(z:number)=>46+14.5*z;
  return <>
    <text x="220" y="62">Midpoint and possible true value</text>
    {t.rows.map((r,i)=><g key={i} transform={"translate(0 "+(100+i*40)+")"}>
      <path className={s.axis} d={"M"+X(r.a)+" -10v20m0 -10H"+X(r.b)+"v-10v20"}/>
      <path className={s.span} d={"M"+X(r.m)+" -12v24"}/>
      <circle data-value className={s.partner} cx={X(r.obs)} cy="0" r="7"/>
    </g>)}
    <path className={s.grid} d="M46 245H394"/>
    {t.edges.map(z=><text key={z} x={X(z)} y="267">{z}</text>)}
    <text x="220" y="309">{t.c?"SD":"Mean"} · model {f(t.c?t.totals.sd:t.totals.mean)} · true {f(t.c?t.actual.sd:t.actual.mean)}</text>
  </>;
}
function Target({t}:{t:Trial}){
  const X=(v:number)=>46+29*v;
  const fix=t.totals.sum-t.step*t.rows[2].x,count=t.N-t.step;
  const Y=(s:number)=>237-148*s/Math.max(fix+t.rows[2].x*12,t.c*(count+12));
  return <>
    <text x="220" y="63">Target mean {t.c} · row value {t.rows[2].x}</text>
    <path className={s.axis} d="M46 78V237H394"/>
    <path className={s.line} d={"M46 "+Y(fix)+"L394 "+Y(fix+t.rows[2].x*12)}/>
    <path className={s.other} d={"M46 "+Y(count*t.c)+"L394 "+Y((count+12)*t.c)}/>
    {[t.totals.sum,t.N*t.c].map((val,i)=><circle key={i} data-total cx={X(t.step)} cy={Y(val)} r={i?5:9} fill={i?copper:jade}/>)}
    <text x="220" y="273">Actual {t.totals.sum} · required {t.N*t.c}</text>
    <text x="220" y="308">{t.status}</text>
  </>;
}
function Interpolate({t}:{t:Trial}){
  const X=(v:number)=>50+14*v,Y=(n:number)=>232-155*n/t.N;
  return <>
    <text x="220" y="53">Cumulative frequency</text>
    <rect x={X(t.segment.a)} y="77" width={X(t.segment.b)-X(t.segment.a)} height="155" fill={jade} opacity=".13"/>
    <polyline className={s.line} points={["50,232",...t.rows.map(r=>X(r.b)+","+Y(r.end))].join(" ")}/>
    <path className={s.axis} d="M50 70V232H395"/>
    <path className={s.guide} d={"M50 "+Y(t.N/2)+"H"+X(t.cut)+"V232"}/>
    <circle data-cut className={s.point} cx={X(t.cut)} cy={Y(t.N/2)} r="6"/>
    {[t.N,t.N/2].map(n=><text key={n} x="25" y={Y(n)+6}>{n}</text>)}
    {t.edges.map(z=><text key={z} x={X(z)} y="259">{z}</text>)}
    <text x="220" y="288">Time (s)</text>
    <text x="220" y="318">Median estimate · {f(t.cut)} s</text>
  </>;
}
export default function S1FrequencyLab({model,values,change}:ActivityProps<S1FrequencyModel>){
  const t=frequencyTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],,[,min,max]]=s1FrequencyLabs[model].fields;
  const note=t.midpoint?"A tick marks the midpoint. The dot locates all the readings in that class for one possible sample.":
    t.unknown?"The solid line tracks the sum. The dashed line gives the target mean times the count. Compare them at each integer frequency.":
    t.median?"The shaded class contains the halfway level. A boundary result uses the class ending there.":
    t.ranks?"The dots stand for ordered observations. The accent marks the middle ranks.":"Each dot is one copy of its row value.";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.products?<Rows t={t}/>:t.ranks?<Ranks t={t}/>:t.midpoint?<Hidden t={t}/>:t.unknown?<Target t={t}/>:<Interpolate t={t}/>}
    </RailPlot>
    <p>{note} Figures are rounded where needed.</p>
    <div>
      <button type="button" onClick={()=>change(1,k===3?1:k+1)}>Next sample</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.midpoint?c?"Use mean":"Use SD":t.unknown?"Next target":"Next row"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<>
      <p>{t.hint}</p>
      <table>
        <caption>{t.grouped?"Grouped data with midpoints m":"Exact data and running counts"}</caption>
        <thead><tr><th scope="col">{t.grouped?"Class":"x"}</th><th scope="col">f</th>
          <th scope="col">{t.grouped?"fm":"fx"}</th><th scope="col">{t.midpoint?"fm²":"Total f"}</th></tr></thead>
        <tbody>{t.rows.map(r=><tr key={r.x}><th scope="row">{t.grouped?r.a+" to <"+r.b:r.x}</th>
          <td>{r.n}</td><td>{r.weight}</td><td>{t.midpoint?r.second:r.end}</td></tr>)}</tbody>
      </table>
    </>}
    {view===2&&<><p><LessonFormula tex={t.formula}/></p><p data-frequency-report>{t.report}</p></>}
  </div>;
}
