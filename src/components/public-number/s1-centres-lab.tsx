import type {ActivityProps} from "@/lib/public-activities";
import {centreTrial,centreLabel as f,s1CentresLabs,type S1CentresModel} from "@/lib/public-s1-centres-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof centreTrial>;
function Balance({t}:{t:Trial}){
  const x=(v:number)=>44+22*v;
  return <>
    <text x="220" y="61">Values · {t.raw.join("   ")}</text>
    {t.raw.map((v,i)=><g key={i}>
      <path d={"M"+x(t.step)+" "+(94+i*28)+"H"+x(v)} stroke={v<t.step?copper:jade} strokeWidth="4"/>
      <circle data-reading cx={x(v)} cy={94+i*28} r="6" className={s.dot}/>
    </g>)}
    <path className={s.guide} d={"M"+x(t.step)+" 75V227"}/>
    {[0,4,8,12,16].map(v=><text key={v} x={x(v)} y="254">{v}</text>)}
    <text x="220" y="304">Below {t.below} · above {t.above}</text>
  </>;
}
function Rank({t}:{t:Trial}){
  const x=(i:number)=>220+(i-(t.a.n-1)/2)*45;
  const X=(v:number)=>48+v*(t.order?21.5:344/48);
  return <>
    <text x="220" y="64">Input · {t.raw.join("   ")}</text>
    {t.a.data.map((v,i)=><g key={i} transform={"translate("+x(i)+" 0)"}>
      <text y="110">{i+1}</text>
      <text y="154">{v}</text>
      {i>=t.m.i&&i<=t.m.j&&<rect data-central x="-18" y="130" width="36" height="36" stroke={jade} strokeWidth="3" fill="none" rx="5"/>}
    </g>)}
    <path className={s.axis} d="M48 224H392"/>
    {t.a.data.map((v,i)=><circle key={i} cx={X(v)} cy={224-13*(i-t.a.data.indexOf(v))} r="6" className={s.dot}/>)}
    <path d={"M"+X(t.m.value)+" 234v28"} stroke={jade} strokeWidth="5"/>
    {t.extreme&&<path d={"M"+X(t.a.mean)+" 235l-7 14h14z"} fill={copper} data-average/>}
    <text x="220" y="303">{t.order?t.positions:"Mean "+f(t.a.mean)} · median {t.m.value}</text>
  </>;
}
function Mode({t}:{t:Trial}){
  return <>
    <text x="220" y="59">{t.raw.join("   ")}</text>
    <path className={s.axis} d="M40 243H400"/>
    {t.counts.map((n,i)=><g key={i} transform={"translate("+(66+44*i)+" 0)"}>
      <rect data-frequency y={243-n*28} x="-14" width="28" height={n*28} fill={t.a.modes.includes(i+1)?copper:jade}/>
      <text y={232-n*28}>{n}</text><text y="269">{i+1}</text>
    </g>)}
    <text x="220" y="306">Modes · {t.modes}</text>
  </>;
}
function Grouped({t}:{t:Trial}){
  const X=(v:number)=>54+17.5*v,cap=Math.ceil(t.high),Y=(d:number)=>232-139*d/cap;
  return <>
    <text x="220" y="55">Frequency density</text>
    {[0,cap/2,cap].map(v=><g key={v}>
      <text x="28" y={Y(v)+5}>{v}</text>
      <path className={s.grid} d={"M54 "+Y(v)+"H404"}/>
    </g>)}
    {t.bars.map(b=><g key={b.name}>
      <rect data-density x={X(b.start)} y={Y(b.d)} width={X(b.end)-X(b.start)} height={232-Y(b.d)}
        stroke={jade} fill={b.d===t.high?copper:jade} fillOpacity=".32" strokeWidth="2"/>
      <text x={X((b.start+b.end)/2)} y={Y(b.d)-6}>{b.name}</text>
      <text x={X(b.start)} y="258">{b.start}</text>
    </g>)}
    <path className={s.axis} d="M54 80V232H404"/>
    <text x="404" y="258">20</text>
    <text x="220" y="287">Time (s)</text>
    <text x="220" y="316">Frequencies · {t.bars.map(b=>b.freq).join(", ")}</text>
  </>;
}
export default function S1CentresLab({model,values,change}:ActivityProps<S1CentresModel>){
  const t=centreTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],,[,min,max]]=s1CentresLabs[model].fields;
  const note=t.balance?"Each segment measures the distance from a reading to the dashed marker.":
    t.mode?"Values are below the bars and frequencies are above them. Highlighted bars mark repeated peaks.":
    t.density?"Read the class letters above the bars. The highlighted class or classes have greatest density.":
    "Ranks appear above the sorted readings. The tick marks the median."+(t.extreme?" The triangle marks the mean, shown to three decimal places where needed.":"");
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.balance?<Balance t={t}/>:t.mode?<Mode t={t}/>:t.density?<Grouped t={t}/>:<Rank t={t}/>}
    </RailPlot>
    <p>{note}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===3?1:k+1)}>Next sample</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.balance?"Shift group":t.mode?"Change copies":t.density?"Change frequency":"Change size"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{t.hint}</p>}
    {view===2&&<>
      <p><LessonFormula tex={t.formula}/></p>
      <p data-centre-report>{t.report}</p>
    </>}
  </div>;
}
