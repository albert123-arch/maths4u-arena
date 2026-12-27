import type {ActivityProps} from "@/lib/public-activities";
import {decisionTrial,type S1NormalDecisionsModel} from "@/lib/public-s1-normal-decisions-tools";
import {Modes,copper,jade,RailPlot} from "./am-vector-plane";
import {NormalCurve} from "./s1-normal-curve";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof decisionTrial>;
function Sources({d}:{d:Extract<Trial,{kind:"mixture"}>}){
  return <>
    <text x="220" y="61">A rate {d.a} · B rate {d.b}</text>
    {[d.fresh,d.shared].map((p,i)=><g key={i} transform={"translate(0 "+(99+i*102)+")"}>
      <text x="220" y="0">{i?"One shared source":"Fresh source each time"}</text>
      <rect x="50" y="14" width="340" height="43" className={s.axis}/>
      <rect x="50" y="14" width={340*p} height="43" fill={i?copper:jade} data-hit={p}/>
    </g>)}
    {[0,.25,.5,.75,1].map(t=><g key={t}>
      <path className={s.grid} d={"M"+(50+340*t)+" 268v12"}/>
      <text x={50+340*t} y="302">{t}</text>
    </g>)}
  </>;
}

function Attempts({d}:{d:Extract<Trial,{kind:"attempts"}>}){
  const y=(p:number)=>269-p*189;
  return <>
    <text x="220" y="55">Target = {d.target}</text>
    {d.probabilities.slice(1).map((p,i)=>
      <rect key={i} data-count={i+1} x={46+14*i} y={y(p)} width="12" height={269-y(p)}
        fill={i+1===d.step?copper:jade} opacity={i+1===d.step?1:.48}/>)}
    <path className={s.axis} d="M45 80V269H395"/>
    <path className={s.guide} d={"M45 "+y(d.target)+"H395"}/>
    {[0,.5,1].map(v=><text key={v} x="25" y={y(v)+6}>{v}</text>)}
    {[1,5,10,15,20,25].map(n=><text key={n} x={52+14*(n-1)} y="296">{n}</text>)}
  </>;
}

export default function S1NormalDecisionsLab({model,values,change}:ActivityProps<S1NormalDecisionsModel>){
  const d=decisionTrial(model,values),{step,index,view}=d;
  const lo=d.kind==="mixture"?0:1;
  const neighbour=(v:number)=>change(0,step+v);
  return <div className={s.lab}>
    {d.kind==="inverse"&&<p>{d.conditional?"Given tail area ≈ "+d.retained:
      index+" independent readings"+(d.scoreOnly?"":", mean "+d.mean+" and standard deviation "+d.sd)+". Shading shows one reading below the cut."}</p>}
    {d.kind==="threshold"&&<p>{d.critical?"Binomial with n = "+d.n+" and p = "+d.p+". Normal approximation.":
      d.size+" "+(d.size===1?"reading":"independent readings")+", mean "+d.mean+" and standard deviation "+d.sd+". Single upper tail shown."}</p>}
    <RailPlot title={d.title} desc={d.title+". "+d.caption} caption={d.caption}
      lo={lo} hi={d.high} probe={step} move={v=>change(0,v)}
      formatTick={v=>d.kind==="mixture"||d.kind==="inverse"&&d.conditional?5*v+"%":d.kind==="threshold"?d.mean+(d.lower?-v:v):v}>
      {d.kind==="attempts"?<Attempts d={d}/>:d.kind==="mixture"?<Sources d={d}/>:d.kind==="threshold"?
        <NormalCurve boundaries={[d.z]} spans={d.lower?[[-Infinity,d.z]]:[[d.z,Infinity]]} mean={d.mean} sd={d.sd}/>:
        <NormalCurve boundaries={d.conditional?[d.given,d.z]:[d.z]} spans={d.conditional?[[d.z,Infinity]]:[[-Infinity,d.z]]}
          mean={d.scoreOnly?undefined:d.mean} sd={d.sd}/>}
    </RailPlot>
    <div>
      {d.kind==="inverse"?d.conditional?
        <button type="button" onClick={()=>change(1,index===2?-2:index+1)}>Change given limit</button>:<>
          <button type="button" onClick={()=>change(1,index===5?2:index+1)}>Change batch size</button>
          <button type="button" onClick={()=>change(2,1-d.mode)}>Switch event</button>
          <button type="button" onClick={()=>change(3,(values[3]+1)%3)}>Change scale</button>
        </>:<>
          {d.kind==="threshold"&&d.critical&&<button type="button" onClick={()=>change(2,1-d.mode)}>Switch tail</button>}
          {d.kind==="mixture"&&<button type="button" onClick={()=>change(2,d.n===5?2:d.n+1)}>Change trials</button>}
          <button type="button" onClick={()=>change(1,index%d.count+1)}>Next case</button>
        </>}
      <button type="button" disabled={step===lo} onClick={()=>neighbour(-1)}>One step left</button>
      <button type="button" disabled={step===d.high} onClick={()=>neighbour(1)}>One step right</button>
    </div>
    <Modes view={view} choose={v=>change(values.length-1,v)}/>
    {view>0&&<p>{d.hint}</p>}
    {view===2&&<>
      {d.kind==="attempts"&&<table>
        <caption>Compare neighbouring counts</caption>
        <thead><tr><th scope="col">Trials</th><th scope="col">Chance</th><th scope="col">Meets goal?</th></tr></thead>
        <tbody>{[step-1,step].map(n=><tr key={n}><th scope="row">{n}</th>
          <td>{d.probabilities[n].toFixed(4)}</td><td>{d.probabilities[n]>=d.target?"Yes":"No"}</td></tr>)}</tbody>
      </table>}
      {d.kind==="threshold"&&<p>Standardised boundary ≈ {d.z.toFixed(3)}</p>}
      <p data-decision-report>{d.report}</p>
    </>}
  </div>;
}
