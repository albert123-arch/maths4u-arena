import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {levelPairs,obliquePairs,pairTrial,type AmTwoCirclesModel} from "@/lib/public-am-two-circles-tools";
import {coordinateGrid,CoordinateGrid} from "./am-coordinate-grid";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Point=[number,number];
export default function AmTwoCirclesLab({model,values,change}:ActivityProps<AmTwoCirclesModel>){
  const d=pairTrial(model,values),{a,b,c,r,s:radius,mode,points,mid}=d;
  const A:Point=[a,b],B:Point=[c,d.d];
  const height=([x,y]:Point,t:number)=>Math.max(Math.abs(y)+t,(Math.abs(x)+t)/1.5);
  const grid=coordinateGrid(d.meet?10:Math.max(height(A,r),height(B,radius))+1);
  const {X,Y,unit,top,right}=grid;
  const at=([x,y]:Point)=>[X(x),Y(y)];
  const segment=(p:Point,q:Point)=>"M"+at(p)+"L"+at(q);
  function end(sign:number):Point{
    const [x,y]=mid,u=sign*d.V,v=-sign*d.U;
    const t=Math.min(u?(Math.sign(u)*right-x)/u:Infinity,v?(Math.sign(v)*top-y)/v:Infinity);
    return [x+t*u,y+t*v];
  }
  function drag(e:PointerEvent<SVGSVGElement>){
    const matrix=e.currentTarget.getScreenCTM();
    if(!matrix)return;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
    change(2,Math.max(0,Math.min(13,Math.round((p.x-X(a))/unit))));
  }
  const algebra=d.slope||d.level||d.subtract;
  const showLine=algebra&&mode>0;
  const count=d.level?levelPairs.length:d.slope?obliquePairs.length:levelPairs.length+obliquePairs.length;
  const label=d.header+". "+d.note+". "+(mode===2?d.report:d.prompt);
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 440 404" aria-label={label}
      style={d.meet?{touchAction:"none",cursor:"ew-resize"}:undefined}
      onPointerDown={d.meet?e=>{e.currentTarget.setPointerCapture(e.pointerId);drag(e)}:undefined}
      onPointerMove={d.meet?e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))drag(e)}:undefined}>
      <text x="220" y="28" textAnchor="middle">{d.header}</text>
      <CoordinateGrid grid={grid}/>
      <circle cx={X(a)} cy={Y(b)} r={unit*r} className={s.line}/>
      <circle cx={X(c)} cy={Y(d.d)} r={unit*radius} className={s.other}/>
      <path d={segment(A,B)} className={s.axis} style={{opacity:.65}}/>
      {showLine&&<path d={segment(end(-1),end(1))} className={s.guide} data-difference={d.line}/>}
      {points.length===2&&<path d={segment(points[0],points[1])} data-chord-squared={d.chord2}
        className={s.axis} style={{strokeWidth:3.5}}/>}
      {d.level&&points.length===2&&mode>0&&<>
        <path d={segment(A,mid)+segment(A,points[0])} className={s.span}/>
        <rect x={X(mid[0])-4} y={Y(mid[1])-4} width="8" height="8" className={s.dot} data-midpoint={mid.join(",")}/>
      </>}
      {d.slope&&values[1]===1&&points.map((p,i)=><g key={i}>
        <path d={segment(p,[p[0],0])} className={s.guide} data-projection={p[0]}/>
        <circle cx={X(p[0])} cy={Y(0)} r="4" className={s.dot}/>
      </g>)}
      <circle cx={X(a)} cy={Y(b)} r="5" className={s.dot}/>
      <rect x={X(c)-6} y={Y(d.d)-6} width="12" height="12" className={s.point} data-separation={d.distance}/>
      {points.map((p,i)=><circle key={i} className={s.dot} cx={X(p[0])} cy={Y(p[1])} r="6" data-meet={p.join(",")}/>)}
      <text x="220" y="345" textAnchor="middle">{d.note}</text>
      <text x="220" y="383" textAnchor="middle">{mode===2?d.answer:d.prompt}</text>
    </svg>
    {algebra&&<div>
      <p>{d.first}</p><p>{d.second}</p>
      <button type="button" onClick={()=>change(0,values[0]%count+1)}>Next pair</button>
      {d.subtract&&<button type="button" onClick={()=>change(1,values[1]%3+1)}>Rescale second</button>}
      {d.level&&<button type="button" onClick={()=>change(1,0)}>Original radii</button>}
      {d.slope&&<button type="button" onClick={()=>change(1,1-values[1])}>{values[1]?"Hide projections":"Project onto x"}</button>}
    </div>}
    {d.meet&&<div>
      <button type="button" onClick={()=>change(2,Math.abs(r-radius))}>Difference</button>
      <button type="button" onClick={()=>change(2,r+radius)}>Sum</button>
      <button type="button" onClick={()=>change(2,0)}>Same centre</button>
    </div>}
    {d.limits&&<div>
      <button type="button" disabled={radius===1} onClick={()=>change(2,radius-1)}>Shrink second</button>
      <button type="button" disabled={radius===7} onClick={()=>change(2,radius+1)}>Grow second</button>
    </div>}
    <div>{["Explore","Explain","Check values"].map((l,i)=>
      <button type="button" key={l} aria-pressed={mode===i} onClick={()=>change(values.length-1,i)}>{l}</button>)}</div>
    {mode>0&&d.reason.map((tex,i)=><p key={i}><LessonFormula tex={tex}/></p>)}
    {mode===2&&<p data-meeting-kind={d.kind}>{d.report}</p>}
  </div>;
}
