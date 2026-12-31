import type {ActivityProps} from "@/lib/public-activities";
import {solidTrial,fmSolidCentresLabs,type FMSolidCentresModel} from "@/lib/public-fm-centres-of-mass-of-composite-solids-tools";
import {Investigation} from "./fm-investigation";
import {useRef,useState} from "react";
import {solidView} from "@/lib/public-fm-centres-of-mass-of-composite-solids-tools";
import {motionValue as f} from "@/lib/public-m1-motion";
import {jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

const coords=(points:number[][])=>points.map(([x,y])=>x+","+y).join(" ");
export default function FMSolidCentresLab({model,values,change}:ActivityProps<FMSolidCentresModel>){
  const [tilt,setTilt]=useState(23),[flat,setFlat]=useState(false);
  const drag=useRef<{start:number;angle:number;id:number}|null>(null);
  const rotate=(n:number)=>setTilt(Math.max(-55,Math.min(55,Math.round(n))));
  const d=solidTrial(model,values),{surfaces,level}=solidView(d,flat?0:tilt);
  const options=<>
    <button type="button" aria-pressed={flat} onClick={()=>setFlat(!flat)}>{flat?"3D view":"Axial section"}</button>
    {!flat&&<>
      <button type="button" onClick={()=>rotate(tilt-15)}>Tilt down</button>
      <button type="button" onClick={()=>rotate(tilt+15)}>Tilt up</button>
    </>}
  </>;
  return <Investigation title={flat?"True axial section":"3D · drag vertically to tilt"} notes={d}
    activity={fmSolidCentresLabs[model]} values={values} change={change} label={d.control} extra={options}>
    <text x="220" y="47">Positive y upwards · ring marks G</text>
    <g data-solid-view={flat?"section":"3d"} data-tilt={flat?0:tilt} style={{cursor:flat?"default":"ns-resize"}}
      onPointerDown={e=>{
        e.stopPropagation();
        if(flat||!e.isPrimary)return;
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current={start:e.clientY,angle:tilt,id:e.pointerId};
      }}
      onPointerMove={e=>{
        const a=drag.current;
        if(!a||a.id!==e.pointerId)return;
        e.stopPropagation();
        rotate(a.angle+a.start-e.clientY);
      }}
      onLostPointerCapture={()=>{drag.current=null;}}>
      <rect data-tilt-zone="" x="40" y="57" width="360" height="210" fill="transparent"/>
      {surfaces.map(({lines,faces,axial,open,void:hole},i)=>{
        const colour=i?copper:jade;
        return <g key={i} data-surface={i}>
          {flat?(open?<polyline points={coords(axial)} stroke={colour} strokeWidth="4" fill="none"/>:
            <polygon points={coords(axial)} stroke={colour} strokeWidth="3" strokeDasharray={hole?"6 3":undefined}
              fill={hole?paper:colour} fillOpacity={hole?1:.24}/>):<>
            <g fill={colour} stroke={colour} strokeWidth=".45">
              {faces.map(({vertices,light},n)=><polygon key={n} points={coords(vertices)} opacity={.11+.32*light}/>)}
            </g>
            {lines.map((line,n)=><polygon key={n} points={coords(line)} stroke={colour} fill="none"
              strokeDasharray={hole?"5 3":undefined} strokeWidth={n===0||n===lines.length-1?2.2:.65}/>)}
            {[0,4,8,12,16,20,24,28].map(n=><polyline key={n} points={coords(lines.map(row=>row[n]))}
              stroke={colour} strokeWidth={n%16?1:2.2} strokeDasharray={hole?"5 3":undefined} fill="none"/>)}
          </>}
        </g>;
      })}
      <path className={s.guide} d={"M220 "+level(d.high)+"V"+level(d.low)+"M108 "+level(0)+"H332"}/>
      <circle cx="220" cy={level(d.y)} r="10" stroke={paper} strokeWidth="6" fill="none"/>
      <circle cx="220" cy={level(d.y)} r="10" stroke="currentColor" strokeWidth="3" fill="none"/>
      <circle cx="220" cy={level(d.y)} r="3" fill="currentColor"/>
    </g>
    <text x="220" y="287">Dashed horizontal at y = 0</text>
    <text x="220" y="315">G at {f(d.y)} m · {flat?"axial section":"tilt "+tilt+"°"}</text>
  </Investigation>;
}
