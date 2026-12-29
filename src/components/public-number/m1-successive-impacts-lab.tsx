import {useEffect,useState} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {chainTrial,m1SuccessiveImpactsLabs,type M1SuccessiveImpactsModel} from "@/lib/public-m1-successive-impacts-tools";
import {motionValue as f} from "@/lib/public-m1-motion";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import {ImpactCart} from "./m1-impact-track";
import s from "./curve-plane.module.css";

export default function M1SuccessiveImpactsLab({model,values,change}:ActivityProps<M1SuccessiveImpactsModel>){
  const [start,setStart]=useState<number|null>(null),[time,setTime]=useState(-1);
  const base=chainTrial(model,values),end=base.end;
  const d=start===null?base:chainTrial(model,[base.frameAt(Math.min(end,time)),...values.slice(1)]);
  useEffect(()=>{
    if(start===null)return;
    let id=0;
    const step=(now:number)=>{
      const t=(now-start)/700-1;
      if(t>=end){setStart(null);change(0,16);return}
      setTime(Math.max(-1,t));
      id=requestAnimationFrame(step);
    };
    id=requestAnimationFrame(step);
    return ()=>cancelAnimationFrame(id);
  },[start,end,change]);
  const move=(n:number)=>{setStart(null);change(0,n)};
  function run(event:{timeStamp:number}){
    if(start!==null){move(Math.round(d.probe));return}
    const initial=d.probe===16?-1:d.t;
    setTime(initial);setStart(event.timeStamp-700*(1+initial));
  }
  const fields=m1SuccessiveImpactsLabs[model].fields;
  return <div className={s.lab}>
    <RailPlot title={d.title} desc={d.title+". "+d.caption+". "+d.report} caption={d.caption} lo={0} hi={16} probe={d.probe}
      formatTick={n=>f(d.timeAt(n))+" s"} move={move}>
      <path d="M16 128H424" className={s.axis}/>
      <text x="220" y="57">First impact at t = 0 s</text>
      {["A","B","C"].map((name,k)=><g key={name}>
        <ImpactCart name={name} x={d.centres[k]} colour={[jade,copper,"currentColor"][k]}/>
        <text x={194+92*k} y="161">{name}</text>
      </g>)}
      {["Mass (kg)","v (m/s)","p (kg m/s)"].map((label,k)=><g key={label} transform={"translate(0 "+(197+36*k)+")"}>
        <path d="M24 -21H416" className={s.grid}/>
        <text x="30" y="1" textAnchor="start">{label}</text>
        {[d.mass,d.speed,d.momentum][k].map((value,i)=><text key={i} x={194+92*i} y="1">{f(value)}</text>)}
      </g>)}
      <text x="220" y="307">A–B: {f(d.B-d.A)} m · B–C: {f(d.C-d.B)} m</text>
    </RailPlot>
    <p>{d.guide}</p>
    <div>
      <button type="button" onClick={run}>{start===null?"Run sequence":"Pause"}</button>
      <button type="button" onClick={()=>move(4)}>First impact</button>
      <button type="button" onClick={()=>move(10)}>Second impact</button>
      <button type="button" onClick={()=>move(16)}>End</button>
    </div>
    <div>{[1,2].map(k=><button key={k} type="button" aria-pressed={!!values[k]}
      onClick={()=>{setStart(null);change(k,1-values[k])}}>{fields[k][0]}</button>)}</div>
    <Modes view={d.view} choose={v=>change(3,v)}/>
    {d.view>0&&<p>{d.hint}</p>}
    {d.view===2&&<p data-chain-report>{d.report}</p>}
  </div>;
}
