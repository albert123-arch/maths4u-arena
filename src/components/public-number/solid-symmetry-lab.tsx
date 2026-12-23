import type {ActivityProps} from "@/lib/public-activities";
import {axisTest,solids,spin,trialPlane,type SolidSymmetryModel} from "@/lib/public-solid-symmetry-tools";
import {projectSolid,type Point3} from "@/lib/public-solid-view";
import {TurnStage} from "./solid-turn";
import s from "./curve-plane.module.css";

export default function SolidSymmetryLab({model,values:v,change}:ActivityProps<SolidSymmetryModel>){
  const [id,index,angle,camera,show]=v,solid=solids[id-1],plane=model==="ssPlane"?trialPlane(v):null;
  const rotation=model==="ssRotate"?axisTest(v):null;
  const view=projectSolid(rotation?.rotated??solid.mesh,camera,22);
  const description=plane?plane.label+" · offset "+angle:rotation?.label+" · solid turn "+angle+"°";
  const reach=1.06*Math.max(...solid.mesh.points.map(p=>Math.hypot(...p)));
  const axis=(side:number)=>view.point((rotation?.vector??[0,0,0]).map(t=>t*side*reach) as Point3);
  const [dotX,dotY]=rotation?view.point(spin(solid.mesh.points[1],rotation.vector,angle)).split(","):[];
  const wire=projectSolid(solid.mesh,camera,22).visible;
  const step=(i:number,target:number,label:string)=><button key={label} type="button" aria-pressed={v[i]===target} onClick={()=>change(i,target)}>{label}</button>;
  return <div className={s.lab}>
    <p>{solid.name}</p>
    <p aria-live="polite">{description}</p>
    <TurnStage turn={camera} rotate={a=>change(3,a)} label={solid.name+" · "+description}>
      {view.visible.map(({index:i,facing,path})=><polygon key={i} points={path} fill="var(--jade)" fillOpacity={.16+.46*facing}
        stroke={solid.round&&i>(id===9?1:0)?"var(--jade)":"currentColor"} strokeWidth={solid.round?0.65:1.8}/>)}
      {!!show&&plane&&<polygon points={plane.cuts.map(view.point).join(" ")} stroke="var(--copper)" strokeWidth="4" fill="var(--copper)" fillOpacity=".45"/>}
      {rotation&&<>
        {!!show&&wire.map(f=><polygon key={f.index} points={f.path} fill="none" stroke="var(--copper)" strokeWidth={solid.round?1:2.5} strokeDasharray="6 4"/>)}
        <polyline points={axis(-1)+" "+axis(1)} stroke="currentColor" strokeWidth="3"/>
        <circle cx={axis(1).split(",")[0]} cy={axis(1).split(",")[1]} className={s.dot} r="4"/>
        <circle cx={dotX} cy={dotY} r="6" className={s.point}/>
      </>}
    </TurnStage>
    {plane?<div>
      <div>{step(2,0,"Centre plane")}<button type="button" onClick={()=>change(1,index%9+1)}>Next plane</button></div>
      <p>Horizontal first, then vertical directions. Try an offset on either side.</p>
    </div>:<div>
      <div>{[0,60,90,120,180,360].map(a=>step(2,a,a+"°"))}</div>
      <p>Ignore the tracking dot when judging a match.</p>
    </div>}
    <button type="button" aria-pressed={!!show} onClick={()=>change(4,1-show)}>{plane?"Show section":"Show original"}</button>
  </div>;
}
