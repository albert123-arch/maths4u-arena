import type {ActivityProps} from "@/lib/public-activities";
import {turnedOutline,rotatedTiles,type TurnShapesModel} from "@/lib/public-s7-rotating-shapes-tools";
import {showPoint,type Point} from "@/lib/public-simple-plane-transformations-tools";
import s from "./curve-plane.module.css";

export default function TurnShapesLab({model,values:v,change}:ActivityProps<TurnShapesModel>){
  const tile=model==="s7TurningTiles",g=tile?rotatedTiles(v):null,f=tile?null:turnedOutline(v);
  const centre:Point=g?g.centre:[0,0],start=g?g.object:f!.frames[0],finish=g?g.image:f!.current;
  const all=g?[...start,...finish,centre]:turnedOutline([v[0],v[1],v[2],4,v[4]]).frames.flat().concat([[0,0]]);
  const X=all.map(p=>p[0]),Y=all.map(p=>p[1]);
  const left=Math.min(...X)-1,right=Math.max(...X)+1,bottom=Math.min(...Y)-1,top=Math.max(...Y)+1;
  const unit=Math.min(40,320/Math.max(right-left,top-bottom));
  const x=(n:number)=>180+(n-(left+right)/2)*unit,y=(n:number)=>180-(n-(bottom+top)/2)*unit;
  const points=(p:Point[])=>p.map(([a,b])=>x(a)+","+y(b)).join(" ");
  const show=v[5]===1,step=tile?v[4]:v[3];
  return <div className={s.lab}>
    <p>Centre {showPoint(centre)} · {90*step}° {tile||!v[4]?"anticlockwise":"clockwise"}</p>
    <svg viewBox="0 0 360 360" role="img" aria-label={"Centre "+showPoint(centre)+". Original "+start.map(showPoint).join(", ")+". Image "+finish.map(showPoint).join(", ")}>
      {Array.from({length:right-left+1},(_,i)=><path key={i} d={"M"+x(i+left)+" "+y(bottom)+"V"+y(top)} className={i+left?s.grid:s.axis}/>)}
      {Array.from({length:top-bottom+1},(_,i)=><path key={i} d={"M"+x(left)+" "+y(i+bottom)+"H"+x(right)} className={i+bottom?s.grid:s.axis}/>)}
      {g&&show&&Array.from({length:g.shared},(_,i)=><rect key={i} x={x(g.left+i%g.dx)+1} y={y(g.bottom+1+Math.floor(i/g.dx))+1} width={unit-2} height={unit-2} fill="var(--jade)" opacity=".45"/>)}
      {f&&show&&f.frames.slice(1,-1).map((p,i)=><polygon key={i} points={points(p)} className={s.guide}/>)}
      <polygon points={points(start)} className={s.line}/>
      <polygon points={points(finish)} className={s.other}/>
      <circle cx={x(start[0][0])} cy={y(start[0][1])} r="5" className={s.partner}/>
      <rect x={x(finish[0][0])-6} y={y(finish[0][1])-6} width="12" height="12" className={s.span}/>
      <path d={"M"+(x(centre[0])-7)+" "+(y(centre[1])-7)+"l14 14m-14 0l14 -14"} className={s.axis} style={{strokeWidth:3}}/>
      <text x={x(right)+7} y={y(0)+5}>x</text><text x={x(0)-5} y={y(top)-6}>y</text>
    </svg>
    <p>A {showPoint(start[0])} → {showPoint(finish[0])}</p>
    {g&&show&&<p>{g.shared?g.dx+" × "+g.dy+" = "+g.shared+" shared squares":"No shared area"}</p>}
    {f&&<p>{v[2]?"Roof":"C"} {showPoint(f.current[v[2]?3:2])}</p>}
    <button type="button" onClick={()=>change(tile?4:3,(step+1)%(tile?4:5))}>{step===(tile?3:4)?"Back to start":"Quarter turn"}</button>
    {f&&<button type="button" onClick={()=>change(4,1-v[4])}>Reverse direction</button>}
    <button type="button" onClick={()=>change(5,1-v[5])}>{tile?show?"Clear squares":"Mark overlap":show?"Clear trail":"Keep trail"}</button>
  </div>;
}
