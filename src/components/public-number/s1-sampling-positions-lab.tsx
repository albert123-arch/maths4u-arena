import type {ActivityProps} from "@/lib/public-activities";
import {ratioText as p} from "@/lib/public-s1-distribution-tables-tools";
import {samplingPositionsTrial,s1SamplingPositionsLabs,type S1SamplingPositionsModel} from "@/lib/public-s1-sampling-positions-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof samplingPositionsTrial>;
function Sample({t}:{t:Trial}){
  return <>
    <text x="220" y="56">{t.r} marked · {t.b} unmarked</text>
    {t.cells.map(({x,count},i)=><g key={i} transform={"translate(0 "+(97+37*i)+")"}>
      <text x="73" y="6">{x} M, {t.draw-x} U</text>
      <rect data-count={count} x="146" y="-11" width={194*count/t.peak} height="22" fill={jade}/>
      <text x="386" y="6">{count}</text>
    </g>)}
    <text x="220" y="286">Possible marked counts · {t.low} to {t.high}</text>
    <text x="220" y="316">Total sets · {t.total}</text>
  </>;
}
function Pairs({t}:{t:Trial}){
  return <>
    <text x="220" y="55">{t.c?"Absolute gap":"Sum"} · {t.target}</text>
    {t.items.map((v,i)=><g key={i} transform={"translate("+(60+80*i)+" 97)"}>
      <rect data-card={i===t.chosen.i||i===t.chosen.j} x="-27" y="-25" width="54" height="50" rx="6"
        stroke="currentColor" fill={jade} fillOpacity={i===t.chosen.i||i===t.chosen.j ? .3 : .01}/>
      <text y="6">{v}</text><text y="48">{"ABCDE"[i]}</text>
    </g>)}
    {t.pairs.map(({i,j,value},a)=><g key={a} transform={"translate("+(60+80*(a%5))+" "+(184+54*Math.floor(a/5))+")"}>
      <rect data-same={value===t.target} x="-36" y="-21" width="72" height="42" stroke={value===t.target?jade:"currentColor"}
        strokeWidth={value===t.target?3:1} fill={copper} fillOpacity={a===t.step-1 ? .24 : 0}/>
      <text y="6">{"ABCDE"[i]+ "ABCDE"[j]} · {value}</text>
    </g>)}
    <text x="220" y="304">Pairs giving this score · {t.weight} of 10</text>
  </>;
}
function Positions({t}:{t:Trial}){
  return <>
    <text x="220" y="55">{t.r} marked among {t.n} positions</text>
    {t.cells.map(({x,count})=>{
      const selected=t.given?t.accepts(x):x===t.step,h=104*count/t.peak;
      const open=t.first?x>t.step:x<t.step;
      return <g key={x} transform={"translate("+(220+(x-(t.n+1)/2)*48)+" 0)"}>
        <rect x="-19" y="76" width="38" height="31" stroke={selected?copper:"currentColor"} strokeWidth={selected?3:1}
          fill={jade} fillOpacity={t.given?(selected ? .2 : 0):open ? .21 : 0}/>
        <text y="97">{t.given?x:selected?"M":open?"?":"U"}</text>
        <rect data-kept={selected&&count>0} x="-16" y={246-h} width="32" height={h} fill={selected?copper:jade} opacity={t.given&&!selected ? .28 : 1}/>
        <text y={235-h}>{count}</text><text y="274">{x}</text>
      </g>;
    })}
    <path className={s.axis} d="M20 246H420"/>
    <text x="220" y="314">{t.given?"Retained · "+t.m.total+" of "+t.total:t.step>t.n?"Beyond the final draw":t.weight?"Stop here · "+p(t.weight,t.total):"No possible stop here"}</text>
  </>;
}
export default function S1SamplingPositionsLab({model,values,change}:ActivityProps<S1SamplingPositionsModel>){
  const t=samplingPositionsTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],[,first,last],[,min,max]]=s1SamplingPositionsLabs[model].fields;
  const note=t.sample?"M means marked and U unmarked. The bars count unordered sets. A zero bar means the required composition cannot be drawn.":
    t.pair?"Letters distinguish the physical cards. Shading selects one pair. The heavy outlines show all pairs that give the same score.":
    t.given?"Stop at the first mark. The highlighted bars satisfy the displayed condition. Each height is a count of possible sets of marked positions.":
    "M fixes the chosen stop, U is forced unmarked and a question mark leaves a position available. Each bar counts orders for its stopping position.";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption} lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.sample?<Sample t={t}/>:t.pair?<Pairs t={t}/>:<Positions t={t}/>}
    </RailPlot>
    <p>{note}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?first:k+1)}>{t.pair?"Change labels":"Change marked"}</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.pair?"Switch score":t.given?"Next range":"Change unmarked"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<>
      <p>{t.hint}</p>
      <table>
        <caption>{t.given?"Conditional distribution":"Distribution over feasible values"}</caption>
        <thead><tr><th scope="col">Value</th><th scope="col">Count</th><th scope="col">Probability</th></tr></thead>
        <tbody>{t.kept.map(({x,count})=><tr key={x}><th scope="row">{x}</th><td>{count}</td><td>{p(count,t.m.total)}</td></tr>)}</tbody>
      </table>
    </>}
    {view===2&&<><p><LessonFormula tex={t.formula}/></p><p data-sampling-report>{t.report}</p></>}
  </div>;
}
