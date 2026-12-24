import type {ActivityProps} from "@/lib/public-activities";
import type {VolumeLayersModel} from "@/lib/public-s7-calculating-the-volume-of-cubes-and-cuboids-tools";
import {boxMesh,projectSolid,type Point3} from "@/lib/public-solid-view";
import {TurnStage} from "./solid-turn";
import s from "./curve-plane.module.css";

type BlockProps={size:Point3;centre:Point3;frame:Point3;turn:number;highlight?:boolean;grid?:boolean};
function Block({size,centre,frame,turn,highlight,grid}:BlockProps){
  const mesh=boxMesh(...size),view=projectSolid(boxMesh(...frame),turn,24);
  const points=mesh.points.map(([x,y,z]):Point3=>[x+centre[0],y+centre[1],z+centre[2]]);
  const at=(i:number)=>view.point(points[i]);
  const parts=(a:number,b:number)=>Math.round(Math.hypot(...points[a].map((v,i)=>points[b][i]-v)));
  const between=(a:number,b:number,t:number)=>view.point(points[a].map((v,i)=>v+t*(points[b][i]-v)) as Point3);
  const lines=(a:number,b:number,c:number,d:number)=>{
    const n=parts(a,b);
    return Array.from({length:n-1},(_,i)=>{
      const t=(i+1)/n;
      return <polyline key={i} points={between(a,b,t)+" "+between(d,c,t)} fill="none" stroke="currentColor" strokeOpacity=".65" strokeWidth="1"/>;
    });
  };
  return <g>{view.visible.map(({index,facing})=>{
    const ids=mesh.faces[index],path=ids.map(at).join(" "),[a,b,c,d]=ids;
    return <g key={index}>
      <polygon points={path} fill="var(--page)"/>
      <polygon points={path} stroke="currentColor" strokeWidth="2" fill={highlight?"var(--copper)":"var(--jade)"} fillOpacity={.2+.45*facing}/>
      {grid&&<>{lines(a,b,c,d)}{lines(b,c,d,a)}</>}
    </g>;
  })}</g>;
}

export default function VolumeLayersLab({model,values:v,change}:ActivityProps<VolumeLayersModel>){
  const [a,b,c,d,e,f,g]=v;
  if(model==="s7Recast"){
    const frame:Point3=[Math.max(a,d),Math.max(c,d),Math.max(b,d)];
    return <div className={s.lab}>
      <TurnStage turn={e} rotate={n=>change(4,n)} label={f?"Proposed cube of edge "+d:"Material block "+a+" by "+b+" by "+c}>
        <Block size={f?[d,d,d]:[a,c,b]} centre={[0,0,0]} frame={frame} turn={e} highlight={!!f} grid/>
      </TurnStage>
      <p>{f?"One new cube · "+d+" × "+d+" × "+d:"Original block · "+a+" × "+b+" × "+c}</p>
      <button type="button" onClick={()=>change(5,1-f)}>{f?"Show original":"Show new cube"}</button>
    </div>;
  }
  if(model==="s7StepSolid"){
    const frame:Point3=[a+b,d+e,c];
    const tower=<Block frame={frame} turn={f} size={[a,d+e,c]} centre={[-b/2,0,0]} highlight/>;
    const low=<Block frame={frame} turn={f} size={[b,d,c]} centre={[a/2,-e/2,0]}/>;
    return <div className={s.lab}>
      <TurnStage turn={f} rotate={n=>change(5,n)} label={"Step with lengths "+a+" and "+b+", depth "+c+", heights "+(d+e)+" and "+d+". "+(g?"Vertical":"Horizontal")+" cut."}>
        {g?(f<180?<>{low}{tower}</>:<>{tower}{low}</>):<>
          <Block frame={frame} turn={f} size={[a+b,d,c]} centre={[0,-e/2,0]}/>
          <Block frame={frame} turn={f} size={[a,e,c]} centre={[-b/2,d/2,0]} highlight/>
        </>}
      </TurnStage>
      <p>Length · {a} + {b} · depth {c}</p>
      <p>Low height · {d} · rise {e}</p>
      <p>{g?"Tall and low":"Base and cap"}</p>
      <button type="button" onClick={()=>change(6,1-g)}>{g?"Cut horizontally":"Cut vertically"}</button>
    </div>;
  }
  const gap=e===1&&c>1?Math.max(a,b,c)*.18:0;
  const frame:Point3=[a,c+gap,b];
  return <div className={s.lab}>
    <TurnStage turn={d} rotate={n=>change(3,n)} label={a+" by "+b+" by "+c+" unit cubes. "+(e===2?"Only the bottom layer is shown.":gap?"Top layer lifted.":"Whole solid.")}>
      {gap?<><Block size={[a,c-1,b]} centre={[0,-(1+gap)/2,0]} frame={frame} turn={d} grid/>
        <Block size={[a,1,b]} centre={[0,(c+gap-1)/2,0]} frame={frame} turn={d} highlight grid/></>:
        <Block size={[a,e===2?1:c,b]} centre={[0,e===2?(1-c)/2:0,0]} frame={frame} turn={d} highlight={e===2} grid/>}
    </TurnStage>
    <p>{a} across · {b} deep · {c} {c===1?"layer":"layers"} in total</p>
    <p>{c===1?"Only one layer":e===2?"Bottom layer only":gap?"Top layer lifted":"Whole block"}</p>
    <button type="button" onClick={()=>change(4,e===2?0:2)}>{e===2?"Restore block":"Show one layer"}</button>
    {c>1&&<button type="button" onClick={()=>change(4,e===1?0:1)}>{e===1?"Lower top":"Lift top"}</button>}
  </div>;
}
