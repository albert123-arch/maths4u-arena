import {useEffect,useState,type ReactNode} from "react";
import type {Activity,ActivityProps} from "@/lib/public-activities";
import type {TrialNotes} from "@/lib/public-fm-story";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Props={
  notes:TrialNotes;activity:Activity;values:number[];change:ActivityProps["change"];
  title:string;label:(frame:number)=>string;steps:readonly (readonly [string,number])[];
  draw:(frame:number)=>ReactNode;extra?:ReactNode;
};

export function FMStory({notes,activity,values,change,title,label,steps,draw,extra}:Props){
  const [start,setStart]=useState<number|null>(null);
  const [playhead,setPlayhead]=useState(0);
  const view=values[3],frame=start===null?values[0]:playhead;
  const move=(n:number)=>{setStart(null);change(0,n)};
  const run=()=>{
    if(start!==null){move(Math.round(frame));return}
    const n=frame===16?0:frame;
    setPlayhead(n);setStart(performance.now()-n*300);
  };
  useEffect(()=>{
    if(start===null)return;
    let animation=0;
    function tick(time:number){
      if(start===null)return;
      const n=Math.max(0,(time-start)/300);
      if(n>=16){setStart(null);change(0,16);return}
      setPlayhead(n);
      animation=requestAnimationFrame(tick);
    }
    animation=requestAnimationFrame(tick);
    return ()=>cancelAnimationFrame(animation);
  },[start,change]);
  const caption=label(frame);
  return <div className={s.lab}>
    <p><LessonFormula tex={notes.formula}/></p>
    <RailPlot title={title} desc={caption+". "+notes.guide+(view===2?" "+notes.report:"")} lo={0} hi={16} probe={frame}
      move={move} caption={caption} formatTick={n=>n?"End":"Start"}>
      {draw(frame)}
    </RailPlot>
    <p>{notes.guide}</p>
    <div>
      <button type="button" onClick={run}>{start===null?"Run model":"Pause"}</button>
      {steps.map(([name,n])=><button key={name} type="button" onClick={()=>move(n)}>{name}</button>)}
      {extra}
    </div>
    <div>{[1,2].map(i=><button type="button" key={i} aria-pressed={!!values[i]}
      onClick={()=>{setStart(null);change(i,1-values[i]);}}>{activity.fields[i][0]}</button>)}</div>
    <Modes view={view} choose={n=>change(3,n)}/>
    {view>0&&<p>{notes.tip}</p>}
    {view===2&&<>
      <p data-model-report="">{notes.report}</p>
      <table>
        <caption>{notes.caption}</caption>
        <thead><tr>{notes.columns.map(col=><th key={col} scope="col">{col}</th>)}</tr></thead>
        <tbody>{notes.rows.map(([name,...cells])=><tr key={name}><th scope="row">{name}</th>
          {cells.map((v,i)=><td key={notes.columns[i+1]}>{v}</td>)}</tr>)}</tbody>
      </table>
    </>}
  </div>;
}
