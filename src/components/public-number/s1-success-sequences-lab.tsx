import type {ActivityProps} from "@/lib/public-activities";
import {ratioText as p} from "@/lib/public-s1-distribution-tables-tools";
import {successSequencesTrial,s1SuccessSequencesLabs,type S1SuccessSequencesModel} from "@/lib/public-s1-success-sequences-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof successSequencesTrial>;
function Finish({t}:{t:Trial}){
  return <>
    <text x="220" y="55">Success {t.rank} on trial {t.time} · p = {p(t.a,4)}</text>
    {Array.from({length:t.time},(_,i)=><g key={i} transform={"translate("+(220+53*(i-(t.time-1)/2))+" 132)"}>
      <text y="-36">{i+1}</text>
      <rect x="-21" y="-21" width="42" height="42" fill={i===t.time-1?copper:jade} fillOpacity=".15" stroke={jade}/>
      <text data-outcome={i} y="6">{i===t.time-1?"S":t.finish?"?":t.possible?i===t.first-1?"S":"F":"–"}</text>
    </g>)}
    <text x="220" y="202">{t.finish?"Earlier successes required · "+(t.rank-1):
      t.possible?"Both positions fixed":"First must come before second"}</text>
    <text x="220" y="243">Possible earlier arrangements · {t.ways}</text>
    <text x="220" y="281">{t.finish?"On the trial · "+p(t.on,t.current.total):"This pair · "+p(t.one,t.current.total)}</text>
    <text x="220" y="317">{t.finish?"By the trial · "+p(t.by,t.current.total):"Given second time · "+p(t.one,t.on)}</text>
  </>;
}
function Clocks({t}:{t:Trial}){
  const x=(i:number)=>140+78*i;
  return <>
    <text x="220" y="55">A · {p(t.pa,4)} and B · {p(t.pb,4)}</text>
    {t.cells.map((row,i)=><text key={i} x={x(i)} y="91">B = {i+1}</text>)}
    {t.cells.map((row,i)=><g key={i} transform={"translate(0 "+(122+i*46)+")"}>
      <text x="56" y="6">A = {i+1}</text>
      {row.map((w,j)=><g key={j} transform={"translate("+x(j)+" 0)"}>
        <rect data-meeting={i===j} x="-37" y="-21" width="74" height="42" fill={jade} fillOpacity={i===j?.29:.04} stroke={jade}/>
        <text y="6">{w}</text>
      </g>)}
    </g>)}
    <text x="220" y="317">Tie weight · {t.equal} of {t.den}</text>
  </>;
}
function Bag({t}:{t:Trial}){
  const left=t.replace?6:7-t.draw;
  return <>
    <text x="220" y="52">{t.replace?"Replace each item":"Keep unmarked items out"}</text>
    <text x="220" y="94">{t.draw-1} preceding blanks · {t.marks} initial marks</text>
    {left>=t.marks?Array.from({length:left},(_,i)=><g key={i} transform={"translate("+(220+59*(i-(left-1)/2))+" 155)"}>
      <circle r="22" stroke={jade} strokeWidth="2" fill={jade} fillOpacity={i<t.marks?.28:.03}/>
      <text y="6" data-mark={i<t.marks}>{i<t.marks?"M":"–"}</text>
    </g>):<text x="220" y="160">Too few blanks for this route</text>}
    <text x="220" y="224">Chance at next draw · {t.next}</text>
    <text x="220" y="269">First mark here · {t.point}</text>
    <text x="220" y="315">Mean draw number · {t.replace?p(6,t.marks):t.average}</text>
  </>;
}
function Race({t}:{t:Trial}){
  return <>
    <text x="220" y="52">{["Any result","Two S first","Two F first"][t.k]} · {["any length","two trials","three trials"][t.c]}</text>
    {t.paths.map(({s:label,w,keep},i)=><g key={label} transform={"translate(0 "+(82+i*38)+")"}>
      <text x="56" y="6">{label}</text>
      <rect data-retained={keep} x="102" y="-12" width={218*w/Math.max(...t.paths.map(r=>r.w))} height="24" fill={jade} opacity={keep?1:.18}/>
      {keep&&<circle cx="94" r="4" fill={copper}/>}
      <text x="374" y="6">{p(w,512)}</text>
    </g>)}
    <text x="220" y="319">Selected probability · {p(t.selected,512)}</text>
  </>;
}
function Results({t}:{t:Trial}){
  if(t.finish||t.both)return <table>
    <caption>Earlier successes before trial {t.time}</caption>
    <thead><tr><th scope="col">Count</th><th scope="col">Probability</th><th scope="col">Required</th></tr></thead>
    <tbody>{t.prior.weights.map((w,i)=><tr key={i}><th scope="row">{i}</th><td>{p(w,t.prior.total)}</td><td>{i===t.rank-1?"Yes":"No"}</td></tr>)}</tbody>
  </table>;
  if(t.bag&&!t.replace)return <table>
    <caption>Possible placements of the marks</caption>
    <thead><tr><th scope="col">First mark</th><th scope="col">Ways</th><th scope="col">Probability</th></tr></thead>
    <tbody>{t.slots.map((w,i)=><tr key={i}><th scope="row">{i+1}</th><td>{w}</td><td>{p(w,t.sets)}</td></tr>)}</tbody>
  </table>;
  return null;
}
export default function S1SuccessSequencesLab({model,values,change}:ActivityProps<S1SuccessSequencesModel>){
  const t=successSequencesTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],[,first,last],[,min,max]]=s1SuccessSequencesLabs[model].fields;
  const note=t.finish?"Each question mark is an earlier trial. S fixes the final success. Compare the two probabilities below.":
    t.both?"S means success, F means failure. The arrangement count covers all possible first positions for this second time.":
    t.clocks?"Rows and columns are finish times. Each cell is a weight out of "+t.den+". Shaded cells are ties. The grid omits all later times.":
    t.bag?"M marks an item in the bag. The next chance assumes every earlier draw was blank. The first-mark probability includes those initial failures.":
    "S is success, F is failure. A dot marks each complete path meeting both filters. Bar length is proportional to its probability.";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption} lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.finish||t.both?<Finish t={t}/>:t.clocks?<Clocks t={t}/>:t.bag?<Bag t={t}/>:<Race t={t}/>}
    </RailPlot>
    <p>{note}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?first:k+1)}>{t.finish?"Change chance":t.both?"Move second":t.clocks?"Change A":t.bag?"Change marks":"Next winner"}</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.finish?"Change target":t.both?"Change chance":t.clocks?"Change B":t.bag?"Change rule":"Next length"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<><p>{t.hint}</p><Results t={t}/></>}
    {view===2&&<><p><LessonFormula tex={t.formula}/></p><p data-binomial-report>{t.report}</p></>}
  </div>;
}
