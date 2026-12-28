import type {ActivityProps} from "@/lib/public-activities";
import {ratioText as p} from "@/lib/public-s1-distribution-tables-tools";
import {binomialModelsTrial,s1BinomialModelsLabs,type S1BinomialModelsModel} from "@/lib/public-s1-binomial-models-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof binomialModelsTrial>;
function Tickets({t}:{t:Trial}){
  return <>
    <text x="220" y="59">{t.k?"Without replacement":"With replacement"}</text>
    {[t.step,t.marks].map((n,i)=><g key={i} transform={"translate(0 "+(101+123*i)+")"}>
      <text x="220">{i?["Before drawing","After a mark","After a blank"][t.c]:"At the start"}</text>
      {Array.from({length:i?t.stock:6},(_,j)=><g key={j} transform={"translate("+(45+j*50)+" 45)"}>
        <rect x="-20" y="-21" width="40" height="42" fill={jade} fillOpacity={j<n?.22:.03} stroke={jade}/>
        {j<n&&<path d="M-11 0L-4 8L11 -9" fill="none" stroke={jade} strokeWidth="4"/>}
      </g>)}
      <text x="370" y="51" data-chance={i}>{i?t.after:t.before}</text>
    </g>)}
    <text x="220" y="314">Chance of drawing a mark</text>
  </>;
}
function Arrangement({t}:{t:Trial}){
  return <>
    <text x="220" y="56">Success probability · {p(t.a,4)}</text>
    {t.route.map((hit,i)=><g key={i} transform={"translate("+(66+77*i)+" 118)"}>
      <circle r="25" stroke={hit?jade:copper} fill={hit?jade:copper} fillOpacity=".14"/>
      <text data-hit={hit} y="6">{hit?"S":"F"}</text>
      <text y="61">{p(hit?t.a:4-t.a,4)}</text>
    </g>)}
    <text x="220" y="227">This order · {p(t.one,t.total)}</text>
    <text x="220" y="267">Possible orders · {t.ways}</text>
    <text x="220" y="307">All orders · {p(t.sum,t.total)}</text>
  </>;
}
function Binostat({t}:{t:Trial}){
  const x=(i:number,r:number)=>220+58*r-29*i,y=(i:number)=>70+20*i;
  return <>
    <text x="220" y="51">{t.balls} {t.balls===1?"ball":"balls"} · run {t.c}</text>
    {t.path.slice(0,6).map((_,i)=>Array.from({length:i+1},(_,r)=>
      <g key={i+"-"+r}>
        <path d={"M"+x(i,r)+" "+y(i)+"l-29 20m29 -20l29 20"} stroke={jade} fill="none" opacity=".45"/>
        <circle cx={x(i,r)} cy={y(i)} r="4" fill={jade}/>
      </g>))}
    <polyline data-last-ball={t.path[6]} points={t.path.map((r,i)=>x(i,r)+","+y(i)).join(" ")} fill="none" stroke={copper} strokeWidth="3"/>
    <circle cx={x(6,t.path[6])} cy={y(6)} fill={copper} r="6"/>
    {t.landings.map((v,i)=><g key={i} transform={"translate("+x(6,i)+" 288)"}>
      <rect x="-17" y={-82*v/t.balls} width="34" height={82*v/t.balls} fill={jade} data-balls={v}/>
      <path d={"M-22 "+(-82*t.weights[i]/t.total)+"h44"} stroke={copper} strokeWidth="3"/>
      <text y="26">{i}</text>
    </g>)}
    <path className={s.axis} d="M16 288H424"/>
  </>;
}
function Selection({t}:{t:Trial}){
  return <>
    <text x="220" y="55">B({t.n}, {p(t.a,4)}) · {t.event}</text>
    {t.weights.map((v,i)=><g key={i} transform={"translate("+(40+360*i/t.n)+" 241)"}>
      <rect x="-21" y={-139*v/Math.max(...t.weights)} width="42" height={139*v/Math.max(...t.weights)}
        fill={jade} data-selected={t.includes(i)} opacity={t.includes(i)?1:.2}/>
      <text y={-139*v/Math.max(...t.weights)-10}>{t.window?v/64:v}</text>
      <text y="27">{i}</text>
    </g>)}
    <path className={s.axis} d="M14 241H426"/>
    <text x="220" y="312">Selected probability · {p(t.sum,t.total)}</text>
  </>;
}
function Results({t}:{t:Trial}){
  if(t.replace)return null;
  return <table>
    <caption>Success count in {t.n} trials</caption>
    <thead><tr><th scope="col">Count</th><th scope="col">Probability</th><th scope="col">{t.board?"Balls":"Included"}</th></tr></thead>
    <tbody>{t.weights.map((v,i)=><tr key={i}><th scope="row">{i}</th><td>{p(v,t.total)}</td>
      <td>{t.board?t.landings[i]:t.includes(i)?"Yes":"No"}</td></tr>)}</tbody>
  </table>;
}
export default function S1BinomialModelsLab({model,values,change}:ActivityProps<S1BinomialModelsModel>){
  const t=binomialModelsTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],[,first,last],[,min,max]]=s1BinomialModelsLabs[model].fields;
  const note=t.replace?"One draw is uniform. Compare the next chance after a mark and after a blank. With replacement, mix thoroughly before each independent draw.":
    t.pattern?"S means success, F means failure. Each trial has its probability underneath. Rotate to see some of the possible orders.":
    t.board?"The line traces the last ball. Each right turn adds one. Bars show observed proportions. Horizontal ticks mark the exact probabilities on the same scale.":
    "Solid bars meet the condition. Labels give weights out of "+(t.window?"64.":"1024.");
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption} lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.replace?<Tickets t={t}/>:t.pattern?<Arrangement t={t}/>:t.board?<Binostat t={t}/>:<Selection t={t}/>}
    </RailPlot>
    <p>{note}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?first:k+1)}>{t.replace?"Change rule":t.board?"Next batch":t.window?"Move upper":"Change chance"}</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.replace?"Next observation":t.pattern?"Rotate":t.board?"Drop again":t.tail?"Next comparison":"Change ends"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<><p>{t.hint}</p><Results t={t}/></>}
    {view===2&&<><p><LessonFormula tex={t.formula}/></p><p data-binomial-report>{t.report}</p></>}
  </div>;
}
