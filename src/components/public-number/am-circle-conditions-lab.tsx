import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {conditionTrial,type AmCircleConditionsModel} from "@/lib/public-am-circle-conditions-tools";
import {coordinateGrid,CoordinateGrid} from "./am-coordinate-grid";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Point=[number,number];

export default function AmCircleConditionsLab({model,values,change}:ActivityProps<AmCircleConditionsModel>){
  const d=conditionTrial(model,values),{A,B,C,midpoint,centres,mode}=d;
  const dragPoint=d.pin||d.diameter;
  const radius=Math.sqrt(d.r2);
  const extent=(p:Point,r=0)=>Math.max(Math.abs(p[1])+r,(Math.abs(p[0])+r)/1.5);
  // Keep a fixed scale throughout a horizontal drag so the point follows the finger.
  const far=Math.hypot(6+Math.abs(A[0]),B[1]-A[1]);
  const limit=dragPoint?Math.max(7,d.pin?extent(A,far):Math.max(
    extent([(A[0]+6)/2,midpoint[1]],far/2),extent([(A[0]-6)/2,midpoint[1]],far/2))):
    Math.max(extent(A,d.possible?radius:0),extent(B,d.possible?radius:0),extent(C),...centres.map(p=>extent(p,radius)));
  const grid=coordinateGrid(limit+1),{X,Y,top,right,unit}=grid;
  const at=([x,y]:Point)=>[X(x),Y(y)];
  const path=(P:Point,Q:Point)=>"M"+at(P)+"L"+at(Q);
  function bisector(P:Point,Q:Point){
    const [x,y]=[(P[0]+Q[0])/2,(P[1]+Q[1])/2],dx=P[1]-Q[1],dy=Q[0]-P[0];
    const end=(u:number,v:number)=>{
      const k=Math.min(u?(Math.sign(u)*right-x)/u:Infinity,v?(Math.sign(v)*top-y)/v:Infinity);
      return [x+u*k,y+v*k] as Point;
    };
    return path(end(dx,dy),end(-dx,-dy));
  }
  function drag(e:PointerEvent<SVGSVGElement>){
    const matrix=e.currentTarget.getScreenCTM();
    if(!matrix)return;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
    change(1,Math.max(-6,Math.min(6,Math.round((p.x-220)/unit))));
  }
  const step=Math.max(1,Math.ceil(top/16));
  const scale="Grid interval "+step+(step===1?" unit":" units");
  const adjust=d.slide?"step":d.three?"height":"radius";
  const low=d.slide?-4:d.three?-5:1,high=d.slide?4:d.three?6:8;
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 440 402" aria-label={d.header+". "+d.note+". "+scale+". "+(mode===2?d.report:d.prompt)}
      style={dragPoint?{touchAction:"none",cursor:"ew-resize"}:undefined}
      onPointerDown={dragPoint?e=>{e.currentTarget.setPointerCapture(e.pointerId);drag(e)}:undefined}
      onPointerMove={dragPoint?e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))drag(e)}:undefined}>
      <text x="220" y="29" textAnchor="middle">{d.header}</text>
      <CoordinateGrid grid={grid}/>
      {d.possible&&[A,B].map(([x,y],i)=><circle key={i} cx={X(x)} cy={Y(y)} r={radius*unit} className={s.guide}
        style={{strokeDasharray:"3 5",opacity:.65}}/>)}
      {centres.map(([x,y],i)=><circle key={i} cx={X(x)} cy={Y(y)} r={radius*unit} className={i?s.other:s.line}
        data-solution={d.r2}/>)}
      {(d.slide||d.possible||d.three)&&<path d={bisector(A,B)} className={s.guide} data-bisector="AB"/>}
      {d.three&&<path d={bisector(A,C)} className={s.other} data-bisector="AC"/>}
      {d.pin&&<path d={"M"+at(A)+"H"+X(B[0])+"V"+Y(B[1])} className={s.guide}/>}
      <path d={path(A,B)+(d.three?"L"+at(C)+"Z":"")} className={s.span}/>
      {centres.map((P,i)=><g key={i}>
        {!dragPoint&&<path d={path(A,P)+path(B,P)+(d.three?path(C,P):"")} className={s.axis} style={{opacity:.6}}/>}
        <circle cx={X(P[0])} cy={Y(P[1])} r="6" className={s.dot} data-centre={P.join(",")}/>
      </g>)}
      <circle cx={X(A[0])} cy={Y(A[1])} r="5" className={d.pin?s.dot:s.point}/>
      <rect x={X(B[0])-6} y={Y(B[1])-6} width="12" height="12" className={s.point} data-moving={B.join(",")}/>
      {d.three&&<path d={"M"+at(C)+"m0 -8l8 14h-16Z"} className={s.partner} data-vertex={C.join(",")}/>}
      <text x="220" y="345" textAnchor="middle">{d.note}</text>
      <text x="220" y="382" textAnchor="middle">{mode===2?d.summary:d.prompt}</text>
    </svg>
    <p>{scale}</p>
    {dragPoint?<div>
      <button type="button" onClick={()=>change(1,A[0])}>Match x</button>
      <button type="button" onClick={()=>change(2,A[1])}>Match y</button>
    </div>:<div>
      <button type="button" disabled={d.t===low} onClick={()=>change(1,d.t-1)}>Decrease {adjust}</button>
      <button type="button" disabled={d.t===high} onClick={()=>change(1,d.t+1)}>Increase {adjust}</button>
      {d.slide&&<button type="button" onClick={()=>change(1,-d.t)}>Other side</button>}
      {d.three&&<button type="button" onClick={()=>change(0,values[0]%6+1)}>Next triangle</button>}
    </div>}
    <div>{["Explore","Explain","Check values"].map((l,i)=>
      <button type="button" key={l} aria-pressed={mode===i} onClick={()=>change(values.length-1,i)}>{l}</button>)}</div>
    {mode>0&&d.reason.map((tex,i)=><p key={i}><LessonFormula tex={tex}/></p>)}
    {mode===2&&<p data-count={centres.length}>{d.report}</p>}
  </div>;
}
