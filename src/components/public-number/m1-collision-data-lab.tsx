import type {ActivityProps} from "@/lib/public-activities";
import {collisionTrial,m1CollisionDataLabs,type M1CollisionDataModel} from "@/lib/public-m1-collision-data-tools";
import {motionValue as f} from "@/lib/public-m1-motion";
import {Arrow,copper,jade} from "./am-vector-plane";
import {ForcePlane} from "./m1-force-plane";
import s from "./curve-plane.module.css";

export default function M1CollisionDataLab({model,values,change}:ActivityProps<M1CollisionDataModel>){
  const d=collisionTrial(model,values);
  const tick=(n:number)=>(d.given?n:n-6)+" m/s";
  const rows=[
    (d.closing?"Closing":"Opening")+" rate = "+f(d.rate)+" m/s",
    d.status,
    d.impact?"Momentum: "+d.P+" → "+f(d.after)+" kg m/s":d.closing?"Initial gap = "+d.initial+" m":"Positive rate needed for separation",
    d.impact?d.verdict:d.closing?d.time===null?"No future contact":"Contact in "+f(d.time)+" s":
      d.rate>0?"Gap grows":d.rate<0?"Reported exits conflict":"Same velocity"
  ];
  return <ForcePlane activity={m1CollisionDataLabs[model]} trial={d} values={values} change={change} tick={tick} guide={d.guide}>
    {([d.A,d.B]).map((v,i)=>{
      const y=83+61*i,h=(178-y)/24;
      return <g key={i}>
        <text x="220" y={y-22}>{i?"B":"A"} = {f(v)} m/s</text>
        <path className={s.grid} d={"M64 "+y+"H376"}/>
        <path className={s.axis} d={"M220 "+(y-9)+"v18"}/>
        <Arrow start={[0,h]} end={[v*.57,h]} colour={i?copper:jade}/>
      </g>;
    })}
    <rect x="28" y="170" width="384" height="152" rx="7" fill={d.valid?jade:copper} opacity=".08"/>
    {rows.map((line,i)=><text key={i} x="220" y={200+35*i} data-result-row={i}>{line}</text>)}
  </ForcePlane>;
}
