import type {ActivityProps} from "@/lib/public-activities";
import {probabilityLabel as p} from "@/lib/public-s1-sample-spaces-tools";
import {treeMixturesTrial,s1TreeMixturesLabs,type S1TreeMixturesModel} from "@/lib/public-s1-tree-mixtures-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof treeMixturesTrial>;
function Tree({t}:{t:Trial}){
  return <>
    <path d="M24 166L151 93L279 60M151 93L279 126M24 166L151 239L279 206M151 239L279 272"
      stroke="currentColor" strokeWidth="2" fill="none"/>
    {[t.prior,5-t.prior].map((v,i)=><g key={i}>
      <text x="73" y={i?234:105}>{p(v,5)}</text>
      <circle cx="151" cy={93+146*i} r="17" fill={i?copper:jade}/>
      <text x="151" y={99+146*i} style={{fill:"white"}}>{i?"B":"A"}</text>
    </g>)}
    {t.leaves.map((v,i)=>{
      const y=[60,126,206,272][i];
      return <g key={i}>
        <text x="219" y={y+(i%2?19:-9)}>{p([t.a,5-t.a,t.b,5-t.b][i],5)}</text>
        <circle cx="279" cy={y} r="6" fill={i%2?copper:jade}/>
        <text x="312" y={y+6}>{["AS","AF","BS","BF"][i]}</text>
        <text data-leaf={v} x="382" y={y+6}>{p(v,25)}</text>
      </g>;
    })}
    <text x="220" y="319">All successes · {p(t.hit,25)}</text>
  </>;
}
function Squares({t}:{t:Trial}){
  return <>
    <text x="220" y="56">100 equal units · S is marked</text>
    {Array.from({length:100},(_,i)=>{
      const a=i%10<t.prior,hit=Math.floor(i/10)<(a?t.a:t.b);
      return <g key={i} transform={"translate("+(32+21*(i%10))+" "+(88+21*Math.floor(i/10))+")"}>
        <rect x="-9" y="-9" width="18" height="18" fill={a?jade:copper} opacity={hit?1:.22}/>
        {hit&&<circle data-source={a?"A":"B"} r="3.4" fill="white"/>}
      </g>;
    })}
    <path d={"M"+(21.5+21*t.prior)+" 74v216"} stroke="currentColor" strokeWidth="3"/>
    <text x="335" y="99">A · {t.leaves[0]} marked</text>
    <text x="335" y="134">B · {t.leaves[2]} marked</text>
    <text x="335" y="182">All S · {t.hit}</text>
    <text x="335" y="226">A given S</text>
    <text x="335" y="259">{t.givenS}</text>
    <text x="220" y="317">A given F · {t.givenF}</text>
  </>;
}
function Scale({t}:{t:Trial}){
  const y=(rate:number)=>248-1.7*rate;
  return <>
    <text x="220" y="55">Target {t.target}% · mixture {t.hit}%</text>
    <path className={s.axis} d="M64 74V248H384"/>
    {[0,50,100].map(n=><text key={n} x="32" y={y(n)+6}>{n}</text>)}
    <path d={"M64 "+y(t.target)+"H384"} className={s.other}/>
    <path d={"M64 "+y(t.b*10)+"L384 "+y(t.a*10)} className={s.line}/>
    <circle data-total={t.hit} cx={64+32*t.prior} cy={y(t.hit)} r="8" className={s.point}/>
    <text x="85" y="277">B · {t.b*10}%</text>
    <text x="355" y="277">A · {t.a*10}%</text>
    <text x="220" y="315">Required A share · {t.required}</text>
  </>;
}
function Pair({t}:{t:Trial}){
  return <>
    <text x="220" y="56">Success in A · {p(t.a,5)}   /   in B · {p(t.b,5)}</text>
    {[t.twice*5,t.product].map((v,i)=><g key={i} transform={"translate(0 "+(101+86*i)+")"}>
      <text x="131">{i?"Two source choices":"One shared source"}</text>
      <text x="357">{p(v,625)}</text>
      <rect x="38" y="15" width="364" height="28" stroke="currentColor" fill="none"/>
      <rect data-double={v} x="38" y="15" width={364*v/625} height="28" fill={i?copper:jade}/>
    </g>)}
    <text x="220" y="273">One success in one trial · {p(t.hit,25)}</text>
    <text x="220" y="314">Two-success gap · {p(t.excess,625)}</text>
  </>;
}
function Passes({t}:{t:Trial}){
  return <>
    <text x="220" y="56">First pass rates · A {p(t.a,5)} and B {p(t.b,5)}</text>
    {t.pass.map((v,i)=><g key={i} transform={"translate(0 "+(99+42*i)+")"}>
      <text x="77" y="6">{["A first","A retry","B first","B retry"][i]}</text>
      <rect data-pass={v} x="143" y="-12" width={2.3*v} height="24" fill={i%2?copper:jade}/>
      <text x="381" y="6">{p(v,125)}</text>
    </g>)}
    <text x="220" y="273">Pass rate on a retry · {p(t.repeat,5)}</text>
    <text x="220" y="313">Final pass rate · {p(t.final,125)}</text>
  </>;
}
export default function S1TreeMixturesLab({model,values,change}:ActivityProps<S1TreeMixturesModel>){
  const t=treeMixturesTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],[,first,last],[,min,max]]=s1TreeMixturesLabs[model].fields;
  const note=t.tree?"Follow A or B to a success S or failure F. Each branch shows a chance given arrival at that node. Leaf values include the source share.":
    t.update?"The columns left of the divider come from A and the rest from B. A dot means S, an unmarked square means F. Try changing the divider.":
    t.scale?"The horizontal axis runs from all B to all A. The vertical scale is success percentage. The dashed target meets the line at each possible solution.":
    t.shared?"Both bars show the chance of two successes. The upper experiment chooses once, the lower chooses independently before each trial.":
    "First passes stop immediately. A retry bar represents a first failure followed by a pass. No item has a third attempt.";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption} lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.tree?<Tree t={t}/>:t.update?<Squares t={t}/>:t.scale?<Scale t={t}/>:t.shared?<Pair t={t}/>:<Passes t={t}/>}
    </RailPlot>
    <p>{note}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?first:k+1)}>{t.scale||t.retry?"Next rates":"Change A rate"}</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.scale?"Next target":t.retry?"Change retry":"Change B rate"}</button>
      {t.shared&&<button type="button" onClick={()=>change(2,k)}>Equal rates</button>}
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{t.hint}</p>}
    {view===2&&<><p><LessonFormula tex={t.formula}/></p><p data-tree-report>{t.report}</p></>}
  </div>;
}
