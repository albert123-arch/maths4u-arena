import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {closestRim,tangentTrial,trialDirections,type AmCircleTangentsModel} from "@/lib/public-am-circle-tangents-tools";
import {coordinateGrid,CoordinateGrid} from "./am-coordinate-grid";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Point=[number,number];

export default function AmCircleTangentsLab({model,values,change}:ActivityProps<AmCircleTangentsModel>){
  const d=tangentTrial(model,values),{O,P,Q,E,M,mode}=d;
  const grid=coordinateGrid(d.outside?11:10),{X,Y,top,right,unit}=grid;
  const at=([x,y]:Point)=>[X(x),Y(y)];
  const path=(A:Point,B:Point)=>"M"+at(A)+"L"+at(B);
  function line([x,y]:Point,dx:number,dy:number){
    function end(sign:number):Point{
      const u=sign*dx,v=sign*dy;
      const t=Math.min(u?(Math.sign(u)*right-x)/u:Infinity,v?(Math.sign(v)*top-y)/v:Infinity);
      return [x+t*u,y+t*v];
    }
    return path(end(-1),end(1));
  }
  function rightAngle([x,y]:Point){
    const u=x-O[0],v=y-O[1],step=.78/Math.hypot(u,v);
    const direction=d.outside?(E[0]-x)*(-v)+(E[1]-y)*u>=0?1:-1:1;
    const h=-direction*v*step,k=direction*u*step;
    return "M"+at([x-u*step,y-v*step])+"L"+at([x-u*step+h,y-v*step+k])+"L"+at([x+h,y+k]);
  }
  const contacts=d.outside?d.contacts:d.parallel?(values[2]===0?[P]:values[2]===1?[Q]:[P,Q]):[d.foot?M:P];
  const dragPoint=d.turn||d.outside;
  function drag(e:PointerEvent<SVGSVGElement>){
    const matrix=e.currentTarget.getScreenCTM();
    if(!matrix)return;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
    const dx=(p.x-X(O[0]))/unit,dy=(Y(O[1])-p.y)/unit;
    if(d.outside)change(2,Math.max(-11,Math.min(11,Math.round(dx))));
    else if(Math.hypot(dx,dy)>.3)change(1,closestRim(dx,dy));
  }
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 440 406" aria-label={d.header+". "+d.note+". "+(mode===2?d.report:d.question)}
      style={dragPoint?{touchAction:"none",cursor:d.outside?"ew-resize":"grab"}:undefined}
      onPointerDown={dragPoint?e=>{e.currentTarget.setPointerCapture(e.pointerId);drag(e)}:undefined}
      onPointerMove={dragPoint?e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))drag(e)}:undefined}>
      <text x="220" y="30" textAnchor="middle">{d.header}</text>
      <CoordinateGrid grid={grid}/>
      <circle cx={X(O[0])} cy={Y(O[1])} r={d.r*unit} className={s.line}/>
      {d.outside&&<path d={path(O,E)} className={s.guide}/>}
      {d.parallel&&<path d={path(P,Q)} className={s.guide}/>}
      {contacts.map((p,i)=>{
        const dx=d.test?d.dx:O[1]-p[1],dy=d.test?d.dy:p[0]-O[0];
        return <g key={i}>
          <path d={line(p,dx,dy)} className={i?s.other:s.span} data-through={p.join(",")}/>
          <path d={path(O,p)} className={s.axis}/>
          {!d.dot&&<path className={s.axis} d={rightAngle(p)} data-normal="true"/>}
          {!d.foot&&<circle cx={X(p[0])} cy={Y(p[1])} r={d.turn?7:5} className={s.point}/>}
        </g>;
      })}
      {d.test&&d.dot!==0&&<circle cx={X(d.next[0])} cy={Y(d.next[1])} className={s.dot} r="5" data-extra="true"/>}
      <circle cx={X(O[0])} cy={Y(O[1])} r="4" className={s.dot}/>
      {(d.foot||d.outside)&&<rect x={X(d.foot?M[0]:E[0])-5} y={Y(d.foot?M[1]:E[1])-5}
        width="10" height="10" className={s.point} data-marker={d.foot?"M":"E"}/>}
      <text x="220" y="345" textAnchor="middle">{d.note}</text>
      <text x="220" y="384" textAnchor="middle">{mode===2?d.summary:d.question}</text>
    </svg>
    {d.turn&&<div>
      <button type="button" onClick={()=>change(1,(values[1]+1)%12)}>Next mark</button>
      <button type="button" onClick={()=>change(1,(values[1]+3)%12)}>Quarter turn</button>
    </div>}
    {d.test&&<div>
      <button type="button" onClick={()=>change(2,(values[2]+1)%trialDirections.length)}>Try next line</button>
      <button type="button" onClick={()=>change(2,d.exact)}>Make perpendicular</button>
    </div>}
    {d.parallel&&<div>{["At P","At Q","Show pair"].map((l,i)=>
      <button key={l} type="button" aria-pressed={values[2]===i} onClick={()=>change(2,i)}>{l}</button>)}</div>}
    {d.foot&&<div>{["Move in","Touch","Move out"].map((l,i)=>
      <button key={l} type="button" onClick={()=>change(2,i-1)}>{l}</button>)}</div>}
    {d.outside&&<div>{["Inside","On circle","Outside"].map((l,i)=>
      <button key={l} type="button" onClick={()=>change(2,d.r+i-1)}>{l}</button>)}</div>}
    <div>{["Explore","Explain","Check values"].map((l,i)=>
      <button type="button" key={l} aria-pressed={mode===i} onClick={()=>change(values.length-1,i)}>{l}</button>)}</div>
    {mode>0&&d.reason.map((tex,i)=><p key={i}><LessonFormula tex={tex}/></p>)}
    {mode===2&&<p data-tangent-report="true">{d.report}</p>}
  </div>;
}
