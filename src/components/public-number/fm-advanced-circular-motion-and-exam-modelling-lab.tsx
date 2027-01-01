import type {ActivityProps} from "@/lib/public-activities";
import {reviewTrial,fmOrbitReviewLabs,type FMOrbitReviewModel} from "@/lib/public-fm-advanced-circular-motion-and-exam-modelling-tools";
import {FMStory} from "./fm-story";
import {useState} from "react";
import {motionValue as f} from "@/lib/public-m1-motion";
import {VerticalTrack} from "./fm-vertical-track";
import {jade,copper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function FMOrbitReviewLab({model,values,change}:ActivityProps<FMOrbitReviewModel>){
  const d=reviewTrial(model,values),[plot,setPlot]=useState(false);
  const title={rotor:"Check a horizontal orbit",peg:"New centre at the peg",sensors:"Reconstruct the swing",strike:"After the direct hit",limit:"Will the bob loop?"}[d.kind];
  const x=(t:number)=>94+291*t/16,y=(t:number)=>234-142*d.at(t).Q/d.bottom;
  return <FMStory key={model} title={title} notes={d} activity={fmOrbitReviewLabs[model]} values={values} change={change}
    label={n=>"Elapsed time = "+f(d.at(n).time)+" s"}
    steps={[["Bottom or start",0],["Half time",8],["Last reading",16]]}
    extra={<button type="button" aria-pressed={plot} onClick={()=>setPlot(!plot)}>{plot?"Show path":"Plot tension"}</button>}
    draw={frame=>{
      const p=d.at(frame);
      return <>
        <text x="220" y="49">{plot?"Tension in N against time in s":d.flat?"Top view · level table":frame<16?"Rising on the right":d.slack?"String goes slack":"Top reached"}</text>
        {plot?<g data-plot="tension">
          <path className={s.axis} d="M94 74V234H390"/>
          <text x="48" y="97">{f(d.bottom)}</text>
          <text x="74" y="239">0</text>
          <text x="375" y="257">{f(d.at(16).time)}</text>
          <polyline points={Array.from({length:65},(_,i)=>x(i/4)+","+y(i/4)).join(" ")} fill="none" stroke={jade} strokeWidth="3"/>
          <path d={"M"+x(frame)+" 234V"+y(frame)} className={s.guide}/>
          <circle cx={x(frame)} cy={y(frame)} r="6" fill={copper}/>
        </g>:<VerticalTrack p={p} from={0} showLine/>}
        <text x="220" y="285">Speed = {f(p.v)} m/s</text>
        <text x="220" y="314">Tension = {f(p.Q)} N</text>
      </>;
    }}/>;
}
