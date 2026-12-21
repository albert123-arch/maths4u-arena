import {useRef,type ReactNode} from "react";
import {projectSolid,type Mesh} from "@/lib/public-solid-view";

export function SolidTurn({mesh,turn,tilt=24,rotate,label,accent=0,overlay}:{
  mesh:Mesh;turn:number;tilt?:number;rotate:(angle:number)=>void;label:string;accent?:number;
  overlay?:(view:ReturnType<typeof projectSolid>)=>ReactNode;
}){
  const view=projectSolid(mesh,turn,tilt);
  return <TurnStage turn={turn} label={label} rotate={rotate}>
    {view.visible.map(({index,path,facing})=><polygon key={index} points={path} stroke="currentColor" strokeWidth="2" strokeLinejoin="round"
      fill={index===accent?"var(--copper)":"var(--jade)"} fillOpacity={.16+.5*facing}/>)}
    {overlay?.(view)}
  </TurnStage>;
}

export function TurnStage({turn,rotate,label,children}:{
  turn:number;rotate:(angle:number)=>void;label:string;children:ReactNode;
}){
  const start=useRef<{x:number;angle:number;id:number}|null>(null);
  return <>
    <svg viewBox="0 0 520 264" role="img" aria-label={label+" · view at "+turn+"°"} style={{touchAction:"pan-y",cursor:"grab"}}
      onPointerDown={e=>{
        if(!e.isPrimary||e.button!==0)return;
        e.currentTarget.setPointerCapture(e.pointerId);
        start.current={x:e.clientX,angle:turn,id:e.pointerId};
      }}
      onLostPointerCapture={()=>{start.current=null;}}
      onPointerMove={e=>{
        const p=start.current;
        if(p&&p.id===e.pointerId)rotate(((p.angle+Math.round((e.clientX-p.x)*360/e.currentTarget.getBoundingClientRect().width))%360+360)%360);
      }}>
      {children}
    </svg>
    <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:10,flexWrap:"wrap"}}>
      <button type="button" onClick={()=>rotate((turn+330)%360)}>Turn left</button>
      <span>Drag to turn</span>
      <button type="button" onClick={()=>rotate((turn+30)%360)}>Turn right</button>
    </div>
  </>;
}
