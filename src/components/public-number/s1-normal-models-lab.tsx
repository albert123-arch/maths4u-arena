import type {ActivityProps} from "@/lib/public-activities";
import {countEvents,fourPlaces as four,modelTrial,pairEvents,type S1NormalModelsModel} from "@/lib/public-s1-normal-models-tools";
import {Modes,copper,jade,RailPlot} from "./am-vector-plane";
import {NormalCurve} from "./s1-normal-curve";
import s from "./curve-plane.module.css";

type Data=ReturnType<typeof modelTrial>;

function Mosaic({d}:{d:Extract<Data,{kind:"regions"}>}){
  const x=50+340*d.width;
  return <>
    <text x="220" y="54">{d.base} · {four(d.width)}</text>
    {d.pieces.map((_,i)=>{
      const a=i<2,hit=i%2===0,y=80+172*d.heights[a?0:1];
      const selected=d.chosen.includes(i);
      const strong=d.route&&d.eventIndex===1&&i===0;
      return <rect key={i} data-selected={selected} x={a?50:x} width={a?x-50:390-x}
        y={hit?80:y} height={hit?y-80:252-y} fill={strong?copper:jade} fillOpacity={strong ? .95 : selected ? .65 : .06}/>;
    })}
    <rect x="50" y="80" width="340" height="172" className={s.axis}/>
    <path d={"M"+x+" 80V252M50 "+(80+172*d.heights[0])+"H"+x+"V"+(80+172*d.heights[1])+"H390"} className={s.axis}/>
    <text x="220" y="283">{d.route?"A on left · B on right":"First hit on left · miss on right"}</text>
    <text x="220" y="309">{d.route?"Hit above · miss below":"Second hit above · miss below"}</text>
  </>;
}

function Bars({d}:{d:Extract<Data,{kind:"counts"}>}){
  const width=352/(d.n+1),high=Math.max(...d.bars);
  return <>
    <text x="220" y="51">Single hit · p = {four(d.p)}</text>
    <path className={s.axis} d="M44 76V258H396"/>
    <path className={s.guide} d="M44 79H396"/>
    {d.bars.map((v,k)=>{
      const h=179*v/high;
      return <g key={k}>
        <rect data-selected={d.chosen[k]} x={46+k*width} y={258-h} width={width-4} height={h}
          fill={d.chosen[k]?jade:"currentColor"} opacity={d.chosen[k]?1:.18}/>
        <text x={44+(k+.5)*width} y="283">{k}</text>
      </g>;
    })}
    <text x="220" y="311">Hits · tallest bar ≈ {four(high)}</text>
  </>;
}

export default function S1NormalModelsLab({model,values,change}:ActivityProps<S1NormalModelsModel>){
  const d=modelTrial(model,values),{step,index,view,eventIndex}=d;
  const route=d.kind==="regions"&&d.route;
  const choice=d.kind==="counts"?countEvents:d.kind==="regions"?(route?["Both routes","Highlight A"]:pairEvents):["Given set","Overlap"];
  return <div className={s.lab}>
    {d.kind==="condition"&&<p>Given {d.retained}, find the chance of {d.event}.</p>}
    {d.kind==="regions"&&<p>A hit means exceeding the cut. {route?"Route A":"First"} at z = {d.z1}. {route?"Route B":"Second"} at z = {d.z2}.</p>}
    {d.kind==="counts"&&<p>Count the readings above z = {d.z}.</p>}
    <RailPlot title={d.title} desc={d.title+". "+d.caption} caption={d.caption}
      lo={route?0:-20} hi={20} formatTick={v=>route?5*v+"%":v/10} probe={step} move={v=>change(0,v)}>
      {d.kind==="condition"?<>
        <NormalCurve boundaries={d.boundaries} spans={d.spans}/>
        <text x="220" y="307">{eventIndex?"Overlap":"Given area"} ≈ {four(eventIndex?d.both:d.total)}</text>
      </>:d.kind==="regions"?<Mosaic d={d}/>:<Bars d={d}/>}
    </RailPlot>
    <div>{choice.map((label,i)=><button type="button" key={label} aria-pressed={i===eventIndex} onClick={()=>change(2,i)}>{label}</button>)}</div>
    <div>{d.kind==="counts"?
      <button type="button" onClick={()=>change(1,index===8?2:index+1)}>Change trial count</button>:
      route||d.kind==="condition"&&d.band?
      <button type="button" onClick={()=>change(1,index%5+1)}>{route?"Next pair":"Next strip"}</button>:
      <button type="button" onClick={()=>change(1,index===3?-3:index+1)}>{d.kind==="condition"?"Change given cut":"Change second cut"}</button>}
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{d.hint}</p>}
    {view===2&&<>
      {d.kind==="regions"&&<table>
        <caption>Joint probabilities</caption>
        <thead><tr><th scope="col">{route?"Route":"First"}</th><th scope="col">{route?"Hit":"Second hit"}</th><th scope="col">{route?"Miss":"Second miss"}</th></tr></thead>
        <tbody>{[0,1].map(i=><tr key={i}><th scope="row">{(route?["A","B"]:["Hit","Miss"])[i]}</th>
          <td>{four(d.pieces[2*i])}</td><td>{four(d.pieces[2*i+1])}</td>
        </tr>)}</tbody>
      </table>}
      {d.kind==="counts"&&<table>
        <caption>Binomial probabilities</caption>
        <thead><tr><th scope="col">Hits</th><th scope="col">Probability</th></tr></thead>
        <tbody>{d.bars.map((v,k)=><tr key={k}><th scope="row">{k}</th><td>{v<.00005?"< 0.0001":four(v)}</td></tr>)}</tbody>
      </table>}
      <p data-model-report>{d.report}</p>
    </>}
  </div>;
}
