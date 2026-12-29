import type {ActivityProps} from "@/lib/public-activities";
import {liftTrial,m1VerticalLiftLabs,type M1VerticalLiftModel} from "@/lib/public-m1-vertical-lift-forces-tools";
import {Force,ForcePlane} from "./m1-force-plane";
import {jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function M1VerticalLiftLab({model,values,change}:ActivityProps<M1VerticalLiftModel>){
  const d=liftTrial(model,values);
  const tick=(n:number)=>d.stages?n+" s":d.read?n*(d.j?100:50)+" N":
    (d.floor?n:d.signs?(n-6)/2:n-6)+" m/s²";
  const y=d.floor?251:265-155*d.level,k=96/Math.max(d.weight,d.R);
  const base=y-76*d.gap;
  return <ForcePlane activity={m1VerticalLiftLabs[model]} trial={d} values={values} change={change} tick={tick} guide={d.guide}>
    <path className={s.grid} d="M44 43V280M180 43V280"/>
    <path className={s.axis} d={"M53 "+(y-67)+"v67h118v-67"}/>
    <g data-gap={d.gap} transform={"translate(112 "+base+")"}>
      <rect x="-43" y="-42" width="86" height="42" rx="5" stroke={jade} strokeWidth="3" fill={paper}/>
      <text y="-15">{d.m} kg</text>
    </g>
    {d.gap>0&&<path d={"M112 "+(base+3)+"V"+(y-3)} className={s.guide}/>}
    <text x="308" y="54">R = {d.R} N</text>
    <Force x={308} y={166} angle={90} length={d.R*k} label=""/>
    <Force x={308} y={166} angle={-90} length={d.weight*k} label="" colour={copper}/>
    <circle cx="308" cy="166" r="5" className={s.dot}/>
    <text x="308" y="286">W = {d.weight} N</text>
    <text x="220" y="315" data-stage={d.stage}>{d.stage}</text>
  </ForcePlane>;
}
