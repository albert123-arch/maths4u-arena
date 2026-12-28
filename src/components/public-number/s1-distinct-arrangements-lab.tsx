import type {ActivityProps} from "@/lib/public-activities";
import {abcOrders,distinctArrangementsTrial,s1DistinctArrangementsLabs,type S1DistinctArrangementsModel} from "@/lib/public-s1-distinct-arrangements-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof distinctArrangementsTrial>;
function Routes({t}:{t:Trial}){
  return <>
    <text x="220" y="58">One route and one option</text>
    <path className={s.axis} d="M43 177L94 122H365M43 177L94 232H365"/>
    <circle cx="43" cy="177" r="6" fill={jade}/>
    {[[t.k,t.step,t.west],[t.c,2,t.east]].map(([r,f,total],i)=><g key={i} transform={"translate(0 "+(122+i*110)+")"}>
      <text x="111" y="-20">{i?"East":"West"}</text>
      <text x="247" y="-20">{r} × {f}</text>
      <text x="395" y="6">{total}</text>
      {Array.from({length:r},(_,k)=><g key={k} data-route>
        {Array.from({length:f},(_,j)=><circle data-option key={j} cx={110+54*k+j*6} cy="23" r="2.7" fill={i?copper:jade}/>)}
      </g>)}
    </g>)}
    <text x="220" y="309">Total · {t.west} + {t.east} = {t.west+t.east}</text>
  </>;
}
function Places({t}:{t:Trial}){
  return <>
    <text x="220" y="58">{t.n} distinct items · {t.slotMode}</text>
    <text x="220" y="102">Choices at each ordered stage</text>
    {t.r===0?<text x="220" y="169">Empty row</text>:t.factors.map((x,i)=>
      <g key={i} data-place transform={"translate("+(220+(i-(t.r-1)/2)*54)+" 166)"}>
        <rect x="-22" y="-29" width="44" height="52" fill={x?jade:copper} fillOpacity=".13" stroke={x?jade:copper} strokeWidth="2"/>
        <text y="4">{x}</text>
        <text y="57">{i+1}</text>
      </g>)}
    <text x="220" y="267">{t.c===2?"Ordered count "+t.ordered+" ÷ "+t.r+"!":t.r>t.n&&!t.c?"Too few distinct items":"Multiply the choices"}</text>
    <text x="220" y="311">Count · {t.slotCount}</text>
  </>;
}
function Grid({t}:{t:Trial}){
  const dx=44,dy=26,Y=(a:number)=>181+(a-(t.n-1)/2)*dy,X=(b:number)=>238+(b-(t.n-1)/2)*dx;
  const visible=(a:number,b:number)=>t.digits?t.allowed(a,b):t.positions.some(([i,j])=>a===i&&b===j);
  return <>
    <text x="220" y="54">{t.digits?["Any last digit","Even last digit","Odd last digit","Even with first digit at least 3"][t.c]:
      ["Either order","A before B","At least this gap","Minimum gap with A before B"][t.c]}</text>
    {t.items.map(j=><g key={j}>
      <text x={X(j)} y="81">{t.digits?j:j+1}</text>
      <text x="61" y={Y(j)+6}>{t.digits?j:j+1}</text>
      {t.items.map(i=><g key={i}>
        <rect x={X(i)-dx/2} y={Y(j)-dy/2} width={dx} height={dy} stroke="currentColor" strokeOpacity=".24" fill="none"/>
        {visible(j,i)&&<circle data-allowed cx={X(i)} cy={Y(j)} r="7" fill={t.digits&&!i?copper:jade}/>}
      </g>)}
    </g>)}
    <text x="220" y="297">{t.digits?"End pairs "+(t.zero+t.others)+" · middles "+t.middle:
      "Pairs "+t.positions.length+" · orders "+t.orders+" · fillings "+t.fill}</text>
    <text x="220" y="322">Total · {t.digits?t.digitCount:t.pairCount}</text>
  </>;
}
function Relative({t}:{t:Trial}){
  return <>
    <text x="220" y="57">{t.n} people · {t.c===6?"B and C together":t.block?"consecutive trio":"gaps allowed"}</text>
    <text x="220" y="91">{t.condition}</text>
    {abcOrders.map((w,i)=><g key={w} data-order transform={"translate("+(88+i%3*132)+" "+(137+68*Math.floor(i/3))+")"}>
      <rect x="-55" y="-24" width="110" height="56" fill={t.matches(w)?jade:copper} fillOpacity=".1"
        strokeWidth="3" stroke={w===t.word?"currentColor":"none"}/>
      <text y="-2">{w}</text>
      <text y="22">{t.matches(w)?"Fits":"Fails"}</text>
    </g>)}
    <text x="220" y="274">Rows per order · {t.perOrder}</text>
    <text x="220" y="313">{t.valid.length} × {t.perOrder} = {t.relativeCount}</text>
  </>;
}
export default function S1DistinctArrangementsLab({model,values,change}:ActivityProps<S1DistinctArrangementsModel>){
  const t=distinctArrangementsTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],[,first,last],[,min,max]]=s1DistinctArrangementsLabs[model].fields;
  const note=t.branches?"Each group of dots belongs to one route. Each dot represents a possible ticket.":
    t.slots?"Numbers inside the boxes count choices. Numbers below them label places. Ignoring order also disallows repeats.":
    t.digits?"Rows on the left give first digits. Columns across the top give last digits. Each dot is an allowed pair.":
    t.distance?"Read the earlier seat at the left and the later seat at the top. Each dot represents a pair of positions for A and B.":
    "The outline selects one order of A, B and C. Each accepted order can be completed in the same number of ways.";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption} lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.branches?<Routes t={t}/>:t.slots?<Places t={t}/>:t.relative?<Relative t={t}/>:<Grid t={t}/>}
    </RailPlot>
    <p>{note}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?first:k+1)}>{t.branches?"West routes":t.slots?"Change items":t.digits?"Change digits":"Change row size"}</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.branches?"East routes":"Next rule"}</button>
      {t.relative&&<button type="button" onClick={()=>change(2,c===6?1:(c+3)%6)}>{t.block||c===6?"Allow gaps":"Keep together"}</button>}
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<>
      <p>{t.hint}</p>
      {t.digits&&<p>Pairs ending in zero · {t.zero}. Other end pairs · {t.others}. Each permits {t.middle} middle arrangements.</p>}
      {t.distance&&<p>There are {t.n-2} other people to arrange. Each position pair admits {t.orders} {t.orders===1?"order":"orders"} of A and B.</p>}
    </>}
    {view===2&&<><p><LessonFormula tex={t.formula}/></p><p data-distinct-report>{t.report}</p></>}
  </div>;
}
