import type {ActivityProps} from "@/lib/public-activities";
import type {SpaceModel} from "@/lib/public-space-tools";
import {boxMesh,projectSolid} from "@/lib/public-solid-view";
import {TurnStage} from "@/components/public-number/solid-turn";
import s from "./space-lab.module.css";

export default function SpaceLab({values:[w,d,h,turn,mode],change}:ActivityProps<SpaceModel>){
  const mesh=boxMesh(w,h,d),view=projectSolid(mesh,turn,22);
  const p=mesh.points.map(view.point);
  const floor=mode===1;
  const [a,b,c]=floor?[0,1,5]:[0,5,7];
  const x=floor?w:Math.hypot(w,d),y=floor?d:h,scale=Math.min(340/x,146/y);
  const mark=Math.min(15,x*scale*.3,y*scale*.3);
  const label=floor?"Floor triangle with legs "+w+" and "+d:"Vertical triangle with legs the floor diagonal and height "+h;
  return <div className={s.lab}>
    <p>Width {w} · depth {d} · height {h}</p>
    <TurnStage turn={turn} label={label} rotate={v=>change(3,v)}>
      {mesh.faces.map((ids,i)=><polygon key={i} points={ids.map(j=>p[j]).join(" ")} className={s.edge}/>)}
      <polygon points={[p[a],p[b],p[c]].join(" ")} className={s.triangle}/>
      <path d={"M"+p[a]+"L"+p[c]} className={s.diagonal}/>
      {[a,b,c].map(i=><circle key={i} cx={p[i].split(",")[0]} cy={p[i].split(",")[1]} r="4" fill="currentColor"/>)}
    </TurnStage>
    <button type="button" onClick={()=>change(4,floor?2:1)}>{floor?"Use floor diagonal":"Return to floor"}</button>
    <p>{floor?"1 · Floor triangle":"2 · Vertical triangle"} · true shape</p>
    <svg role="img" aria-label={label+" with right angle shown in true shape"} viewBox="0 0 520 225">
      <g transform={"translate("+(280-x*scale/2)+" 179)"}>
        <polygon points={[[0,0],[x*scale,0],[0,-y*scale]].join(" ")} className={s.triangle}/>
        <path d={"M0 "+(-mark)+"h"+mark+"v"+mark} className={s.angle}/>
        <path d={"M0 "+(-y*scale)+"L"+x*scale+" 0"} className={s.diagonal}/>
        <text x={x*scale/2} y="35">{floor?w:"Floor diagonal"}</text>
        <text x="-30" y={8-y*scale/2}>{y}</text>
      </g>
    </svg>
  </div>;
}
