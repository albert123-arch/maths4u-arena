import type {ActivityProps} from "@/lib/public-activities";
import {probabilityLabel as p,sampleSpacesTrial,s1SampleSpacesLabs,type S1SampleSpacesModel} from "@/lib/public-s1-sample-spaces-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof sampleSpacesTrial>;
function Grid({t}:{t:Trial}){
  const x=(j:number)=>236+(j-(t.sides-1)/2)*50;
  return <>
    {t.values.map((v,i)=><g key={v}>
      <text x={x(i)} y="57">{v}</text>
      <text x="67" y={177+(i-(t.sides-1)/2)*34}>{v}</text>
      {t.totals[i].map((n,j)=><g key={j} transform={"translate("+x(j)+" "+(171+(i-(t.sides-1)/2)*34)+")"}>
        <rect data-sum={t.accepts(n)} x="-23" y="-16" width="46" height="32" fill={jade} fillOpacity={t.accepts(n) ? .22 : .02}
          stroke={t.accepts(n)?jade:"currentColor"} strokeOpacity={t.accepts(n)?1:.25} strokeWidth="2"/>
        <text y="6">{n}</text>
      </g>)}
    </g>)}
    <text x="220" y="315">Probability · {t.good} of {t.all} = {p(t.good,t.all)}</text>
  </>;
}
function Experiment({t}:{t:Trial}){
  const Y=(n:number)=>221-127*n/Math.max(...t.observed,...t.expected);
  return <>
    <text x="220" y="55">Sample {t.c} · weight of a six {t.bias}</text>
    {t.observed.map((n,i)=><g key={i} transform={"translate("+(58+65*i)+" 0)"}>
      <rect data-rolls={n} x="-21" y={Y(n)} width="42" height={221-Y(n)} fill={jade} opacity=".68"/>
      <path d={"M-27 "+Y(t.expected[i])+"h54"} stroke={copper} strokeWidth="4"/>
      <text y={Math.min(Y(t.expected[i]),Y(n))-10}>{n}</text><text y="246">{i+1}</text>
    </g>)}
    <path className={s.axis} d="M24 221H416"/>
    <text x="220" y="281">Sixes · {t.observed[5]} of {t.rolls}</text>
    <text x="220" y="315">Observed {(t.observed[5]/t.rolls).toFixed(3)} · model {p(t.bias,5+t.bias)}</text>
  </>;
}
function Regions({t}:{t:Trial}){
  return <>
    <text x="220" y="57">Total {t.n} · A has {t.a} · B has {t.b}</text>
    {t.pieces.map((n,i)=><g key={i} transform={"translate(0 "+(103+43*i)+")"}>
      <text x="79" y="6">{["A only","Both","B only","Neither"][i]}</text>
      <rect data-included={t.pick.includes(i)} x="152" y="-13" width={n*195/Math.max(t.a,t.b,...t.pieces)}
        height="26" fill={t.pick.includes(i)?jade:copper} opacity={t.pick.includes(i)?1:.3}/>
      <text x="383" y="6">{n}</text>
    </g>)}
    <text x="220" y="280">{t.regionRule}</text>
    <text x="220" y="315">Probability · {t.kept} of {t.n} = {p(t.kept,t.n)}</text>
  </>;
}
function Relation({t}:{t:Trial}){
  return <>
    <text x="220" y="56">A · {t.first} labels from 1 to {t.count}</text>
    {t.labels.map(({i,inA,inB})=><g key={i} transform={"translate("+(58+(i-1)%6*65)+" "+(109+58*Math.floor((i-1)/6))+")"}>
      <circle data-both={inA&&inB} r="23" fill={inA?jade:"none"} fillOpacity=".22"
        stroke={inB?copper:"currentColor"} strokeWidth={inB?4:1} strokeDasharray={inB?undefined:"2 3"}/>
      <text y="6">{i}</text>
    </g>)}
    <text x="220" y="229">Intersection {p(t.ab,t.count)} · product {p(t.na*t.nb,t.count**2)}</text>
    <text x="220" y="272">{t.exclusive?"Mutually exclusive":"Can occur together"}</text>
    <text x="220" y="313">{t.independent?"Independent":"Dependent"}</text>
  </>;
}
function Colours({t}:{t:Trial}){
  const colours=["R","B","G"];
  return <>
    <text x="220" y="56">Sectors · {t.weights[0]} red, {t.weights[1]} blue, 1 green</text>
    {t.cells.map((line,i)=><g key={i}>
      <text x={155+100*i} y="95">{colours[i]}</text>
      <text x="65" y={136+49*i}>{colours[i]}</text>
      {line.map(({j,hit,weight})=><g key={j} transform={"translate("+(155+100*j)+" "+(130+49*i)+")"}>
        <rect data-spin={hit} x="-46" y="-22" width="92" height="44" fill={jade} fillOpacity={hit ? .24 : .025}
          stroke={hit?jade:"currentColor"} strokeWidth={hit?3:1}/>
        <text y="6">{weight}</text>
      </g>)}
    </g>)}
    <text x="220" y="283">{t.spinRule}</text>
    <text x="220" y="317">Probability · {p(t.win,t.sectors**2)}</text>
  </>;
}
export default function S1SampleSpacesLab({model,values,change}:ActivityProps<S1SampleSpacesModel>){
  const t=sampleSpacesTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],[,first,last],[,min,max]]=s1SampleSpacesLabs[model].fields;
  const note=t.grid?"Read die one down the left and die two across the top. Highlighted cells meet the rule.":
    t.trial?"Bars show simulated counts and short lines show expected counts. A new sample starts a fresh sequence. The observed proportion is rounded to three decimals.":
    t.regions?"Solid bars are included in the event. Each person is counted in exactly one region.":
    t.compare?"Choose a label uniformly. Shading indicates A. A thick, solid outline indicates B. Shared labels have both marks.":
    "Rows represent the first spin and columns the second. Each cell counts equally likely sector pairs. R, B and G denote the three colours.";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption} lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.grid?<Grid t={t}/>:t.trial?<Experiment t={t}/>:t.regions?<Regions t={t}/>:t.compare?<Relation t={t}/>:<Colours t={t}/>}
    </RailPlot>
    <p>{note}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?first:k+1)}>{t.grid?"Change faces":t.trial?"Change bias":t.regions?"Next event":
        t.compare?"Change labels":"Change blue"}</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.grid?"Next rule":t.trial?"New sample":t.regions?"Change population":
        t.compare?"Switch A":"Next event"}</button>
      {t.trial&&<button type="button" onClick={()=>change(0,step===5?1:5)}>{step===5?"First 120 rolls":"Extend to 600"}</button>}
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<>
      <p>{t.hint}</p>
      {t.compare&&<p>In A · {t.na}. In B · {t.nb}. In both · {t.ab}.</p>}
      {t.trial&&<p>Expected sixes · {Number(t.expected[5].toFixed(2))} to at most two decimal places.</p>}
    </>}
    {view===2&&<><p><LessonFormula tex={t.formula}/></p><p data-spaces-report>{t.report}</p></>}
  </div>;
}
