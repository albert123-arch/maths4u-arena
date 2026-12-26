import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {sectionTrial,type AmLineCircleModel} from "@/lib/public-am-line-circle-tools";
import {coordinateGrid,CoordinateGrid} from "./am-coordinate-grid";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Data=ReturnType<typeof sectionTrial>;

function RootGraph({d}:{d:Data}){
  // f(x) = A(x−t)² + f(t). Draw an exact quadratic Bezier arc with the same vertex.
  const min=-d.delta/(4*d.A),rise=Math.max(Math.abs(min),d.s)*1.6,half=Math.sqrt(rise/d.A);
  const scale=109/(rise+Math.max(min,0)),zero=124+scale*Math.min(0,min);
  const y=(v:number)=>zero-v*scale;
  return <g transform="translate(0 367)" data-roots={d.count}>
    <path className={s.axis} d={"M36 "+zero+"H403"}/>
    <path className={s.grid} d="M220 8V133"/>
    <text x="416" y={zero+6}>x</text>
    <path className={s.line} d={"M45 "+y(min+rise)+"Q220 "+y(min-rise)+" 395 "+y(min+rise)}/>
    <circle cx="220" cy={y(min)} r="4" className={s.dot}/>
    {d.points.map(([x],i)=><circle key={i} cx={220+175*(x-d.t)/half} cy={zero} r="6" className={s.point}/>)}
    <text x="220" y="158" textAnchor="middle">Substituted quadratic · minimum at x ≈ {Number(d.t.toFixed(2))}</text>
  </g>;
}

export default function AmLineCircleLab({model,values,change}:ActivityProps<AmLineCircleModel>){
  const d=sectionTrial(model,values);
  const grid=coordinateGrid(10),{X,Y,unit,right,top}=grid;
  const {vertical,k,m,points,a,b,mode}=d;
  const limits=m?[(-top-k)/m,(top-k)/m]:[-right,right];
  const x1=Math.max(-right,Math.min(...limits)),x2=Math.min(right,Math.max(...limits));
  const line=vertical?"M"+X(k)+" "+Y(top)+"V"+Y(-top):
    "M"+X(x1)+" "+Y(m*x1+k)+"L"+X(x2)+" "+Y(m*x2+k);
  const [fx,fy]=d.foot;
  const intro=d.label+" · "+d.line;
  const movable=d.axis||(!d.moving&&!d.meet);
  function drag(e:PointerEvent<SVGSVGElement>){
    const matrix=e.currentTarget.getScreenCTM();
    if(!matrix)return;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
    const x=(p.x-X(0))/unit,y=(Y(0)-p.y)/unit;
    change(2,Math.max(-8,Math.min(8,Math.round(vertical?x:y-m*x))));
  }
  return <div className={s.lab}>
    <svg role="img" viewBox={"0 0 440 "+(d.meet?545:370)} aria-label={intro+". "+(mode===2?d.report:d.question)}
      style={movable?{touchAction:"none",cursor:vertical?"ew-resize":"ns-resize"}:undefined}
      onPointerDown={movable?e=>{e.currentTarget.setPointerCapture(e.pointerId);drag(e)}:undefined}
      onPointerMove={movable?e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))drag(e)}:undefined}>
      <text x="220" y="29" textAnchor="middle">{intro}</text>
      <CoordinateGrid grid={grid}/>
      <circle cx={X(a)} cy={Y(b)} r={unit*Math.sqrt(d.s)} className={s.line}/>
      <path d={line} className={s.span} data-intercept={k}/>
      {d.count===2&&<line x1={X(points[0][0])} y1={Y(points[0][1])} x2={X(points[1][0])} y2={Y(points[1][1])}
        className={s.span} style={{strokeWidth:5}} data-chord={d.length}/>}
      {d.footMode&&<>
        <line x1={X(a)} y1={Y(b)} x2={X(fx)} y2={Y(fy)} className={s.guide}/>
        {d.count===2&&<line x1={X(a)} y1={Y(b)} x2={X(points[0][0])} y2={Y(points[0][1])} className={s.axis}/>}
        <rect x={X(fx)-7} y={Y(fy)-7} width="14" height="14" fill="var(--page)" stroke="currentColor" strokeWidth="2" data-foot={d.foot.join(",")}/>
      </>}
      <circle cx={X(a)} cy={Y(b)} r="4" className={s.dot}/>
      {points.map(([x,y],i)=><circle key={i} cx={X(x)} cy={Y(y)} r="5.8" className={s.point} data-meeting={[x,y].join(",")}/>)}
      <text x="220" y="350" textAnchor="middle">{mode===2?d.summary:d.question}</text>
      {d.meet&&<RootGraph d={d}/>}
    </svg>
    {d.moving?<div>
      <button type="button" onClick={()=>change(1,d.lower)}>Lower tangent</button>
      <button type="button" onClick={()=>change(1,d.central)}>Through centre</button>
      <button type="button" onClick={()=>change(1,d.upper)}>Upper tangent</button>
    </div>:<div>
      <button type="button" disabled={k===-8} onClick={()=>change(2,k-1)}>Decrease constant</button>
      <button type="button" disabled={k===8} onClick={()=>change(2,k+1)}>Increase constant</button>
      {d.axis&&<button type="button" onClick={()=>change(1,vertical?0:1)}>{vertical?"Horizontal":"Vertical"}</button>}
    </div>}
    <div>{["Explore","Explain","Check values"].map((l,i)=>
      <button type="button" key={l} aria-pressed={mode===i} onClick={()=>change(values.length-1,i)}>{l}</button>)}</div>
    {mode>0&&d.reason.map((tex,i)=><p key={i}><LessonFormula tex={tex}/></p>)}
    {mode===2&&<p data-cut-count={d.count}>{d.report}</p>}
  </div>;
}
