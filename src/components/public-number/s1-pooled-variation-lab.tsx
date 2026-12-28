import type {ActivityProps} from "@/lib/public-activities";
import {pooledVariationTrial,s1PooledVariationLabs,type S1PooledVariationModel} from "@/lib/public-s1-pooled-variation-tools";
import {codeLabel as f} from "@/lib/public-s1-coding-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof pooledVariationTrial>;
function Edits({t}:{t:Trial}){
  return <>
    <text x="220" y="59">Recorded · {t.original.join(", ")}</text>
    <text x="220" y="95">{["Replace only","Then remove "+t.original[0],"Then append 6"][t.c]}</text>
    {["Stage","Count","Sum","Squares"].map((v,i)=><text key={i} x={65+i*103} y="139">{v}</text>)}
    {t.ledger.map((a,i)=><g key={i} data-edit transform={"translate(0 "+(175+i*40)+")"}>
      {i===2&&<rect x="20" y="-23" width="400" height="33" fill={jade} opacity=".12"/>}
      <text x="65">{["Start","Correct","Final"][i]}</text><text x="168">{a.n}</text><text x="271">{a.sum}</text><text x="374">{a.squares}</text>
    </g>)}
    <text x="220" y="303">Final variance {f(t.ledger[2].variance)}</text>
  </>;
}
function Pool({t}:{t:Trial}){
  const X=(x:number)=>50+17*(x+2);
  return <>
    <text x="220" y="56">Origin A {t.a} · scale B {f(t.scale)}</text>
    {[t.A,t.B].map((group,i)=><g key={i} transform={"translate(0 "+(122+53*i)+")"}>
      <path className={s.axis} d="M50 0H390"/>
      <text x="26" y="-6">{i?"B":"A"}</text>
      {group.map((x,j)=><circle data-pool key={j} cx={X(x)} cy={-10-18*group.slice(0,j).filter(z=>z===x).length} r="7"
        fill={i?copper:jade}/>)}
    </g>)}
    <path className={s.guide} d={"M"+X(t.together.mean)+" 72v110"}/>
    {[-2,2,6,10,14,18].map(n=><text key={n} x={X(n)} y="202">{f(n)}</text>)}
    <text x="220" y="243">Pooled mean {f(t.together.mean)}</text>
    <text x="220" y="279">Within {f(t.within)} · between {f(t.between)}</text>
    <text x="220" y="312">Variance {f(t.together.variance)}</text>
  </>;
}
function Feasible({t}:{t:Trial}){
  const X=(v:number)=>220+(v-10)*28;
  const Y=(v:number)=>150-v*1.15;
  const distance=Math.sqrt(t.V-t.va/2);
  return <>
    <text x="220" y="58">Pooled variance {t.V} · variance A {t.va}</text>
    <rect x={X(10-distance)} y="76" width={56*distance} height="160" fill={jade} opacity=".13"/>
    <path className={s.axis} d="M52 150H388"/>
    <text x="28" y="156">0</text>
    <polyline className={s.line} points={Array.from({length:121},(_,j)=>X(4+j/10)+","+Y(t.vb(4+j/10))).join(" ")}/>
    <circle data-remainder cx={X(t.step)} cy={Y(t.other)} r="7" fill={t.other<0?copper:jade}/>
    {[4,6,8,10,12,14,16].map(x=><text key={x} x={X(x)} y="253">{x}</text>)}
    <text x="220" y="284">Mean B {t.mb} · implied variance {f(t.other)}</text>
    <text x="220" y="316">{t.other<0?"Impossible":t.other===0?"B must be constant":"Feasible"}</text>
  </>;
}
function AddOne({t}:{t:Trial}){
  const X=(n:number)=>50+17*n;
  const measure=(v:number)=>t.c?Math.sqrt(v):v,Y=(v:number)=>228-137*measure(v)/measure(t.next(0));
  return <>
    <text x="220" y="57">Old count {t.n} · mean 10 · variance {t.v}</text>
    <path className={s.axis} d="M50 80V228H390"/>
    <path className={s.other} d={"M50 "+Y(t.v)+"H390"}/>
    <polyline className={s.line} points={Array.from({length:101},(_,i)=>X(i/5)+","+Y(t.next(i/5))).join(" ")}/>
    <circle className={s.point} data-extra cx={X(t.step)} cy={Y(t.next(t.step))} r="7"/>
    {[0,5,10,15,20].map(x=><text key={x} x={X(x)} y="255">{x}</text>)}
    <text x="220" y="285">{t.c?"SD":"Variance"} · {f(measure(t.v))} to {f(measure(t.next(t.step)))}</text>
    <text x="220" y="316">{t.change}</text>
  </>;
}
function Pair({t}:{t:Trial}){
  const X=(v:number)=>40+15*v;
  return <>
    <text x="220" y="60">Fixed mean 12 · SD at most {t.limit}</text>
    {[t.pair(0),t.pair(t.step)].map((xs,i)=><g key={i} transform={"translate(0 "+(123+i*78)+")"}>
      <path className={s.axis} d="M40 0H400"/>
      {xs.map((x,j)=><circle data-pair key={j} cx={X(x)} cy={-10-18*xs.slice(0,j).filter(z=>z===x).length} r="7"
        fill={j===0||j===3?copper:jade}/>)}
      <text x="220" y="26">{i?"After":"Before"} · {xs.join(", ")}</text>
    </g>)}
    <text x="220" y="272">Variance {t.updated.variance} · limit {t.limit**2}</text>
    <text x="220" y="310">{t.allowed?"Within bound":"Above bound"}</text>
  </>;
}
export default function S1PooledVariationLab({model,values,change}:ActivityProps<S1PooledVariationModel>){
  const t=pooledVariationTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],,[,min,max]]=s1PooledVariationLabs[model].fields;
  const note=t.edit?"The final row follows both decisions. Squares means the sum of the individual squares.":
    t.pool?"Each dot is one decoded value. The dashed line marks the combined mean.":
    t.unpool?"The horizontal scale shows the mean of A. The curve gives the implied variance of B. Shading marks feasible means for A.":
    t.steady?"The curve gives the new spread against the added reading. Compare it with the dashed old level.":
    "The marked pair moves in opposite directions. The other two readings stay fixed. Repeated readings stack.";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption} lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.edit?<Edits t={t}/>:t.pool?<Pool t={t}/>:t.unpool?<Feasible t={t}/>:t.steady?<AddOne t={t}/>:<Pair t={t}/>}
    </RailPlot>
    <p>{note} Figures are rounded where needed.</p>
    <div>
      <button type="button" onClick={()=>change(1,k===3?1:k+1)}>Next sample</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.edit?"Next edit":t.pool?"Reverse B":t.unpool?"Change SD of A":
        t.steady?c?"Show variance":"Show SD":"Next limit"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<>
      <p>{t.hint}</p>
      {t.edit&&<p>Final readings · {t.finished.join(", ")}</p>}
      {t.pool&&<table>
        <caption>Decoded moments</caption>
        <thead><tr><th scope="col">Group</th><th scope="col">Size</th><th scope="col">Sum</th><th scope="col">Squares</th></tr></thead>
        <tbody>{[...t.groups,t.together].map((g,i)=><tr key={i}><th scope="row">{["A","B","All"][i]}</th>
          <td>{g.n}</td><td>{g.sum}</td><td>{g.squares}</td></tr>)}</tbody>
      </table>}
      {t.unpool&&<p>Implied total for B · {4*t.mb}. Implied square-sum · {t.remainder}.</p>}
    </>}
    {view===2&&<><p><LessonFormula tex={t.formula}/></p><p data-pooled-report>{t.report}</p></>}
  </div>;
}
