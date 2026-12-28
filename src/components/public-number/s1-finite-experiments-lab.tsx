import type {ActivityProps} from "@/lib/public-activities";
import {ratioText as p} from "@/lib/public-s1-distribution-tables-tools";
import {finiteExperimentsTrial,s1FiniteExperimentsLabs,type S1FiniteExperimentsModel} from "@/lib/public-s1-finite-experiments-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof finiteExperimentsTrial>;
function Pairs({t}:{t:Trial}){
  const x=(j:number)=>242+54*(j-(t.b.length-1)/2);
  const y=(i:number)=>176+35*(i-(t.a.length-1)/2);
  return <>
    {t.b.map((v,j)=><g key={j} transform={"translate("+x(j)+" 51)"}>
      {t.labels&&<circle r="18" stroke={copper} fill="none" strokeWidth="2"/>}
      <text y="6">{v}</text>
    </g>)}
    {t.grid.map((row,i)=><g key={i} transform={"translate(0 "+y(i)+")"}>
      {t.labels&&<circle cx="48" r="16" stroke={jade} fill="none" strokeWidth="2"/>}
      <text x="48" y="6">{t.a[i]}</text>
      {row.map((v,j)=>{
        const selected=v===t.step;
        const other=t.gap&&t.c===1&&v===-t.step&&t.step!==0;
        const region=t.extreme&&(t.c?v<t.step:v>t.step);
        return <g key={j} transform={"translate("+x(j)+" 0)"}>
          <rect data-hit={selected} data-reflection={other} x="-25" y="-16" width="50" height="32" rx={t.labels?10:2}
            stroke={selected?jade:other?copper:"currentColor"} strokeWidth={selected||other?3:1}
            strokeDasharray={other?"5 4":undefined} strokeOpacity={selected||other?1:.32}
            fill={jade} fillOpacity={selected ? .25 : region ? .11 : .015}/>
          <text y="6">{v}</text>
        </g>;
      })}
    </g>)}
    <text x="220" y="313">Selected · {t.selected} of {t.m.total} = {t.prob}</text>
  </>;
}
function Counts({t}:{t:Trial}){
  return <>
    <text x="220" y="57">Success rates · {t.rates.map(x=>p(x,5)).join(", ")}</text>
    {t.scores.map((x,i)=><g key={i} transform={"translate("+(67+i*102)+" 0)"}>
      <text y="96">{x} S</text>
      {t.paths.filter(row=>row.score===x).map(({word,weight},j)=><g key={word} transform={"translate(0 "+(132+42*j)+")"}>
        <rect data-path={word} x="-46" y="-19" width="92" height="38" rx="4" fill={jade} fillOpacity={.07+.55*weight/64} stroke={jade}/>
        <text y="6">{word} · {weight}</text>
      </g>)}
      <path d="M-43 248H43" className={s.axis}/>
      <text data-weight={t.counts[i]} y="276">{t.counts[i]}</text>
    </g>)}
    <text x="220" y="315">Total weight · {t.m.total}</text>
  </>;
}
function Distribution({t}:{t:Trial}){
  return <table>
    <caption>{t.label} distribution</caption>
    <thead><tr><th scope="col">x</th><th scope="col">{t.trials?"Weight":"Count"}</th><th scope="col">P(X = x)</th></tr></thead>
    <tbody>{t.scores.map((v,i)=><tr key={v}>
      <th scope="row">{v}</th><td>{t.counts[i]}</td><td>{p(t.counts[i],t.m.total)}</td>
    </tr>)}</tbody>
  </table>;
}
export default function S1FiniteExperimentsLab({model,values,change}:ActivityProps<S1FiniteExperimentsModel>){
  const t=finiteExperimentsTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],[,first,last],[,min,max]]=s1FiniteExperimentsLabs[model].fields;
  const note=t.sums?"The first spinner labels the rows and the second labels the columns. Each cell gives the sum of its labels.":
    t.gap?"In signed mode subtract the column value from the row value. Dashed outlines mark the opposite non-zero difference.":
    t.extreme?"Strong outlines mark the chosen value. Lighter shading adds the smaller maxima or the larger minima.":
    t.labels?"Each circled label belongs to a separate equal sector. The two independent spinners produce sixteen equally likely pairs.":
    "Each entry gives a path and its weight out of 125. The number below each column is the combined weight for that success count.";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption} lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.trials?<Counts t={t}/>:<Pairs t={t}/>}
    </RailPlot>
    <p>{note}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?first:k+1)}>{t.sums?"First spinner":t.labels?"Change rows":t.trials?"Change second":"Change sides"}</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.sums?"Second spinner":t.gap?"Switch sign rule":t.extreme?"Swap extreme":
        t.labels?"Change columns":"Change third"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<><p>{t.hint}</p><Distribution t={t}/></>}
    {view===2&&<>
      <p><LessonFormula tex={t.formula}/></p><p>Most likely · {t.modes.join(", ")}. Second moment · {t.m.square}.</p>
      <p data-experiment-report>{t.report}</p>
    </>}
  </div>;
}
