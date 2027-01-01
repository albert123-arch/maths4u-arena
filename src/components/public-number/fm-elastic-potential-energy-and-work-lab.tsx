import type {ActivityProps} from "@/lib/public-activities";
import {workTrial,fmElasticWorkLabs,type FMElasticWorkModel} from "@/lib/public-fm-elastic-potential-energy-and-work-tools";
import {Investigation} from "./fm-investigation";
import {useState} from "react";
import {motionValue as f} from "@/lib/public-m1-motion";
import {jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function FMElasticWorkLab({model,values,change}:ActivityProps<FMElasticWorkModel>){
  const d=workTrial(model,values),[potential,setPotential]=useState(false);
  const points=Array.from({length:81},(_,n)=>d.read(n/5));
  const measure=(p:typeof d.current)=>potential?p.V:p.F;
  const hi=Math.ceil(Math.max(1,...points.map(measure))),lo=Math.floor(Math.min(0,...points.map(measure)));
  const X=(n:number)=>80+19*n,Y=(z:number)=>239-156*(z-lo)/(hi-lo);
  const mark=(p:typeof d.current)=>X(p.step)+","+Y(measure(p));
  const a=d.initial,b=d.current,low=Math.min(a.step,b.step),high=Math.max(a.step,b.step);
  const shape=points.slice(5*low,5*high+1).map(mark).join(" ");
  return <Investigation title={d.title} label={"x = "+f(b.x)+" m"} notes={d} activity={fmElasticWorkLabs[model]} values={values} change={change}
    ticks={n=>f(d.read(n).x)+" m"}
    extra={<button type="button" aria-pressed={potential} onClick={()=>setPotential(!potential)}>{potential?"Show force":"Show potential"}</button>}>
    <text x="220" y="51">{potential?"Total potential (J)":"Applied force (N)"}</text>
    <g data-chart={potential?"potential":"force"}>
      <path className={s.axis} d={"M"+X(d.zero)+" 74V245M72 "+Y(0)+"H395"}/>
      {[hi,lo].map(h=><g key={h}><path className={s.guide} d={"M66 "+Y(h)+"H390"}/>
        <text x="39" y={Y(h)+5}>{f(h)}</text></g>)}
      {!potential&&<polygon points={X(low)+","+Y(0)+" "+shape+" "+X(high)+","+Y(0)} fill={d.work<0?copper:jade} opacity=".27"/>}
      <polyline points={points.map(mark).join(" ")} fill="none" stroke={jade} strokeWidth="3"/>
      {[a,b].map((p,o)=><g key={o}>
        <path d={"M"+X(p.step)+" "+Y(measure(p))+"V"+Y(0)} stroke={copper} strokeDasharray="4 3" strokeWidth="2"/>
        <circle cx={X(p.step)} cy={Y(measure(p))} r={o?5:9} fill={o?copper:paper} stroke={copper} strokeWidth="2"/>
      </g>)}
    </g>
    {[0,8,16].map(n=><text key={n} x={X(n)} y="269">{f(d.read(n).x)}</text>)}
    <text x="220" y="295">x (m) · {potential?"V = "+f(b.V)+" J":"F = "+f(b.F)+" N"}</text>
    <text x="220" y="321">Agent work = {f(d.work)} J</text>
  </Investigation>;
}
