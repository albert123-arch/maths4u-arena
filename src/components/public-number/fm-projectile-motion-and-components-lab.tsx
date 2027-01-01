import type {ActivityProps} from "@/lib/public-activities";
import {launchTrial,fmLaunchDataLabs,type FMLaunchDataModel} from "@/lib/public-fm-projectile-motion-and-components-tools";
import {FMStory} from "./fm-story";
import {useState} from "react";
import {motionValue as f} from "@/lib/public-m1-motion";
import {FlightDiagram} from "./fm-flight-diagram";

export default function FMLaunchDataLab({model,values,change}:ActivityProps<FMLaunchDataModel>){
  const d=launchTrial(model,values),[parts,setParts]=useState(false);
  const title={level:"One clock for two axes",triangle:"Velocity triangle",balcony:"Two ways to measure height",down:"A downward launch",speed:"The magnitude of velocity"}[d.kind];
  return <FMStory key={model} title={title} notes={d} activity={fmLaunchDataLabs[model]} values={values} change={change}
    label={n=>"Time = "+f(d.at(n).t)+" s"}
    steps={[["Launch",0],["Midflight",8],["Impact",16]]}
    extra={<button type="button" aria-pressed={parts} onClick={()=>setParts(!parts)}>{parts?"Show velocity":"Resolve arrow"}</button>}
    draw={n=>{
      const p=d.at(n);
      return <>
        <text x="220" y="49">{parts?"Horizontal then vertical":"Right and up positive"}</text>
        <FlightDiagram d={d} frame={n} parts={parts}/>
        <text x="220" y="279">Position ({f(p.x)}, {f(p.y)}) m</text>
        <text x="220" y="307">{d.kind==="balcony"?"Vertical change = "+f(p.dy)+" m":d.kind==="speed"?"Speed = "+f(p.speed)+" m/s":"Velocity ("+f(p.vx)+", "+f(p.vy)+") m/s"}</text>
      </>;
    }}/>;
}
