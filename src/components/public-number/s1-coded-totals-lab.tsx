import type {ActivityProps} from "@/lib/public-activities";
import {codedTotalsTrial,s1CodedTotalsLabs,type S1CodedTotalsModel} from "@/lib/public-s1-coded-totals-tools";
import {codeLabel as f} from "@/lib/public-s1-coding-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof codedTotalsTrial>;
function Offset({t}:{t:Trial}){
  const X=(v:number)=>44+22*v;
  return <>
    <text x="220" y="60">Raw readings · {t.raw.join(", ")}</text>
    <path className={s.axis} d="M44 154H396"/>
    <path className={s.span} d={"M"+X(t.origin)+" 86v75"}/>
    {t.raw.map((x,i)=><circle key={i} data-raw cx={X(x)} cy={136-20*t.raw.slice(0,i).filter(y=>y===x).length} fill={jade} r="8"/>)}
    {[0,4,8,12,16].map(x=><text key={x} x={X(x)} y="181">{x}</text>)}
    <text x="220" y="221">{t.c?"Squares":"Codes"} · {t.u.map(x=>f(t.c?x*x:x)).join(", ")}</text>
    <text x="220" y="266">Mean square {t.E/4} · mean {f(t.D/4)}</text>
    <text x="220" y="304">Variance {t.codes.variance}</text>
  </>;
}
function Decode({t}:{t:Trial}){
  const X=(u:number)=>220+29*u;
  return <>
    <text x="220" y="58">Codes · range {t.uRange}</text>
    <path className={s.axis} d="M46 103H394M46 221H394"/>
    {[...new Set(t.u)].map(u=><g key={u}>
      <text x={X(u)} y="90">{f(u)}</text>
      <path data-bridge className={u===Math.min(...t.u)?s.other:s.line} d={"M"+X(u)+" 103L"+X(t.b*u/5)+" 221"}/>
    </g>)}
    <text x="220" y="254">Restored · {t.x.map(f).join(", ")}</text>
    <text x="220" y="288">Range {t.xRange} · SD {f(t.restored.sd)}</text>
    <text x="220" y="316">Multiplier {f(t.b)} · add 20</text>
  </>;
}
function Origins({t}:{t:Trial}){
  const X=(h:number)=>220+28*h,F=(h:number)=>t.c?t.base.sum-4*h:t.totalAt(h);
  const Y=(y:number)=>t.c?155-y*2.3:231-149*y/Math.max(F(-6),F(6));
  return <>
    <text x="220" y="59">{t.c?"Sum":"Square-sum"} against shift from 10</text>
    <path className={s.axis} d={"M52 "+Y(0)+"H388M220 78V231"}/>
    <polyline className={s.line} points={Array.from({length:61},(_,j)=>X(j/5-6)+","+Y(F(j/5-6))).join(" ")}/>
    <circle data-new-origin className={s.point} cx={X(t.h)} cy={Y(F(t.h))} r="7"/>
    {[-6,-3,0,3,6].map(h=><text key={h} x={X(h)} y="257">{f(h)}</text>)}
    <text x="220" y="288">Old total {f(F(0))} · new total {f(F(t.h))}</text>
    <text x="220" y="316">Variance {t.codes.variance}</text>
  </>;
}
function Terms({t}:{t:Trial}){
  const terms=[t.constant,t.cross,t.last],scale=129/Math.max(...terms.map(Math.abs));
  return <>
    <text x="220" y="60">Multiply by {f(t.b)}, then add {t.a}</text>
    <path className={s.axis} d="M220 80V251"/>
    {terms.map((v,i)=><g key={i} transform={"translate(0 "+(103+60*i)+")"}>
      <rect data-term x={220+Math.min(0,v*scale)} width={Math.abs(v)*scale} y="-11" height="22" fill={v<0?copper:jade}/>
      <text x="41" y="6">{["Offset","Mixed","Scale"][i]}</text><text x="393" y="6">{f(v)}</text>
    </g>)}
    <text x="220" y="282">Restored · {t.x.map(f).join(", ")}</text>
    <text x="220" y="314">Square-sum {t.restored.squares}</text>
  </>;
}
function Lines({t}:{t:Trial}){
  const Y=(y:number)=>160-(y-18)*2.2,X=(x:number)=>42+38*x;
  return <>
    <text x="220" y="58">Output against input</text>
    <path className={s.axis} d={"M42 78V242M42 "+Y(0)+"H388"}/>
    {[-1,1].map(z=><path key={z} data-slope className={z*t.b>0?s.line:s.other}
      d={"M42 "+Y(t.slope(0,z))+"L"+X(9)+" "+Y(t.slope(9,z))}/>)}
    <circle cx={X(t.codes.mean)} cy={Y(18)} r="6" fill={copper}/>
    {[0,3,6,9].map(u=><text key={u} x={X(u)} y="264">{u}</text>)}
    <text x="220" y="290">Mean pair ({t.codes.mean}, 18) · slope {f(t.b)}</text>
    <text x="220" y="318">At input 0 · output {f(t.a)}</text>
  </>;
}
export default function S1CodedTotalsLab({model,values,change}:ActivityProps<S1CodedTotalsModel>){
  const t=codedTotalsTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],,[,min,max]]=s1CodedTotalsLabs[model].fields;
  const note=t.offset?"The vertical mark is the chosen zero. Each code is the reading minus that zero.":
    t.stretch?"Each line joins a distinct code to its image. The dashed line follows the smallest code. The lower scale runs from −10 to 50.":
    t.shift?"The dot gives the new total. The horizontal coordinate is the signed change in origin.":
    t.expand?"The middle bar shows the cross term. Bars to the left of zero subtract from the total.":
    "The solid line uses the chosen slope. Both calibrations have equal output spread. Their intersection gives the two means.";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption} lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.offset?<Offset t={t}/>:t.stretch?<Decode t={t}/>:t.shift?<Origins t={t}/>:t.expand?<Terms t={t}/>:<Lines t={t}/>}
    </RailPlot>
    <p>{note} Figures are rounded where needed.</p>
    <div>
      <button type="button" onClick={()=>change(1,k===3?1:k+1)}>Next sample</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.offset?c?"Show codes":"Show squares":t.shift?c?"Show squares":"Show sum":t.expand?"Next scale":"Reverse sign"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<>
      <p>{t.hint}</p>
      <table>
        <caption>{t.lines?"Input and calibrated output":"Codes and original readings"}</caption>
        <thead><tr><th scope="col">{t.lines?"Input":"Code"}</th><th scope="col">Square</th>
          <th scope="col">{t.lines?"Output":"Value"}</th><th scope="col">Square</th></tr></thead>
        <tbody>{t.x.map((v,i)=><tr key={i}><td>{f(t.u[i])}</td><td>{t.u[i]**2}</td><td>{f(v)}</td><td>{v*v}</td></tr>)}</tbody>
      </table>
    </>}
    {view===2&&<><p><LessonFormula tex={t.formula}/></p><p data-coded-report>{t.report}</p></>}
  </div>;
}
