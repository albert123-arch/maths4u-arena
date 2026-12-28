import type {ActivityProps} from "@/lib/public-activities";
import {ratioText as p} from "@/lib/public-s1-distribution-tables-tools";
import {mixedBinomialTrial,s1MixedBinomialLabs,type S1MixedBinomialModel} from "@/lib/public-s1-mixed-binomial-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof mixedBinomialTrial>;
function Matrix({t}:{t:Trial}){
  return <>
    <text x="220" y="54">A · {t.na} at {p(t.pa,4)} / B · 2 at {p(t.pb,4)}</text>
    {[0,1,2].map(j=><text key={j} x={147+102*j} y="89">B = {j}</text>)}
    {t.grid.map((row,i)=><g key={i} transform={"translate(0 "+(122+47*i)+")"}>
      <text x="54" y="6">A = {i}</text>
      {row.map((v,j)=><g key={j} transform={"translate("+(147+102*j)+" 0)"}>
        <rect data-route={i+j===t.z} x="-47" y="-21" width="94" height="42" fill={jade} fillOpacity={i+j===t.z?.3:.04}
          stroke={t.source&&i===t.c?copper:jade} strokeWidth={t.source&&i===t.c?3:1}/>
        <text y="6">{v}</text>
      </g>)}
    </g>)}
    <text x="220" y="316">{t.source?"A = "+t.c+" given total · "+p(t.diagonal[t.c],t.joint):"Total weight · "+t.joint+" out of "+t.den}</text>
  </>;
}
function Machine({t}:{t:Trial}){
  return <>
    <text x="220" y="55">{t.c?"New machine each time":"One machine for three trials"}</text>
    {t.mix.weights.map((v,i)=><g key={i} transform={"translate("+(64+104*i)+" 0)"}>
      {i===t.obs&&<rect x="-48" y="74" width="96" height="207" fill="none" stroke={copper} strokeWidth="2"/>}
      <rect x="-32" y={242-148*v/Math.max(...t.mix.weights)} width="64" height={148*v/Math.max(...t.mix.weights)}
        data-mass={v} fill={jade} opacity={t.obs===i?1:.32}/>
      <text y="265">{i}</text>
    </g>)}
    <path className={s.axis} d="M14 242H426"/>
    <text x="220" y="315">Mean · {t.m.mean} / variance · {t.m.variance}</text>
  </>;
}
function Batches({t}:{t:Trial}){
  return <>
    <text x="220" y="55">{t.event} · chance {p(t.q,8)}</text>
    {t.single.map((w,i)=><g key={i} transform={"translate("+(70+100*i)+" 102)"}>
      <rect x="-45" y="-22" width="90" height="44" fill={jade} stroke={jade} fillOpacity={t.qualifies(i)?.3:.03} data-qualifies={t.qualifies(i)}/>
      <text y="6">{i} · {w}/8</text>
    </g>)}
    <text x="220" y="161">Qualifying batches out of four</text>
    {t.outer.weights.map((w,i)=><g key={i} transform={"translate("+(56+82*i)+" 0)"}>
      <rect x="-24" y={256-77*w/Math.max(...t.counts)} width="48" height={77*w/Math.max(...t.counts)}
        fill={i===t.step?copper:jade} opacity={i===t.step?1:.37}/>
      <text y="282">{i}</text>
    </g>)}
    <path className={s.axis} d="M15 256H425"/>
    <text x="220" y="318">P(Y = {t.step}) = {p(t.counts[t.step],t.m.total)}</text>
  </>;
}
function Retain({t}:{t:Trial}){
  return <>
    <text x="220" y="56">B(4, {p(t.k,4)}) · H is {t.event}</text>
    <text x="220" y="93">Original weights out of 256</text>
    {t.raw.weights.map((w,i)=><g key={i} transform={"translate("+(52+84*i)+" 0)"}>
      <rect x="-33" y="114" width="66" height="42" stroke={jade} fill={jade} fillOpacity={t.keep(i)?.3:.02} data-kept={t.keep(i)}/>
      <text y="141">{w}</text>
      <text y="189">x = {i}</text>
      <text y="241">{t.keep(i)?p(w,t.m.total):"–"}</text>
    </g>)}
    <text x="220" y="279">Probabilities given H</text>
    <text x="220" y="317">Mean · {t.m.mean} / variance · {t.m.variance}</text>
  </>;
}
function Results({t}:{t:Trial}){
  if(t.pair)return <table>
    <caption>Routes to total {t.z}</caption>
    <thead><tr><th scope="col">A</th><th scope="col">B</th><th scope="col">Joint</th><th scope="col">Given total</th></tr></thead>
    <tbody>{t.diagonal.map((w,i)=>w>0&&<tr key={i}><th scope="row">{i}</th><td>{t.z-i}</td><td>{p(w,t.den)}</td><td>{p(w,t.joint)}</td></tr>)}</tbody>
  </table>;
  return <table>
    <caption>{t.hidden?"Machine experiment":t.batch?"Qualifying batches":"Given H"}</caption>
    <thead><tr><th scope="col">Count</th><th scope="col">Weight</th><th scope="col">Probability</th></tr></thead>
    <tbody>{t.counts.map((w,i)=>w>0&&<tr key={i}><th scope="row">{i}</th><td>{w}</td><td>{p(w,t.m.total)}</td></tr>)}</tbody>
  </table>;
}
export default function S1MixedBinomialLab({model,values,change}:ActivityProps<S1MixedBinomialModel>){
  const t=mixedBinomialTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],[,first,last],[,min,max]]=s1MixedBinomialLabs[model].fields;
  const note=t.pair?"Rows and columns count successes in independent groups. Shaded cells give the selected total. Each entry is a weight out of "+t.den+"."+(t.source?" The outline marks the proposed A count.":""):
    t.hidden?"A and B have success chances 1/4 and 3/4. Heights show the shape of each distribution, scaled to its peak. The frame marks the observed count.":
    t.batch?"Each box gives an item count and its chance in a batch of three independent fair trials. Shaded boxes qualify. The bars below give relative probabilities for four independent batches.":
    "Only the shaded weights enter the new denominator. The row below the count labels shows the corresponding conditional probabilities.";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption} lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.pair?<Matrix t={t}/>:t.hidden?<Machine t={t}/>:t.batch?<Batches t={t}/>:<Retain t={t}/>}
    </RailPlot>
    <p>{note}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?first:k+1)}>{t.pair?"Change A":t.hidden?"Next count":t.batch?"Next target":"Change chance"}</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.group?"Change B":t.source?"Select row":t.hidden?"Switch machine rule":t.batch?"Change rule":"Switch tail"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<><p>{t.hint}</p><Results t={t}/></>}
    {view===2&&<><p><LessonFormula tex={t.formula}/></p><p data-binomial-report>{t.report}</p></>}
  </div>;
}
