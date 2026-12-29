import {useEffect,useState} from "react";
import type {Activity,ActivityProps} from "@/lib/public-activities";
import {impactFrame,type ImpactState} from "@/lib/public-m1-impact";
import {motionValue as f} from "@/lib/public-m1-motion";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export function ImpactCart({x,name,colour}:{x:number;name:string;colour:string}){
  return <g transform={"translate("+x+" 0)"} data-cart={name}>
    <rect x="-22" y="81" width="44" height="34" rx="5" fill={paper} stroke={colour} strokeWidth="3"/>
    <text x="0" y="104">{name}</text>
    {[-12,12].map(n=><circle key={n} cx={n} cy="121" r="6" fill={colour}/>)}
  </g>;
}

export function ImpactTrack({trial:d,activity,values,change}:{
  trial:ImpactState;activity:Activity;values:number[];change:ActivityProps["change"];
}){
  const [clock,setClock]=useState<number|null>(null),[frame,setFrame]=useState(0);
  useEffect(()=>{
    if(clock===null)return;
    let id=0;
    const step=(now:number)=>{
      const tick=Math.max(0,(now-clock)/200);
      if(tick>=16){setClock(null);change(0,16);return}
      setFrame(tick);
      id=requestAnimationFrame(step);
    };
    id=requestAnimationFrame(step);
    return ()=>cancelAnimationFrame(id);
  },[clock,change]);
  const move=(n:number)=>{setClock(null);change(0,n)};
  function run(){
    if(clock!==null){move(Math.round(frame));return}
    const initial=d.probe>=16?0:d.probe;
    setFrame(initial);setClock(performance.now()-200*initial);
  }
  const n=clock===null?d.probe:frame;
  const state=clock===null?d.frame:impactFrame(d,n);
  const caption=clock===null?d.caption:Math.abs(state.t).toFixed(2)+" s "+(state.after?"after":"before")+" impact";
  const rows=[["Mass (kg)",d.m,d.M],["Velocity (m/s)",state.A,state.B],["p (kg m/s)",state.pA,state.pB]] as const;
  return <div className={s.lab}>
    <p><LessonFormula tex={d.formula}/></p>
    <RailPlot title={d.title} desc={caption+". "+d.report} caption={caption} lo={0} hi={16} probe={n}
      formatTick={v=>v===0?"−1 s":"+1 s"} move={move}>
      <text x="220" y="55">{state.after?"After impact":"Before impact"}</text>
      <path d="M26 128H414" className={s.axis}/>
      <path d="M220 68V140" className={s.guide}/>
      <ImpactCart x={state.xA} name="A" colour={jade}/>
      <ImpactCart x={state.xB} name="B" colour={copper}/>
      <text x="244" y="162">A</text><text x="356" y="162">B</text>
      {rows.map(([label,a,b],i)=><g key={label} transform={"translate(0 "+(192+34*i)+")"}>
        <path d="M34 -20H406" className={s.grid}/>
        <text x="38" y="3" textAnchor="start">{label}</text>
        <text x="244" y="3">{f(a)}</text><text x="356" y="3">{f(b)}</text>
      </g>)}
      <path d="M34 279H406" className={s.axis}/>
      <text data-total={f(state.total)} x="220" y="308">Total momentum = {f(state.total)} kg m/s</text>
    </RailPlot>
    <p>{d.guide} Values use up to three decimal places.</p>
    <div>
      <button type="button" onClick={run}>{clock===null?"Run impact":"Pause"}</button>
      <button type="button" onClick={()=>move(7)}>Before</button>
      <button type="button" onClick={()=>move(8)}>Contact</button>
      <button type="button" onClick={()=>move(16)}>After</button>
    </div>
    <div>{[1,2].map(k=><button key={k} type="button" aria-pressed={!!values[k]}
      onClick={()=>{setClock(null);change(k,1-values[k])}}>{activity.fields[k][0]}</button>)}</div>
    <Modes view={d.view} choose={v=>change(3,v)}/>
    {d.view>0&&<p>{d.hint}</p>}
    {d.view===2&&<p data-impact-report>{d.report}</p>}
  </div>;
}
