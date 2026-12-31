import type {ActivityProps} from "@/lib/public-activities";
import {reboundTrial,fmReboundsLabs,type FMReboundsModel} from "@/lib/public-fm-multiple-surfaces-and-rebounds-tools";
import {FMStory} from "./fm-story";
import {motionValue as f} from "@/lib/public-m1-motion";
import {jade,copper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function FMReboundsLab({model,values,change}:ActivityProps<FMReboundsModel>){
  const d=reboundTrial(model,values);
  const label=(frame:number)=>"Time = "+f(d.at(frame).t)+" s";
  return <FMStory key={model} title={d.kind==="walls"?"Plan · x right, y up":"Height ↑   ·   Time →"} activity={fmReboundsLabs[model]}
    notes={d} values={values} change={change} label={label}
    steps={d.kind==="walls"?[["Start",0],["Wall 1",4],["Wall 2",12],["End",16]]:[["Release",0],["Impact 1",4],["Peak 1",6],["Peak 2",10],["Peak 3",14]]}
    draw={frame=>{
      if(d.kind==="vertical"){
        const p=d.at(frame),x=d.X(p.t),y=d.Y(p.y);
        return <>
          <text x="220" y="49">Ball at left · height graph at right</text>
          <path d="M27 252H410M109 252V64" className={s.axis}/>
          <path d="M60 68V252" className={s.guide} opacity=".55"/>
          <polyline className={s.line} points={d.trace}/>
          <path className={s.guide} d={"M60 "+y+"H"+x+"V252"} opacity=".45"/>
          <circle className={s.point} cx="60" cy={y} r="11"/>
          <circle className={s.partner} cx={x} cy={y} r="7"/>
          <text x="220" y="291">Height = {f(p.y)} m · v = {f(p.v)} m/s</text>
          <text x="220" y="316">Mechanical energy = {f(p.energy)} J</text>
        </>;
      }
      const {map}=d,p=d.at(frame),[x,y]=map(p.pos);
      const walls=d.boundary.map(map);
      return <>
        <text x="220" y="49">Solid in · dashed out after wall 2</text>
        {[0,2].map(i=><path key={i} d={"M"+walls[i]+"L"+walls[i+1]} stroke="currentColor" strokeWidth="5"/>)}
        {[d.n,d.N].map(([nx,ny],i)=>{
          const origin=map(i?d.c:d.b);
          return <path key={i} className={s.guide} d={"M"+origin+"l"+nx*36+" "+(-ny*36)}/>;
        })}
        <polyline className={s.line} points={[d.a,d.b,d.c].map(map).join(" ")}/>
        <path className={s.other} d={"M"+map(d.c)+"L"+map(d.end)}/>
        <circle cx={map(d.a)[0]} cy={map(d.a)[1]} r={4} fill={jade}/>
        <circle cx={x} cy={y} r={8} fill={copper} stroke="var(--page)" strokeWidth="2"/>
        <text x="220" y="291">Position ({f(p.pos[0])}, {f(p.pos[1])}) m</text>
        <text x="220" y="316">Velocity ({f(p.vel[0])}, {f(p.vel[1])}) m/s</text>
      </>;
    }}/>;
}
