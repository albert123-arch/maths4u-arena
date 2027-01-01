import type {ActivityProps} from "@/lib/public-activities";
import {angularTrial,fmAngularLabs,type FMAngularModel} from "@/lib/public-fm-angular-speed-and-radial-acceleration-tools";
import {FMStory} from "./fm-story";
import {motionValue as f} from "@/lib/public-m1-motion";
import {VectorMark,Wheel} from "./fm-wheel";
import {jade,copper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function FMAngularLab({model,values,change}:ActivityProps<FMAngularModel>){
  const d=angularTrial(model,values),k=d.kind;
  const title={arc:"Travel along a circle",clock:"Two seconds on a rotor",pair:"Two marks on a wheel",vector:"Velocity and acceleration",force:"Inward resultant"}[k];
  const radius=k==="vector"?72:44+9*d.r;
  const tangent=k==="arc"?0:k==="pair"?20+d.v*1.3:k==="vector"?d.v*4*Math.sign(d.omega):36;
  const radial=k==="vector"?d.a*1.2:k==="force"?d.force*.8:0;
  return <FMStory key={model} title={title} notes={d} values={values} change={change} activity={fmAngularLabs[model]}
    label={frame=>"Time = "+f(d.at(frame).time)+" s"} steps={[["Start",0],["Quarter time",4],["Halfway",8],["End",16]]}
    draw={frame=>{
      const p=d.at(frame),arc=Array.from({length:49},(_,i)=>{
        const a=p.angle*i/48;
        return [220+radius*Math.cos(a),166-radius*Math.sin(a)].join(",");
      });
      const first={arc:"Travel = "+f(p.distance)+" m",clock:"Turns = "+f(p.turns),
        pair:"Inner speed = "+f(d.v/2)+" m/s",vector:"v = ("+f(p.vx)+", "+f(p.vy)+") m/s",force:"Speed = "+f(d.v)+" m/s"}[k];
      const second={arc:"Chord = "+f(p.chord)+" m",clock:"Angle = "+f(p.angle)+" rad",
        pair:"Outer speed = "+f(d.v)+" m/s",vector:"a = ("+f(p.ax)+", "+f(p.ay)+") m/s²",force:"Inward force = "+f(d.force)+" N"}[k];
      return <>
        <text x="220" y="48">{k==="arc"?"Angle swept = "+f(Math.abs(p.angle))+" rad":k==="clock"?"First point marked":k==="pair"?"Equal angular speeds":k==="vector"?"Velocity tangent · a inward":"Velocity tangent · force inward"}</text>
        {k==="arc"&&<>
          <polyline points={arc.join(" ")} stroke={copper} strokeWidth="7" fill="none"/>
          <path d={"M"+(220+radius)+" 166L"+arc[48]} className={s.guide}/>
        </>}
        {k==="clock"&&<path d={"M"+(220+radius-11)+" 166h22"} stroke={copper} strokeWidth="4"/>}
        <Wheel angle={p.angle} radius={radius} tangent={tangent} inward={radial}>
          {k==="pair"&&<>
            <circle r={radius/2} className={s.guide}/>
            <VectorMark x={radius/2} dx={0} dy={-tangent/2}/>
            <circle cx={radius/2} r="5" fill={jade}/>
          </>}
        </Wheel>
        <text x="220" y="285">{first}</text>
        <text x="220" y="314">{second}</text>
      </>;
    }}/>;
}
