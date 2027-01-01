import type {ActivityProps} from "@/lib/public-activities";
import {eventTimeTrial,fmFlightEventsLabs,type FMFlightEventsModel} from "@/lib/public-fm-time-of-flight-range-and-maximum-height-tools";
import {FMStory} from "./fm-story";
import {useState} from "react";
import {motionValue as f} from "@/lib/public-m1-motion";
import {flightScale} from "@/lib/public-fm-projectile";
import {FlightDiagram} from "./fm-flight-diagram";
import {jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function FMFlightEventsLab({model,values,change}:ActivityProps<FMFlightEventsModel>){
  const d=eventTimeTrial(model,values),[lines,setLines]=useState(true);
  const {X,Y}=flightScale(d),cx=X(d.peak.x),cy=Y(d.high);
  return <FMStory key={model} title={d.title} notes={d} activity={fmFlightEventsLabs[model]} values={values} change={change}
    label={n=>"Time = "+f(d.at(n).t)+" s"}
    steps={[["Release",0],["Half time",8],["Landing",16]]}
    extra={<button type="button" aria-pressed={lines} onClick={()=>setLines(!lines)}>{lines?"Hide guides":"Show guides"}</button>}
    draw={n=>{
      const p=d.at(n);
      return <>
        <text x="220" y="49">{Math.abs(p.vy)<1e-8?"At the apex":n===16?"Ground reached":p.vy>0?"Ascending":"Descending"}</text>
        <FlightDiagram d={d} frame={n} arrows={false}>
          {lines&&<g data-guides={d.hits.length}>
            <path className={s.guide} d={"M"+X(0)+" "+cy+"H"+cx+"V216M"+X(0)+" "+Y(d.height)+"H"+X(d.end.x)}/>
            {d.kind==="gate"&&<>
              <path d={"M30 "+Y(d.target)+"H411"} stroke={jade} strokeWidth="2" strokeDasharray="5 4"/>
              {d.hits.map(t=><circle key={t} cx={X(d.ux*t)} cy={Y(d.target)} r="10" fill="none" stroke={copper} strokeWidth="2.5"/>)}
            </>}
          </g>}
          <path d={"M"+cx+" "+(cy-8)+"l8 8 -8 8 -8 -8Z"} fill={paper} stroke={copper} strokeWidth="3"/>
        </FlightDiagram>
        <text x="220" y="260">x = {f(p.x)} m · y = {f(p.y)} m</text>
        <text x="220" y="290">Vertical velocity</text>
        <text x="220" y="316">{f(p.vy)} m/s</text>
      </>;
    }}/>;
}
