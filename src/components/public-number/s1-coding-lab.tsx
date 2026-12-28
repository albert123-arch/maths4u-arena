import type {ActivityProps} from "@/lib/public-activities";
import {codingTrial,codeLabel as f,s1CodingLabs,type S1CodingModel} from "@/lib/public-s1-coding-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof codingTrial>;
function Decode({t}:{t:Trial}){
  const X=(x:number)=>43+5.9*(x+15);
  return <>
    <text x="220" y="57">x = {t.a} {t.b<0?"−":"+"} {Math.abs(t.b)}u</text>
    {t.u.map((v,i)=><g key={i} transform={"translate("+(60+i*80)+" 0)"}>
      <text y="100">{f(v)}</text>
      <path className={s.axis} d="M0 114v37l-7 -8m7 8l7 -8"/>
      <text y="181">{f(t.x[i])}</text>
    </g>)}
    <path className={s.axis} d="M43 228H397"/>
    {t.x.map((v,i)=><circle key={i} data-decoded className={s.dot} cx={X(v)} cy={228-12*(i-t.x.indexOf(v))} r="5"/>)}
    <path d={"M"+X(t.X.mean)+" 237v18"} stroke={copper} strokeWidth="4"/>
    <text x="220" y="285">Mean {f(t.U.mean)} → {f(t.X.mean)}</text>
    <text x="220" y="316">SD {f(t.U.sd)} → {f(t.X.sd)}</text>
  </>;
}
function Origins({t}:{t:Trial}){
  const Y=(y:number)=>155-9*y;
  return <>
    <text x="220" y="57">Origins 20 and {20+t.c}</text>
    <path className={s.axis} d="M31 155H409"/>
    {t.sample.map((x,i)=><g key={i} transform={"translate("+(220+(i-(t.step-1)/2)*37)+" 0)"}>
      <text y="95">{x}</text>
      <path data-gap className={s.line} d={"M0 "+Y(x-20)+"v"+9*t.c}/>
      <circle className={s.point} cy={Y(x-20)} r="4"/>
      <circle className={s.dot} cy={Y(x-20-t.c)} r="4"/>
    </g>)}
    <text x="220" y="269">Sums {f(t.sumA)} and {f(t.sumB)}</text>
    <text x="220" y="306">Difference · {t.sumA-t.sumB}</text>
  </>;
}
function Pair({t}:{t:Trial}){
  const X=(z:number)=>50+34*z,Y=(z:number)=>234-147*z/200;
  const graph=Array.from({length:81},(_,i)=>X(i/8)+","+Y((i/8)**2+(t.total-i/8)**2));
  return <>
    <text x="220" y="57">Sum {t.total} · target square sum {t.target}</text>
    <path className={s.axis} d="M50 76V234H390"/>
    <path data-target stroke={copper} strokeWidth="3" strokeDasharray="7 4" d={"M50 "+Y(t.target)+"H390"}/>
    <polyline className={s.line} points={graph.join(" ")}/>
    <circle className={s.dot} cx={X(t.step)} cy={Y(t.trial)} r="7"/>
    <text x="220" y="273">Pair {t.small}, {t.large} · square sum {t.trial}</text>
    <text x="220" y="309">{t.verdict}</text>
  </>;
}
export default function S1CodingLab({model,values,change}:ActivityProps<S1CodingModel>){
  const t=codingTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],,[,min,max]]=s1CodingLabs[model].fields;
  const note=t.pair?"The curve shows the sum of squares against the first value. The dashed line marks the target. Give the pair in ascending order.":
    t.origins?"The upper and lower dots are the codes for the same reading at the two origins. The horizontal axis marks zero.":
    "The arrows link codes to original values. Dots show the decoded readings and the tick shows their mean. Results use up to three decimal places.";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.pair?<Pair t={t}/>:t.origins?<Origins t={t}/>:<Decode t={t}/>}
    </RailPlot>
    <p>{note}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===3?1:k+1)}>Next sample</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.pair?"Change target":t.origins?"Change gap":t.translate?"Shift codes":"Change origin"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{t.hint}</p>}
    {view===2&&<>
      <p><LessonFormula tex={t.formula}/></p>
      <p data-code-report>{t.report}</p>
    </>}
  </div>;
}
