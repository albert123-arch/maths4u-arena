import type {ActivityProps} from "@/lib/public-activities";
import {carve,cuts,cubeViews,type RemovingCubesModel} from "@/lib/public-s7-removing-cubes-tools";
import {boxMesh,camera,projectSolid} from "@/lib/public-solid-view";
import {TurnStage} from "./solid-turn";
import s from "./curve-plane.module.css";

export default function RemovingCubesLab({values:v,change}:ActivityProps<RemovingCubesModel>){
  const [n,mode,turn,view,count]=v;
  const r=carve(v),yaw=[turn,0,270,0][view],tilt=view===3?90:view?0:28;
  const mesh=boxMesh(1,1,1),lens=camera(yaw,tilt),frame=projectSolid(boxMesh(n,n,n),yaw,tilt);
  const boxes=r.blocks.map(cell=>({...cell,distance:lens(cell.position)[2]})).sort((a,b)=>a.distance-b.distance);
  const drawing=boxes.map(({position:[x,y,z],outer,fresh})=><g key={[x,y,z].join()}>
    {frame.visible.map(({index,facing})=>{
      const mark=fresh.includes(index);
      if(!mark&&!outer.includes(index))return null;
      const points=mesh.faces[index].map(i=>{
        const [a,b,c]=mesh.points[i];return frame.point([x+a,y+b,z+c]);
      }).join(" ");
      return <g key={index}>
        <polygon points={points} fill="var(--page)"/>
        <polygon points={points} stroke="currentColor" strokeWidth={mark?2.5:1.2} strokeDasharray={mark?"5 3":undefined}
          fill={mark?"var(--copper)":"var(--jade)"} fillOpacity={.18+.5*facing}/>
      </g>;
    })}
  </g>);
  const label=n+" by "+n+" by "+n+" cube. "+cuts[mode]+". "+cubeViews[view]+(view?" outline covers "+r.views[view-1]+" squares.":" view.");
  return <div className={s.lab}>
    <p>{cuts[mode]} · {cubeViews[view]}</p>
    {view?<svg role="img" aria-label={label} viewBox="118 0 284 264">{drawing}</svg>:
      <TurnStage turn={turn} rotate={a=>change(2,a)} label={label}>{drawing}</TurnStage>}
    <p>{view?r.views[view-1]+" occupied squares in this view":"Dashed edges mark newly exposed faces."}</p>
    <button type="button" onClick={()=>change(1,(mode+1)%cuts.length)}>{mode===5?"Restore cube":"Next cut"}</button>
    {cubeViews.map((title,i)=><button type="button" key={title} aria-pressed={view===i} onClick={()=>change(3,i)}>{title}</button>)}
    <button type="button" onClick={()=>change(4,1-count)}>{count?"Hide counts":"Count changes"}</button>
    {count===1&&<table>
      <caption>Exposed unit squares</caption>
      <thead><tr><th>At first</th><th>Lost</th><th>New</th><th>Now</th></tr></thead>
      <tbody><tr><td>{6*n*n}</td><td>{r.lost}</td><td>{r.gained}</td><td>{r.area}</td></tr></tbody>
    </table>}
  </div>;
}
