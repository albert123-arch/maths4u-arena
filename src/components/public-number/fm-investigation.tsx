import type {ReactNode} from "react";
import type {Activity,ActivityProps} from "@/lib/public-activities";
import type {TrialNotes} from "@/lib/public-fm-story";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Props={
  notes:TrialNotes;activity:Activity;values:number[];change:ActivityProps["change"];
  title:string;label:string;children:ReactNode;extra?:ReactNode;
  ticks?:(n:number)=>string;
};
export function Investigation({notes,activity,values,change,title,label,children,extra,ticks}:Props){
  const [position,,,view]=values;
  const move=(value:number)=>change(0,value);
  return <div className={s.lab}>
    <p><LessonFormula tex={notes.formula}/></p>
    <RailPlot title={title} desc={label+". "+notes.guide+(view===2?" "+notes.report:"")} lo={0} hi={16}
      probe={position} move={move} caption={label} formatTick={ticks??(n=>n?"Max":"Min")}>
      {children}
    </RailPlot>
    <p>{notes.guide}</p>
    <div>
      <button type="button" disabled={position===0} onClick={()=>move(position-1)}>−1 step</button>
      <button type="button" onClick={()=>move(8)}>Middle</button>
      <button type="button" disabled={position===16} onClick={()=>move(position+1)}>+1 step</button>
      {extra}
    </div>
    <div>{[1,2].map(i=><button type="button" key={i} aria-pressed={!!values[i]}
      onClick={()=>change(i,1-values[i])}>{activity.fields[i][0]}</button>)}</div>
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
