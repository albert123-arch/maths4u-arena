import type {ActivityProps} from "@/lib/public-activities";
import {hangTrial,fmSuspensionLabs,type FMSuspensionModel} from "@/lib/public-fm-suspension-of-rigid-bodies-tools";
import {Investigation} from "./fm-investigation";
import {useState} from "react";
import {jade,copper,paper} from "./am-vector-plane";
import {motionValue as f} from "@/lib/public-m1-motion";
import s from "./curve-plane.module.css";

const line=(points:readonly (readonly number[])[])=>points.map(p=>p.join(",")).join(" ");
export default function FMSuspensionLab({model,values,change}:ActivityProps<FMSuspensionModel>){
  const [original,setOriginal]=useState(false),[yaw,setYaw]=useState(30);
  const d=hangTrial(model,values),spatial=model==="fmSuspensionCylinder",swings=model==="fmSuspensionTurn";
  const {P,C,shape,solid,axis}=d.view(original,spatial?yaw:0);
  const options=<>
    <button type="button" aria-pressed={original} onClick={()=>setOriginal(!original)}>
      {original?(swings?"Trial position":"Hanging position"):"Original position"}
    </button>
    {spatial&&<>
      <button type="button" onClick={()=>setYaw(0)}>Side view</button>
      <button type="button" onClick={()=>setYaw(yaw===45?-45:45)}>Turn cylinder</button>
    </>}
  </>;
  return <Investigation title={original?"Original orientation":swings?"Trial orientation":"Stable suspension"} notes={d}
    activity={fmSuspensionLabs[model]} values={values} change={change} label={d.control} extra={options}>
    <text x="220" y="47">Pin ring · G at weight arrow</text>
    <g data-orientation={original?"original":"trial"} data-yaw={spatial?yaw:0}>
      {spatial?<>
        <polygon points={line([...solid[0].slice(0,19),...solid[1].slice(0,19).reverse()])} fill={jade} opacity=".17"/>
        {solid.map((row,i)=><polygon key={i} stroke={jade} strokeWidth="2" fill={jade} fillOpacity=".15" points={line(row)}/>)}
        {solid[0].map((p,i)=><path key={i} stroke={jade} strokeWidth={i%3?.8:1.6} opacity={i<18?.7:.28} d={"M"+p+"L"+solid[1][i]}/>)}
        <polyline className={s.other} points={line(axis)}/>
      </>:<polygon points={line(shape)} stroke={jade} strokeWidth="3" fill={jade} fillOpacity=".2"/>}
      <path d={"M"+P[0]+" 61V264"} className={s.guide}/>
      <circle cx={P[0]} cy={P[1]} r="9" fill={paper} stroke="currentColor" strokeWidth="3"/>
      <g transform={"translate("+C+")"} fill={copper}>
        <path d="M0 0V36" stroke={copper} strokeWidth="4"/>
        <path d="M0 41L-6 28H6Z"/>
        <circle r="5"/>
      </g>
    </g>
    <text x="220" y="289">{spatial?(yaw?"3D view · turn "+yaw+"°":"Side view · true angles"):"Dashed line vertical through pin"}</text>
    <text x="220" y="315">{original?"Before free suspension":swings?d.status:spatial?"Plane to vertical = "+f(d.plane)+"°":"Upright to vertical = "+f(d.acute)+"°"}</text>
  </Investigation>;
}
