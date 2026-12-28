import type {ActivityProps} from "@/lib/public-activities";
import {pairedStems,pairLabel as f,s1PairedStemsLabs,type S1PairedStemsModel} from "@/lib/public-s1-paired-stems-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof pairedStems>;
function Mirror({t}:{t:Trial}){
  return <>
    <text x="115" y="67">A · {t.A.n} times</text>
    <text x="325" y="67">B · {t.B.n} times</text>
    <path className={s.axis} d="M199 83V245M241 83V245"/>
    {t.rows.map(({stem,a,b},i)=><g key={i} transform={"translate(220 "+(109+40*i)+")"}>
      <text>{stem}</text>
      {[a,b].map((side,k)=>side.map(({leaf,index},j)=>
        <g key={k+"-"+j} transform={"translate("+(k?1:-1)*(40+24*j)+" 0)"}>
          {t.c===k&&t.mark===index&&<rect data-mark x="-11" y="-19" width="22" height="27" rx="4" stroke={copper} strokeWidth="2.6" fill="none"/>}
          <text data-side={k?"B":"A"}>{leaf}</text>
        </g>))}
    </g>)}
    <text x="220" y="277">4 | 2 | 7 means A 24 s and B 27 s</text>
    <text x="220" y="316">{t.build?"Inserted on ":"Reading on "}{t.which} · {t.value} s</text>
  </>;
}
function Compare({t}:{t:Trial}){
  const x=(z:number)=>35+(z-10)*9.5;
  return <>
    {[10,20,30,40].map(v=><g key={v}>
      <path className={s.grid} d={"M"+x(v)+" 73v206"}/>
      <text x={x(v)} y="307">{v}</text>
    </g>)}
    {[t.A,t.B].map((g,i)=><g key={i} transform={"translate(0 "+(107+128*i)+")"}>
      <text x="220" y="-46">{i?"B":"A"} · median {g.centre.value} · {t.measure} {t.spread(g)}</text>
      <path className={s.axis} d={"M"+x(g.data[0])+" 0H"+x(g.data.at(-1)!)}/>
      <path data-span stroke={jade} strokeWidth="9" d={"M"+x(t.c?g.data[0]:g.low.value)+" 0h"+9.5*t.spread(g)}/>
      {g.data.map((v,k)=><circle key={k} cx={x(v)} cy={-12*(k-g.data.indexOf(v))} r="5" className={s.dot}/>)}
      <path className={s.span} d={"M"+x(g.centre.value)+" 12v21"}/>
    </g>)}
  </>;
}
function Recover({t}:{t:Trial}){
  return <>
    <text x="220" y="67">Trial times · key 2 | 3 means 23 s</text>
    {t.trial.map((v,i)=><g key={i} transform={"translate("+(59+46*i)+" 124)"}>
      <text>{v}</text>
      {i===t.at&&<rect data-missing x="-17" y="-24" width="34" height="35" stroke={copper} strokeWidth="3" fill="none" rx="5"/>}
    </g>)}
    <text x="220" y="177">Total {t.A.total} · target {t.target}</text>
    <path className={s.axis} d="M60 219H380"/>
    <path className={s.guide} d="M220 193V242"/>
    <circle className={s.partner} cx={220+(t.A.total-t.target)*13} cy="219" r="8"/>
    <text x="220" y="268">Difference · {f(t.A.total-t.target)} s</text>
    <text x="220" y="308">{t.verdict}</text>
  </>;
}
function Pool({t}:{t:Trial}){
  const x=(v:number)=>40+(v-10)*11;
  return <>
    {[t.A,t.B,t.combined].map((g,i)=><g key={i} transform={"translate(0 "+(97+86*i)+")"}>
      <text x="220" y="-36">{["A","B","Both"][i]} · n = {g.n} · sum {g.total} · mean {f(g.mean)}</text>
      <path className={s.axis} d="M40 0H392"/>
      {g.data.map((v,j)=><circle key={j} cx={x(v)} cy={-10*(j-g.data.indexOf(v))} className={s.dot} r="5"/>)}
      <path data-mean className={s.span} d={"M"+x(g.mean)+" 11v15"}/>
    </g>)}
    <text x="220" y="321">Combined sum of squares · {t.combined.squares}</text>
  </>;
}
export default function S1PairedStemsLab({model,values,change}:ActivityProps<S1PairedStemsModel>){
  const t=pairedStems(model,values),{step,k,c,view}=t;
  const [[,lo,hi],,[,min,max]]=s1PairedStemsLabs[model].fields;
  const note=t.compare?"The thick segment marks the selected spread and the tick marks the median. Both groups use one scale in seconds.":
    t.lost?"The outlined value must stay on stem 2 and fit its neighbours. The dashed line is the target total.":
    t.pool?"Read the first n ordered times from each sample. The tick shows each mean on a common scale in seconds. Figures are rounded to three decimal places where needed.":
    "Read each row outwards from the stem. Count every leaf, even when digits repeat.";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.compare?<Compare t={t}/>:t.lost?<Recover t={t}/>:t.pool?<Pool t={t}/>:<Mirror t={t}/>}
    </RailPlot>
    <p>{note}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===3?1:k+1)}>Next case</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.compare?c?"Use IQR":"Use range":t.lost?"Change target":t.pool?"Change A size":"Switch sides"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{t.hint}</p>}
    {view===2&&<>
      <p><LessonFormula tex={t.formula}/></p>
      <p data-pair-report>{t.report}</p>
    </>}
  </div>;
}
