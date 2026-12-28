import type {ReactNode} from "react";
import type {Activity,ActivityProps} from "@/lib/public-activities";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

// Angles are measured anticlockwise from the right, with the SVG y-axis inverted.
export function Force({angle,length,label,x=220,y=180,colour=jade,offset=18}:{
  angle:number;length:number;label:string;x?:number;y?:number;colour?:string;offset?:number;
}){
  if(length<1e-7)return null;
  const a=angle*Math.PI/180,h=Math.min(length*.55,13);
  return <g data-force={label}>
    <g transform={"translate("+x+" "+y+") rotate("+(-angle)+")"} fill={colour}>
      <path d={"M0 0H"+(length-h/2)} stroke={colour} strokeWidth="3.5"/>
      <path d={"M"+length+" 0l-"+h+" "+h*.52+"v-"+h*1.04+"Z"}/>
    </g>
    {label&&<text x={x+(length+offset)*Math.cos(a)} y={y+6-(length+offset)*Math.sin(a)}
      stroke="var(--page)" strokeWidth="4" paintOrder="stroke">{label}</text>}
  </g>;
}

type Diagram={probe:number;view:number;title:string;formula:string;hint:string;caption:string;report:string};
export function ForcePlane({activity,trial:t,values,change,children,guide,tick}:{
  activity:Activity;trial:Diagram;values:number[];change:ActivityProps["change"];
  children:ReactNode;guide:string;tick:(n:number)=>number|string;
}){
  const fields=activity.fields;
  return <div className={s.lab}>
    <p><LessonFormula tex={t.formula}/></p>
    <RailPlot title={t.title} desc={t.report} caption={t.caption} lo={fields[0][1]} hi={fields[0][2]}
      probe={t.probe} move={p=>change(0,p)} formatTick={tick}>{children}</RailPlot>
    <p>{guide}</p>
    <div>{[1,2].map(n=><button key={n} type="button" aria-pressed={!!values[n]}
      onClick={()=>change(n,1-values[n])}>{fields[n][0]}</button>)}</div>
    <Modes view={t.view} choose={v=>change(3,v)}/>
    {t.view>0&&<p>{t.hint}</p>}
    {t.view===2&&<p data-force-report>{t.report}</p>}
  </div>;
}
