import type {ActivityProps} from "@/lib/public-activities";
import {radialTrial,fmVerticalLabs,type FMVerticalModel} from "@/lib/public-fm-vertical-circles-energy-and-signed-radial-forces-tools";
import {FMStory} from "./fm-story";
import {useState} from "react";
import {motionValue as f} from "@/lib/public-m1-motion";
import {degree} from "@/lib/public-fm-vertical-arc";
import {VerticalTrack} from "./fm-vertical-track";

export default function FMVerticalLab({model,values,change}:ActivityProps<FMVerticalModel>){
  const d=radialTrial(model,values),[weight,setWeight]=useState(false);
  const title={energy:"Energy on a vertical arc",string:"Tension in a string",rod:"Signed rod force",wire:"Threaded bead",start:"An elevated start",gauge:"Read the top force"}[d.kind];
  return <FMStory key={model} title={title} activity={fmVerticalLabs[model]}
    notes={d} values={values} change={change} label={frame=>"Time = "+f(d.at(frame).time)+" s"}
    steps={[["Start",0],["Half time",8],["Top",16]]}
    extra={<button type="button" aria-pressed={weight} onClick={()=>setWeight(!weight)}>{weight?"Show constraint":"Show weight"}</button>}
    draw={frame=>{
      const p=d.at(frame);
      return <>
        <text x="220" y="47">{weight?"Weight down":Math.abs(p.Q)<1e-7?"Q is zero":p.Q<0?"Outward constraint":"Inward constraint"} · {f(degree(p.angle))}°</text>
        <VerticalTrack p={p} from={d.from} weight={weight} showLine={d.kind==="string"||d.kind==="rod"||d.kind==="gauge"}/>
        <text x="220" y="286">Height = {f(p.h)} m · v² = {f(p.v2)} m²/s²</text>
        <text x="220" y="314">{weight?"Weight inward = "+f(-10*d.m*p.co)+" N":"Signed Q = "+f(p.Q)+" N"}</text>
      </>;
    }}/>;
}
