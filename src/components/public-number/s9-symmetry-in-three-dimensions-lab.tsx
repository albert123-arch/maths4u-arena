import type {ActivityProps} from "@/lib/public-activities";
import {blockMirror9,mirrorLabels9,towerCode9,type MirrorPlanes9Model} from "@/lib/public-s9-symmetry-in-three-dimensions-tools";
import {boxMesh,camera,projectSolid,type Point3} from "@/lib/public-solid-view";
import {TurnStage} from "./solid-turn";
import s from "./curve-plane.module.css";

const unit=boxMesh(1,1,1);
export default function MirrorPlanes9Lab({values:v,change}:ActivityProps<MirrorPlanes9Model>){
  const [,k,turn,check]=v,p=blockMirror9(v);
  const cameraPoint=camera(turn,27),cells=p.cells.slice().sort((a,b)=>cameraPoint(a)[2]-cameraPoint(b)[2]);
  const view=projectSolid({points:[...p.plane,[1.5,1.5,1.5]],faces:[]},turn,27);
  const sides=projectSolid(unit,turn,27).visible;
  function build(i:number){
    const next=p.heights.slice();
    next[i]=next[i]%3+1;
    change(0,towerCode9(next));
  }
  return <div className={s.lab}>
    <p>{p.cells.length} cubes · {mirrorLabels9[k-1]}</p>
    <TurnStage turn={turn} rotate={x=>change(2,x)} label={"Nine stacks. Heights "+p.heights.join(", ")+". "+mirrorLabels9[k-1]}>
      {cells.map(centre=><g key={centre.join(",")}>
        {sides.map(({index,facing})=><polygon key={index} stroke="currentColor" strokeWidth="1.4" fill="var(--jade)" fillOpacity={.26+.5*facing}
          points={unit.faces[index].map(i=>view.point(unit.points[i].map((x,j)=>x+centre[j]) as Point3)).join(" ")}/>)}
      </g>)}
      <polygon points={p.plane.map(view.point).join(" ")} stroke="var(--copper)" strokeDasharray="6 3" strokeWidth="2" fill="var(--copper)" fillOpacity=".26"/>
      {!!check&&p.misses.map((x,i)=><circle key={i} r="5" className={s.point} transform={"translate("+view.point(x)+")"}/>)}
    </TurnStage>
    <button type="button" onClick={()=>change(1,k%9+1)}>Next plane</button>
    <button type="button" aria-pressed={!!check} onClick={()=>change(3,1-check)}>Test mirror</button>
    <button type="button" onClick={()=>change(2,0)}>Front view</button>
    {!!check&&<p aria-live="polite">{p.misses.length?p.misses.length+" unmatched reflected centres":"All centres match"} · mirror planes {p.valid.length}</p>}
    <p>Tap a height · back row first</p>
    <div role="group" aria-label="Stack heights" style={{display:"grid",gridTemplateColumns:"repeat(3, minmax(44px, 62px))",justifyContent:"center"}}>
      {p.heights.map((x,i)=><button type="button" key={i} onClick={()=>build(i)}
        aria-label={["Back","Middle","Front"][Math.floor(i/3)]+" row "+["left","centre","right"][i%3]+" height "+x}>{x}</button>)}
    </div>
    <button type="button" onClick={()=>change(0,1)}>Flat layer</button>
    <button type="button" onClick={()=>change(0,19683)}>Full cube</button>
    <button type="button" onClick={()=>change(0,19306)}>Three steps</button>
  </div>;
}
