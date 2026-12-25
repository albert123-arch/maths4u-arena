import type {ActivityProps} from "@/lib/public-activities";
import {slidingPrism8,roofBlock8,prismSection8,type TriangularVolume8Model} from "@/lib/public-s8-calculating-the-volume-of-triangular-prisms-tools";
import {projectSolid,type Point3} from "@/lib/public-solid-view";
import {TurnStage} from "./solid-turn";
import s from "./curve-plane.module.css";

export default function TriangularVolume8Lab({model,values:v,change}:ActivityProps<TriangularVolume8Model>){
  const [b,h,l,turn,n,k,end]=v,block=model==="s8RoofBlock",design=model==="s8PrismDesign";
  const mesh=block?roofBlock8(b,h,l,n):slidingPrism8(b,h,l,design?50:n);
  const atDepth=(p:Point3,t:number):Point3=>[p[0],p[1],p[2]-t];
  const length=design?n/prismSection8(v).end:k*l/100;
  const plane=block?[mesh.points[2],mesh.points[4],mesh.points[9],mesh.points[7]]:mesh.points.slice(0,3).map(p=>atDepth(p,length));
  const extra=design&&k?plane:[];
  const view=projectSolid({...mesh,points:[...mesh.points,...extra]},turn,end||turn%90===0?0:22);
  const top=mesh.points[block?3:2],foot:Point3=[top[0],top[1]-h,top[2]];
  const mark=block?"Wall and roof":design?"Triangular prism with volume target "+n:"Triangular prism sliced "+k+"% along";
  return <div className={s.lab}>
    <p>End base {b} · triangle height {h} · length {l}</p>
    <TurnStage turn={turn} rotate={x=>change(3,x)} label={mark+", base "+b+", triangle height "+h+", length "+l+(block?", wall height "+n:"")}>
      {view.visible.map(({index,path,facing})=><polygon key={index} points={path} stroke="currentColor" strokeWidth="2"
        fill="var(--jade)" fillOpacity={.1+.23*facing}/>)}
      <polyline points={[top,foot].map(view.point).join(" ")} className={s.guide}/>
      {(!block&&!design||!!k)&&<polygon points={plane.map(view.point).join(" ")}
        fill="var(--copper)" fillOpacity=".35" stroke="var(--copper)" strokeWidth="3"/>}
      {design&&!!k&&plane.map((p,i)=><polyline key={i} className={s.other} points={[mesh.points[i],p].map(view.point).join(" ")}/>)}
    </TurnStage>
    <button type="button" onClick={()=>change(3,0)}>End view</button>
    <button type="button" onClick={()=>change(3,90)}>Side view</button>
    <button type="button" onClick={()=>change(3,32)}>Turn to 32°</button>
    {block||design?<button type="button" aria-pressed={!!k} onClick={()=>change(5,1-k)}>{design?"Target length":"Show cut"}</button>
      :<button type="button" onClick={()=>change(5,50)}>Halfway slice</button>}
    <p>{block?"Wall height "+n:design?"Target "+n+" · current volume "+prismSection8(v).roof:"Cut "+k+"% along the length"}</p>
  </div>;
}
