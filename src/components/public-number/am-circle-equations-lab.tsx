import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {circleTrial,orbitMark,squareCases,type AmCircleEquationsModel} from "@/lib/public-am-circle-equations-tools";
import {LessonFormula} from "../lesson-formula";
import {coordinateGrid,CoordinateGrid} from "./am-coordinate-grid";
import s from "./curve-plane.module.css";

export default function AmCircleEquationsLab({model,values,change}:ActivityProps<AmCircleEquationsModel>){
  const d=circleTrial(model,values),{a,b,x,y,radius,mode}=d;
  const grid=coordinateGrid(d.point?9:d.family?12:Math.max(Math.abs(b)+radius+1,(Math.abs(a)+radius+1)/1.5));
  const {X,Y,unit}=grid;
  function drag(e:PointerEvent<SVGSVGElement>){
    const matrix=e.currentTarget.getScreenCTM();
    if(!matrix)return;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
    if(d.orbit){
      const dx=p.x-X(a),dy=Y(b)-p.y;
      if(Math.hypot(dx,dy)>4)change(3,orbitMark(dx,dy));
    }else change(1,Math.max(-8,Math.min(8,Math.round((p.x-X(0))/unit))));
  }
  const movable=d.orbit||d.point;
  const note=d.point?"P = ("+x+", "+y+") · slide P left or right":d.orbit?"P at "+values[3]*30+"° · drag to turn":
    d.complete?"Card "+values[0]+" · scale "+d.k:d.family?"Family "+values[0]+" · F = "+d.F:"Find D, E and F";
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 440 406" aria-label={d.given+". "+note+". "+(mode===2?d.report:d.prompt)}
      style={movable?{touchAction:"none",cursor:d.point?"ew-resize":"grab"}:undefined}
      onPointerDown={movable?e=>{e.currentTarget.setPointerCapture(e.pointerId);drag(e)}:undefined}
      onPointerMove={movable?e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))drag(e)}:undefined}>
      <text x="220" y="30" textAnchor="middle">{d.given}</text>
      <CoordinateGrid grid={grid}/>
      {d.square>0&&<circle cx={X(a)} cy={Y(b)} r={unit*radius} className={s.line} data-radius-squared={d.square}/>}
      {movable&&<>
        <path d={"M"+X(a)+" "+Y(b)+"H"+X(x)+"V"+Y(y)} className={s.guide}/>
        <line x1={X(a)} y1={Y(b)} x2={X(x)} y2={Y(y)} className={s.span}/>
        <circle cx={X(x)} cy={Y(y)} r="8" className={s.point} data-probe={d.point?x:values[3]}/>
      </>}
      {d.square>=0&&<circle cx={X(a)} cy={Y(b)} r={d.square===0?6:4.5} className={s.dot} data-centre={[a,b].join(",")}/>}
      <text x="220" y="348" textAnchor="middle">{note}</text>
      <text x="220" y="386" textAnchor="middle">{mode===2?d.checks:d.prompt}</text>
    </svg>
    {d.orbit&&<div>
      <button type="button" onClick={()=>change(3,(values[3]+1)%12)}>Turn 30°</button>
      <button type="button" onClick={()=>change(3,(values[3]+6)%12)}>Opposite point</button>
    </div>}
    {d.point&&<div>
      <button type="button" onClick={()=>change(1,a)}>Line up with C</button>
      <button type="button" onClick={()=>change(2,b)}>Level with C</button>
    </div>}
    {d.expand&&<div>
      <button type="button" onClick={()=>change(0,-a)}>Reflect in y-axis</button>
      <button type="button" onClick={()=>change(1,-b)}>Reflect in x-axis</button>
    </div>}
    {d.complete&&<div>
      <button type="button" onClick={()=>change(1,(values[1]+1)%3)}>Change scale</button>
      <button type="button" onClick={()=>change(0,values[0]%squareCases.length+1)}>Next card</button>
    </div>}
    {d.family&&<div>{["Just below","Critical value","Just above"].map((l,i)=>
      <button key={l} type="button" onClick={()=>change(1,d.threshold+i-1)}>{l}</button>)}</div>}
    <div>{["Explore","Explain","Check values"].map((l,i)=>
      <button key={l} type="button" aria-pressed={mode===i} onClick={()=>change(values.length-1,i)}>{l}</button>)}</div>
    {mode>0&&d.reason.map((tex,i)=><p key={i}><LessonFormula tex={tex}/></p>)}
    {mode===2&&<p data-circle-kind={d.kind}>{d.report}</p>}
  </div>;
}
