import type {ActivityProps} from "@/lib/public-activities";
import {boxMesh,camera,projectSolid,type Point3} from "@/lib/public-solid-view";
import {blockViews,cameraAngles,studioLabels,studioSolid,viewNames,type ThreeDimensionalModel} from "@/lib/public-s7-three-dimensional-shapes-tools";
import {SolidTurn,TurnStage} from "./solid-turn";
import s from "./curve-plane.module.css";

const cube=boxMesh(1,1,1);
function Stacks({v}:{v:number[]}){
  const {heights}=blockViews(v),turn=v[6],project=camera(turn,28);
  const xy=(p:Point3)=>{
    const [x,y]=project(p);
    return [260+40*x,132-40*y];
  };
  const parts=heights.flatMap((h,i)=>Array.from({length:h},(_,j)=>{
    const x=i%3-1,z=i<3 ? .5 : -.5,y=j-1.5;
    const points=cube.points.map(([u,w,t])=>xy([x+u,y+w,z+t]).join(","));
    return {points,depth:project([x,y,z])[2]};
  })).sort((a,b)=>a.depth-b.depth);
  const {visible}=projectSolid(cube,turn,28),[fx,fy]=xy([0,-2,1.65]);
  const floor=(i:number)=>{
    const x=i%3-1,z=i<3 ? .5 : -.5;
    return cube.faces[0].map(k=>xy([x+cube.points[k][0],-2,z+cube.points[k][2]]).join(",")).join(" ");
  };
  return <>
    {heights.map((_,i)=><polygon key={i} points={floor(i)} className={s.guide}/>)}
    <text x={fx} y={fy+5} textAnchor="middle">F</text>
    {parts.map(({points},i)=><g key={i}>
      {visible.map(({index,facing})=>{
        const path=cube.faces[index].map(k=>points[k]).join(" ");
        return <g key={index}>
          <polygon points={path} fill="var(--page)"/>
          <polygon points={path} stroke="currentColor" strokeWidth="1.5" fill={index===2?"var(--copper)":"var(--jade)"} fillOpacity={.18+facing*.55}/>
        </g>;
      })}
    </g>)}
  </>;
}
function FlatView({v}:{v:number[]}){
  const {top,front,side,areas}=blockViews(v),view=v[7],row=view===1?front:side;
  const w=view===3?3:row.length,h=view===3?2:4;
  const data=Array.from({length:w*h},(_,i)=>{
    const x=i%w,y=Math.floor(i/w);
    return {x,y,fill:view===3?!!top[(1-y)*3+x]:row[x]>=h-y};
  });
  const description=view===3?"Occupied positions, front then back. "+top.join(", "):"Heights "+row.join(", ");
  return <svg viewBox="0 0 326 196" role="img" aria-label={viewNames[view]+" view. "+description}>
    <g transform={"translate("+(163-19*w)+" 10)"}>
      {data.map(({x,y,fill},i)=><rect key={i} x={x*38} y={y*38} width="38" height="38" stroke="currentColor" fill={fill?"var(--jade)":"none"} fillOpacity=".7"/>)}
    </g>
    <text x="163" y={38*h+33} textAnchor="middle">{viewNames[view]} · {areas[view-1]} squares</text>
  </svg>;
}
export default function ThreeDimensionalLab({model,values:v,change}:ActivityProps<ThreeDimensionalModel>){
  const stacks=model==="s7BlockViews",index=stacks?6:4,view=v[index+1],turn=v[index];
  const rotate=(angle:number)=>change(index,angle);
  const label=stacks?"Cube heights, front row then back row. "+v.slice(0,6).join(", "):
    studioLabels[v[0]-1]+", width "+v[1]+", depth "+(v[0]===3?v[1]:v[2])+", height "+v[3];
  const [yaw,tilt]=cameraAngles[view];
  const mesh=stacks?null:studioSolid(v);
  return <div className={s.lab}>
    <p>{label}</p>
    {mesh?<SolidTurn mesh={mesh} label={label} turn={turn} rotate={rotate} accent={v[0]===1?2:0}/>:<TurnStage turn={turn} rotate={rotate} label={label}><Stacks v={v}/></TurnStage>}
    <p>Fixed views use the original front.</p>
    {viewNames.map((name,i)=><button key={name} type="button" aria-pressed={view===i} onClick={()=>change(index+1,i)}>{name}</button>)}
    {!!view&&(mesh?<svg viewBox="0 0 520 264" role="img" aria-label={viewNames[view]+" view of "+label}>
      {projectSolid(mesh,yaw,tilt).visible.map(({index:i,path})=>
        <polygon points={path} key={i} fill="var(--jade)" fillOpacity=".3" stroke="currentColor" strokeWidth="2"/>)}
    </svg>:<FlatView v={v}/>)}
  </div>;
}
