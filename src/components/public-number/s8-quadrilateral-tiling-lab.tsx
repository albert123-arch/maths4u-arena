import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {type TileProject8Model,tileLetters,tileEdge,tileName,rotateTile,repeatPatch} from "@/lib/public-s8-quadrilateral-tiling-tools";
import type {Point} from "@/lib/public-quads-tools";

function fit(points:Point[]){
  const range=(j:number)=>[Math.min(...points.map(p=>p[j])),Math.max(...points.map(p=>p[j]))];
  const [left,right]=range(0),[top,bottom]=range(1);
  const scale=Math.min(414/(right-left),288/(bottom-top));
  return ([x,y]:Point):Point=>[224+(x-(left+right)/2)*scale,160+(y-(top+bottom)/2)*scale];
}
function letters(points:Point[],edge:number){
  const x=points.reduce((sum,p)=>sum+p[0],0)/4,y=points.reduce((sum,p)=>sum+p[1],0)/4;
  return points.map(([u,v],i)=>{
    const a=Math.min(.46,19/Math.hypot(x-u,y-v));
    return <text x={u+(x-u)*a} y={v+(y-v)*a+5} key={i} textAnchor="middle" style={{fontSize:14}}>{tileLetters[(i+edge)%4]}</text>;
  });
}
const pts=(shape:Point[])=>shape.map(p=>p.join(",")).join(" ");
export default function TileProject8Lab({model,values:v,change}:ActivityProps<TileProject8Model>){
  const [id,edge,n,marks]=v;
  const controls=<>
    <button type="button" onClick={()=>change(0,id%8+1)}>Next shape</button>
    <button type="button" onClick={()=>change(1,(edge+1)%4)}>Next edge</button>
  </>;
  if(model==="s8TurnTile"){
    const {tile,image,centre}=rotateTile(id,edge,n,marks===2);
    const fitPoint=fit([...tile,...image]),before=tile.map(fitPoint),after=image.map(fitPoint);
    const [x,y]=fitPoint(centre),[u,w]=after[0];
    return <div className={s.lab}>
      <p>{tileName(id)} · {marks===2?"diagonal pivot":"edge "+tileEdge(edge)} · {n}°</p>
      <svg role="img" viewBox="0 0 448 320" aria-label={tileName(id)+", turning a copy about "+(marks===2?"the diagonal crossing":"the midpoint of "+tileEdge(edge))+" by "+n+" degrees"}>
        <polygon points={pts(before)} className={s.line}/>
        <polygon points={pts(after)} fill="var(--copper)" opacity=".12"/>
        <polygon points={pts(after)} className={s.other}/>
        <polyline points={pts(before.slice(0,2))} className={s.axis}/>
        {letters(before,edge)}
        {marks!==2&&n===180&&letters(after,edge)}
        {marks===2&&<path className={s.guide} d={"M"+before[0]+"L"+before[2]+"M"+before[1]+"L"+before[3]}/>}
        {marks>0&&<circle cx={x} cy={y} className={s.dot} r="6"/>}
        <circle cx={u} cy={w} className={s.point} r="6"/>
      </svg>
      <button type="button" onClick={()=>change(2,90)}>Quarter-turn</button>
      <button type="button" onClick={()=>change(2,180)}>Half-turn</button>
      <button type="button" aria-pressed={marks===1} onClick={()=>change(3,marks===1?0:1)}>Mark edge midpoint</button>
      <button type="button" aria-pressed={marks===2} onClick={()=>change(3,marks===2?1:2)}>Use diagonal crossing</button>
      {controls}
    </div>;
  }
  const {copies,centre}=repeatPatch(v),fitPoint=fit(copies.flatMap(c=>c.polygon)),[x,y]=fitPoint(centre);
  return <div className={s.lab}>
    <p>{tileName(id)} · start at {tileEdge(edge)}</p>
    <svg viewBox="0 0 448 320" role="img" aria-label={tileName(id)+". "+copies.length+" copies. "+(n===2?"One corner of each type meets at the centre.":"")}>
      {copies.map(({polygon,turned},i)=>{
        const points=polygon.map(fitPoint);
        return <g key={i}>
          <polygon points={pts(points)} fill={turned?"var(--copper)":"var(--jade)"} fillOpacity=".2" stroke="currentColor" strokeWidth="1.35"/>
          {n<3&&marks===1&&letters(points,edge)}
        </g>;
      })}
      {n<3&&<circle cx={x} cy={y} r="5" className={s.point}/>}
    </svg>
    <button type="button" onClick={()=>change(2,(n+1)%5)}>{["Add partner","Fit four corners","Repeat pairs","Extend again","Start again"][n]}</button>
    {n<3&&<button type="button" aria-pressed={!!marks} onClick={()=>change(3,1-marks)}>Corner letters</button>}
    {controls}
  </div>;
}
