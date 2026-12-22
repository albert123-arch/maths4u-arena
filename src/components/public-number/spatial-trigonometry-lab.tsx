import type {ActivityProps} from "@/lib/public-activities";
import {planeNames,projection,type SpatialTrigModel} from "@/lib/public-spatial-trigonometry-tools";
import {approx} from "@/lib/public-right-triangle-ratios-tools";
import {projectSolid,type Point3} from "@/lib/public-solid-view";
import {TurnStage} from "./solid-turn";
import s from "./spatial-trigonometry-lab.module.css";

type Props=ActivityProps<SpatialTrigModel>;
export default function SpatialTrigLab({model,values:v,change}:Props){
  const pole=model==="stPole",i=pole?3:4,turn=v[i],flat=!!v[i+1],plane=pole?0:v[3];
  const {mesh,start,foot,top,normal,run}=projection(v,pole);
  const {point}=projectSolid(mesh,turn,24);
  const face=mesh.faces[[1,3,4][plane]];
  const vertices=mesh.points.map(point);
  const path=(points:Point3[])=>points.map(point).join(" ");
  const a=point(start),f=point(foot),p=point(top);
  const k=Math.min(278/run,135/normal),w=run*k,h=normal*k,r=Math.min(13,w/3,h/3);
  const label=pole?"Vertical flagpole FP with a wire from P to ground anchor A.":"Cuboid, "+planeNames[plane]+". AP is the space diagonal.";
  return <div className={s.lab}>
    {!pole&&<div role="group" aria-label="Projection plane">
      {planeNames.map((name,j)=><button type="button" key={j} aria-pressed={plane===j} onClick={()=>change(3,j)}>{name}</button>)}
    </div>}
    <TurnStage turn={turn} rotate={x=>change(i,x)} label={label+" AF is the projection of AP. PF is perpendicular to AF."}>
      <polygon points={face.map(j=>vertices[j]).join(" ")} className={s.plane}/>
      {!pole&&[[0,1,5,4,0],[2,3,7,6,2],[0,2],[1,3],[4,6],[5,7]].map((ids,j)=>
        <polyline key={j} className={s.frame} points={ids.map(u=>vertices[u]).join(" ")}/>)}
      <polygon points={path([start,foot,top])} className={s.cut}/>
      <path className={s.perp} d={"M"+p+"L"+f}/>
      <path className={s.run} d={"M"+f+"L"+a}/>
      <path className={s.slant} d={"M"+a+"L"+p}/>
      {[a,f,p].map((position,j)=><g key={j} transform={"translate("+position+")"}>
        <circle r="5"/><text x={j===0?-17:17} y="7">{"AFP"[j]}</text>
      </g>)}
    </TurnStage>
    <p>AF · projection &nbsp; FP · perpendicular<br/>AP · {pole?"wire":"space diagonal"}</p>
    <button type="button" aria-pressed={flat} onClick={()=>change(i+1,flat?0:1)}>True shape</button>
    {flat&&<>
      <svg viewBox="0 0 396 218" role="img" aria-label={"Right angle at F. AF is "+approx(run)+", FP is "+approx(normal)+". PAF is the angle with the plane."}>
        <g transform={"translate("+(198-w/2)+" "+(108+h/2)+")"}>
          <polygon points={"0,0 "+w+",0 "+w+","+-h} className={s.cut}/>
          <path className={s.run} d={"M0 0H"+w}/>
          <path className={s.perp} d={"M"+w+" 0V"+-h}/>
          <path className={s.slant} d={"M0 0L"+w+" "+-h}/>
          <path className={s.square} d={"M"+(w-r)+" 0v"+-r+"h"+r}/>
          <text x="-14" y="22">A</text><text x={w+14} y="22">F</text><text x={w+14} y={-h-6}>P</text>
        </g>
      </svg>
      <p>AF ≈ {approx(run)} · FP = {approx(normal)}<br/>Angle with the plane · PAF</p>
    </>}
  </div>;
}
