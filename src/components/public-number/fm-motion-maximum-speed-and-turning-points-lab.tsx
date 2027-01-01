import type {ActivityProps} from "@/lib/public-activities";
import {turnTrial,fmElasticTurnsLabs,type FMElasticTurnsModel} from "@/lib/public-fm-motion-maximum-speed-and-turning-points-tools";
import {FMStory} from "./fm-story";
import {motionValue as f} from "@/lib/public-m1-motion";
import {VectorMark} from "./fm-wheel";
import {ElasticLink} from "./fm-elastic-link";
import {jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function FMElasticTurnsLab({model,values,change}:ActivityProps<FMElasticTurnsModel>){
  const d=turnTrial(model,values);
  const start=Math.min(d.turn,d.x0),end=Math.max(d.turn,d.x0);
  const X=(x:number)=>191+190*(x-start)/(end-start),Y=(q:number)=>230-128*q/d.peak**2;
  const pts=Array.from({length:65},(_,i)=>{
    const x=start+(end-start)*i/64;
    return X(x)+","+Y(d.square(x));
  });
  const length=132/(2+end),x0=d.bench?14:68,y0=d.bench?155:83;
  return <FMStory key={model} title={d.title} notes={d} activity={fmElasticTurnsLabs[model]} values={values} change={change}
    label={n=>"Elapsed time = "+f(d.at(n).t)+" s"}
    steps={[["Start position",0],["Peak speed",8],["First turn",16]]}
    draw={n=>{
      const p=d.at(n),dx=length*(2+p.x)*d.cs,dy=length*(2+p.x)*d.sn;
      const scale=29*p.v/d.peak;
      return <>
        <text x="220" y="51">x = {f(p.x)} m</text>
        <ElasticLink x={x0} y={y0} dx={dx} dy={dy} spring={d.bench}/>
        <circle cx={x0} cy={y0} r="4" fill="currentColor"/>
        <VectorMark x={x0+dx} y={y0+dy} dx={scale*d.cs} dy={scale*d.sn} colour={copper}/>
        <circle cx={x0+dx} cy={y0+dy} r="6" fill={paper} stroke="currentColor" strokeWidth="3"/>
        <text x="288" y="83">v² (m²/s²)</text>
        <path className={s.axis} d="M191 102V230H394"/>
        <path className={s.guide} d={"M"+X(d.eq)+" 102V230 M191 "+Y(p.v*p.v)+"H"+X(p.x)+"V230"}/>
        <polyline points={pts.join(" ")} stroke={jade} strokeWidth="3" fill="none"/>
        <circle data-speed={f(Math.abs(p.v))} cx={X(p.x)} cy={Y(p.v*p.v)} fill={copper} r="6"/>
        <text x="191" y="256">{f(start)}</text>
        <text x="284" y="256">x (m)</text>
        <text x="382" y="256">{f(end)}</text>
        <text x="220" y="288">Velocity = {f(p.v)} m/s</text>
        <text x="220" y="316">Acceleration = {f(p.a)} m/s²</text>
      </>;
    }}/>;
}
