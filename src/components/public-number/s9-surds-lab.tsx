import type {ActivityProps} from "@/lib/public-activities";
import {rootBands9,type Estimate9Model} from "@/lib/public-s9-surds-tools";
import {boxMesh} from "@/lib/public-solid-view";
import {SolidTurn} from "./solid-turn";
import s from "./curve-plane.module.css";

export default function Estimate9Lab({model,values:v,change}:ActivityProps<Estimate9Model>){
  const cube=model==="s9RootCube",p=cube?3:v[1];
  const {x,low,high,perfect,mid,power,report}=rootBands9(cube?[v[0],3,v[1]]:v);
  const check=<button type="button" aria-pressed={!!v[4]} onClick={()=>change(4,1-v[4])}>Check interval</button>;
  const area=(a:number)=>Number((6*a*a).toFixed(4));
  if(cube)return <div className={s.lab}>
    <SolidTurn mesh={boxMesh(x,x,x)} label={"Cube with volume "+v[0]+" cm³"} turn={v[2]} tilt={v[3]} rotate={k=>change(2,k)}/>
    <p>Volume {v[0]} cm³ · six equal square faces</p>
    <button type="button" aria-pressed={!!v[1]} onClick={()=>change(1,1-v[1])}>Use tenths</button>
    {check}{!!v[4]&&<><p>Edge in cm · {report}</p><p>{perfect?"Area "+area(low):area(low)+" < area < "+area(high)} cm²</p></>}
  </div>;
  const up=p===2?"²":"³";
  return <div className={s.lab}>
    <svg viewBox="0 0 360 164" role="img" aria-label={"Root interval from "+low+" to "+high+" for "+(p===2?"square":"cube")+" root of "+v[0]}>
      <text x="180" y="25" textAnchor="middle">{p===2?"√":"∛"}{v[0]}</text>
      <path d="M32 78H328" className={s.axis}/>
      {Array.from({length:11},(_,i)=><path key={i} d={"M"+(32+29.6*i)+" 72v12"} className={s.axis}/>)}
      <text x="32" y="109" textAnchor="middle">{low}</text><text x="328" y="109" textAnchor="middle">{high}</text>
      {!!v[3]&&<><path d="M180 51V114" className={s.other}/><text x="180" y="138" textAnchor="middle">{mid}</text></>}
      {!!v[4]&&<circle cx={32+296*(x-low)/(high-low)} cy="78" r="7" className={s.partner}/>}
    </svg>
    <p>{low}{up} = {power(low)} · {high}{up} = {power(high)}</p>
    <button type="button" aria-pressed={!!v[3]} onClick={()=>change(3,1-v[3])}>Test halfway</button>
    {check}{!!v[3]&&<p>{mid}{up} = {power(mid)}</p>}{!!v[4]&&<p>{report}</p>}
  </div>;
}
