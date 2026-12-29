import type {ActivityProps} from "@/lib/public-activities";
import {resultantTrial,m1ResultantAccelerationLabs,type M1ResultantAccelerationModel} from "@/lib/public-m1-resultant-acceleration-tools";
import {motionValue as f} from "@/lib/public-m1-motion";
import {Force,ForcePlane} from "./m1-force-plane";
import {MotionPlot} from "./m1-motion-plot";
import {copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function M1ResultantAccelerationLab({model,values,change}:ActivityProps<M1ResultantAccelerationModel>){
  const d=resultantTrial(model,values),activity=m1ResultantAccelerationLabs[model];
  if(d.clock)return <MotionPlot activity={activity} trial={d} values={values} change={change}/>;
  const tick=(n:number)=>d.load?n+1+2*d.i+" kg":d.drag?(n-6)/2+" m/s²":2*n+" N";
  const k=d.load?9:4;
  return <ForcePlane activity={activity} trial={d} values={values} change={change} tick={tick} guide={d.guide}>
    <text x="220" y="55">Horizontal forces</text>
    <rect x="180" y="91" width="80" height="54" rx="6" fill={paper} className={s.axis}/>
    <text x="220" y="124">{d.m} kg</text>
    <path className={s.axis} d="M45 146H395"/>
    <Force x={260} y={118} angle={0} length={d.P*k} label=""/>
    {d.possible&&<Force x={180} y={118} angle={180} length={d.R*k} colour={copper} label=""/>}
    <text x="329" y="91">P = {d.P} N</text>
    {!d.load&&<text x="111" y="91">{d.possible?"R = "+d.R+" N":"R below zero"}</text>}
    <text x="220" y="190">{d.possible?"Resultant = "+d.net+" N":"No passive solution"}</text>
    {d.possible?<>
      <path className={s.grid} d="M64 222H376"/>
      <Force y={222} angle={d.net*d.sign<0?180:0} length={Math.abs(d.net)*k} label=""/>
      <circle cx="220" cy="222" r="4" className={s.dot}/>
      <text data-acceleration={f(d.a)} x="220" y="265">a = {f(d.a)} m/s²</text>
      <text x="220" y="304">{d.cruise?"Speed after 1 s: "+d.v+" m/s":d.load?"Vertical support = "+10*d.m+" N":
        d.a===0?"Constant velocity":d.a*d.sign>0?"Speed increasing":"Speed decreasing"}</text>
    </>:<>
      <text x="220" y="239">Extra forward force needed: {-d.R} N</text>
      <text x="220" y="291">Maximum a = {f(d.P/d.m)} m/s²</text>
    </>}
  </ForcePlane>;
}
