import type {ActivityProps} from "@/lib/public-activities";
import {mixedCountingTrial,s1MixedCountingLabs,type S1MixedCountingModel} from "@/lib/public-s1-mixed-counting-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof mixedCountingTrial>;
function Programme({t}:{t:Trial}){
  return <>
    <text x="220" y="60">{t.k} talks · {t.limit}</text>
    {Array.from({length:t.r},(_,i)=>{
      const ok=[i===0,!i||i===t.r-1,i!==0,!i||i===t.r-1,true][t.c];
      return <g key={i} transform={"translate("+(220+(i-(t.r-1)/2)*76)+" 123)"}>
        <rect data-can={ok} x="-29" y="-26" width="58" height="52" stroke={ok?jade:copper}
          fill={ok?jade:copper} fillOpacity={ok ? .22 : .04} strokeWidth="2"/>
        <text y="6">{ok?"A":"–"}</text>
      </g>;
    })}
    <text x="220" y="192">Places allowed for A · {t.permitted}</text>
    <text x="220" y="235">With A · {t.withName}</text>
    <text x="220" y="270">Without A · {t.without}</text>
    <text x="220" y="314">Total · {t.programmes}</text>
  </>;
}
function Weights({t}:{t:Trial}){
  const level=(x:number)=>223-126*x/Math.max(...t.counts);
  return <>
    <text x="220" y="55">{t.a} A tiles · {t.b} B tiles · one C</text>
    {t.counts.map((n,i)=><g key={i} transform={"translate("+(60+i*80)+" 0)"}>
      <rect data-pattern={t.selected.includes(i)} x="-24" y={level(n)} width="48" height={223-level(n)}
        fill={t.selected.includes(i)?jade:copper} opacity={t.selected.includes(i)?1:.32}/>
      <text y={level(n)-10}>{n}</text>
      <text y="249">{t.labels[i]}</text>
    </g>)}
    <path className={s.axis} d="M22 223H418"/>
    <text x="220" y="283">Physical draws · {t.weight} of {t.physical}</text>
    <text x="220" y="316">Possible patterns · {t.hits} of {t.visible}</text>
  </>;
}
function Neighbours({t}:{t:Trial}){
  return <>
    <text x="220" y="56">{t.k} people · {t.condition}</text>
    {t.cases.map((n,i)=>{
      const ok=t.possible.includes(i),keep=ok&&t.wanted.includes(i);
      return <g key={i} transform={"translate(0 "+(104+43*i)+")"}>
        <rect data-hit={keep} x="29" y="-23" width="382" height="37" fill={jade}
          fillOpacity={keep ? .22 : .02} stroke={keep?jade:"none"} strokeWidth="2"/>
        <text x="109" y="3">{["Neither","A alone","C alone","Both"][i]}</text>
        <text x="241" y="3">{n}</text><text x="347" y="3">{!ok?"Out":keep?"Hit":"In"}</text>
      </g>;
    })}
    <text x="220" y="282">Eligible · {t.denominator}</text>
    <text x="220" y="318">Probability · {t.fraction}</text>
  </>;
}
function Pairs({t}:{t:Trial}){
  return <>
    <text x="220" y="54">Choose {t.size} from {t.k} pairs</text>
    {Array.from({length:t.k},(_,i)=><g key={i} transform={"translate("+(220+(i-(t.k-1)/2)*66)+" 109)"}>
      <rect x="-26" y="-31" width="52" height="88" stroke="currentColor" rx="19" fill="none"/>
      {[0,1].map(j=>{
        const hit=t.numerator>0&&(i<t.j||i<t.j+t.singles&&j===0);
        return <circle key={j} data-person={hit} cy={-6+38*j} r="13" stroke={jade} strokeWidth="2" fill={hit?jade:"none"}/>;
      })}
    </g>)}
    <text x="220" y="207">{t.numerator?t.j+" complete · "+t.singles+" single"+(t.singles===1?"":"s"):"Impossible selection"}</text>
    <text x="220" y="244">Counts for 0, 1, 2 complete pairs</text>
    <text x="220" y="277">{t.ways.join("  ·  ")}</text>
    <text x="220" y="315">Probability · {t.fraction}</text>
  </>;
}
function Marked({t}:{t:Trial}){
  return <>
    <text x="220" y="54">Choose 4 from {t.k} pairs</text>
    <text x="91" y="93">From AB</text><text x="271" y="93">Complete pairs</text>
    {[0,1,2].map(x=><text key={x} x={176+x*94} y="123">{x}</text>)}
    {t.matrix.map((line,q)=><g key={q} transform={"translate(0 "+(157+45*q)+")"}>
      <text x="91" y="5">{q}</text>
      {line.map(cell=><g key={cell.x} transform={"translate("+(176+cell.x*94)+" 0)"}>
        <rect data-kept={cell.allowed} x="-43" y="-21" width="86" height="40" stroke={cell.allowed?jade:"none"}
          fill={jade} fillOpacity={cell.allowed&&q===t.c ? .24 : .025} strokeWidth={q===t.c?3:1}/>
        <text y="5">{cell.allowed?cell.count:"–"}</text>
      </g>)}
    </g>)}
    <text x="220" y="294">Wanted from AB · {t.c}</text>
    <text x="220" y="320">Probability · {t.fraction}</text>
  </>;
}
export default function S1MixedCountingLab({model,values,change}:ActivityProps<S1MixedCountingModel>){
  const t=mixedCountingTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],[,first,last],[,min,max]]=s1MixedCountingLabs[model].fields;
  const note=t.programme?"Each A marks an alternative place for the same talk. Count the two cases separately.":
    t.tiles?"Each bar counts physical pairs of tiles giving a visible pattern. A zero bar is impossible in both experiments.":
    t.row?"In and Hit count towards the denominator. Only Hit counts towards the numerator. Out means excluded by the information.":
    t.pairs?"Each outline contains a pair of people. Filled dots illustrate one eligible group if a group exists.":
    "AB is one marked pair. The rows count members chosen from AB. Dashes exclude cells from the denominator. Shading marks favourable cells.";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption} lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.programme?<Programme t={t}/>:t.tiles?<Weights t={t}/>:t.row?<Neighbours t={t}/>:t.pairs?<Pairs t={t}/>:<Marked t={t}/>}
    </RailPlot>
    <p>{note}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?first:k+1)}>{t.programme?"Change talks":t.tiles?"Change A count":t.row?"Change people":"Change pairs"}</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.programme?"Next rule":t.tiles?"Change B count":t.row?"Next condition":
        t.pairs?"Change size":"Change target"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<>
      <p>{t.hint}</p>
      {t.marked&&<p>Favourable groups · {t.numerator}. All retained groups · {t.denominator}.</p>}
    </>}
    {view===2&&<><p><LessonFormula tex={t.formula}/></p><p data-mixed-report>{t.report}</p></>}
  </div>;
}
