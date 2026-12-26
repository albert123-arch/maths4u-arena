import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {onCircle} from "@/lib/public-circles-tools";
import {toDegrees,turnArc} from "@/lib/public-am-radians-tools";
import {lensCases,mixedExperiment,sliceAngles,type AmMixedCircularModel} from "@/lib/public-am-mixed-circular-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Data=ReturnType<typeof mixedExperiment>;
const jade="var(--jade)",copper="var(--copper)";
const heavy={strokeWidth:4};

function Lens({d}:{d:Data}){
  const g=d.lens!;
  const k=d.equal?94/g.r:Math.min(106/Math.max(g.r,g.s),352/(g.r+g.s+g.d));
  const r=k*g.r,t=k*g.s,p=k*g.d,x=k*g.x,h=k*g.h;
  const start=d.equal?139:220+(r-p-t)/2;
  const top=[x,-h],bottom=[x,h];
  // Keep each centre label away from the two moving circles and the common chord.
  function centreLabel(cx:number,side:number){
    const dx=[17,0,31,-16].find(offset=>{
      const a=cx+side*offset,b=offset===0?21:14;
      return Math.min(Math.abs(Math.hypot(a,b)-r),Math.abs(Math.hypot(a-p,b)-t),Math.abs(a-x))>13;
    })??17;
    return {x:cx+side*dx,y:dx===0?28:21};
  }
  const clearance=Math.min(24,12*Math.max(r,t)/h);
  const side=(radius:number,angle:number,to:number[])=>{
    const large=(d.whole?2*Math.PI-angle:angle)>Math.PI;
    return "A"+radius+" "+radius+" 0 "+Number(large)+" "+Number(d.whole)+" "+to;
  };
  const left=side(r,g.a,top),right=side(t,g.b,bottom);
  return <g transform={"translate("+start+" 175)"}>
    <circle r={r} className={s.grid}/><circle cx={p} r={t} className={s.grid}/>
    <path d={"M"+bottom+left+right+"Z"} data-shape={d.whole?"union":"overlap"} fill={jade} fillOpacity=".22"/>
    <path d={"M"+bottom+left} className={s.line} data-lens={g.a} style={heavy}/>
    <path d={"M"+top+right} className={s.span} data-lens={g.b} style={heavy}/>
    <path d={"M"+top+"L"+bottom} className={s.guide}/>
    <path d={"M0 0L"+top+"L"+p+" 0Z"} className={s.axis}/>
    <circle r="4" fill="currentColor"/>
    <circle cx={p} r={d.equal?8:4} fill={copper} data-centres={g.d}/>
    <text {...centreLabel(0,-1)} data-centre="O" textAnchor="middle">O</text>
    <text {...centreLabel(p,1)} data-centre="P" textAnchor="middle">P</text>
    <text x={x} y={-h-clearance} textAnchor="middle">A</text>
    <text x={x} y={h+clearance+13} textAnchor="middle">B</text>
  </g>;
}

function Fixed({d}:{d:Data}){
  const r=10*d.v;
  return <g transform="translate(220 175)">
    <circle r={r} className={s.grid}/>
    {d.feasible?<path d={turnArc(toDegrees(d.angle),r)+"L0 0Z"} data-sector={d.angle}
      fill={jade} fillOpacity=".25" stroke={jade} strokeWidth="3"/>:<g>
      <circle r={r} className={s.other}/>
      <path d="M-12 -12L12 12M-12 12L12 -12" className={s.span}/>
    </g>}
  </g>;
}

function Band({d}:{d:Data}){
  const r=120*d.u/(d.u+d.v),t=toDegrees(d.angle),small=turnArc(t,r),big=turnArc(t,120);
  return <g transform="translate(220 175)">
    <circle r={120} className={s.grid}/>
    <path d={big+"L0 0Z"+small+"L0 0Z"} fill={jade} fillOpacity=".25" fillRule="evenodd"/>
    <path d={"M0 0H"+r+"M0 0L"+onCircle(t,r)} className={s.guide}/>
    <path d={big} className={s.line} data-length={d.u+d.v} style={heavy}/>
    <path d={small} className={s.line} data-length={d.u} style={heavy}/>
    <path d={"M"+r+" 0H120M"+onCircle(t,r)+"L"+onCircle(t,120)} className={s.span} style={heavy}/>
    <circle r="4" fill="currentColor"/>
  </g>;
}

function Tangent({d}:{d:Data}){
  const c=Math.cos(d.angle),q=Math.sin(d.angle),r=Math.min(165,318*c),p=r/c;
  const x=r*c,y=-r*q,A=[x,y],arc=turnArc(toDegrees(d.angle),r);
  const frame="M0 0L"+A+"L"+p+" 0Z";
  const area=d.w===1?frame:arc+"L"+(d.w===0?p:0)+" 0Z";
  return <g transform={"translate("+(220-p/2)+" "+(174-y/2)+")"}>
    <path d={area} data-piece={d.w} fill={d.w===2?copper:jade} fillOpacity=".32"/>
    <path d={"M0 0L"+A+"M0 0H"+r} className={s.guide}/>
    <path d={"M"+A+"L"+p+" 0H"+r} data-straight={d.gap!.op-d.u} className={s.line} style={heavy}/>
    <path d={arc} className={s.span} style={heavy}/>
    <path d={"M"+(x-13*c)+" "+(y+13*q)+"l"+13*q+" "+13*c+"l"+13*c+" "+(-13*q)} className={s.axis}/>
    <circle r="3.5" fill="currentColor"/><circle cx={r} r="4" fill={copper}/>
    <text x="-14" y="7" textAnchor="middle">O</text>
    <text x={x} y={y-13} textAnchor="middle">A</text>
    <text x={r-4} y="26" textAnchor="middle">B</text>
    <text x={p+16} y="7" textAnchor="middle">P</text>
  </g>;
}

function Cut({d}:{d:Data}){
  const k=Math.min(338/d.u,220/d.v),W=k*d.u,H=k*d.v,r=k*d.w;
  const arc="A"+r+" "+r+" 0 0 0 ";
  const corner=arc+(W-r)+" "+H;
  const path="M"+r+" 0H"+W+"V"+(d.z===1?H:H-r)+(d.z===2?corner:"")+"H0V"+r+arc+r+" 0Z";
  return <g transform={"translate("+(220-W/2)+" "+(175-H/2)+")"}>
    <rect width={W} height={H} className={s.guide}/>
    <path d={path} fill={jade} fillOpacity=".2" stroke={jade} strokeWidth="3.5"/>
    <path data-cut={d.w} d={"M0 "+r+arc+r+" 0"} className={s.span} style={heavy}/>
    {d.z===2&&<path data-cut={d.w} d={"M"+W+" "+(H-r)+corner} className={s.span} style={heavy}/>}
    <circle r="3" fill="currentColor"/>
    {d.z===2&&<circle cx={W} cy={H} r="3" fill="currentColor"/>}
  </g>;
}

export default function AmMixedCircularLab({model,values,change}:ActivityProps<AmMixedCircularModel>){
  const d=mixedExperiment(model,values);
  function drag(e:PointerEvent<SVGSVGElement>){
    const matrix=e.currentTarget.getScreenCTM();
    if(!matrix)return;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
    if(Math.abs(p.y-175)<90)change(1,Math.max(4,Math.min(18,Math.round((p.x-139)*10/94))));
  }
  const index=d.fixed||d.equal||d.band?1:2;
  const low=d.fixed?3:d.equal?4:d.band?1:2;
  const high=d.fixed?12:d.equal?18:d.band?12:7;
  const what=d.equal?"distance":d.band?"difference":"radius";
  const label=d.header+". "+d.note+". "+(d.mode===2?d.report:d.question);
  const summary=d.fixed&&!d.feasible?"No sector fits":d.fixed||d.band?"Angle · "+d.answer+" rad":
    "Area ≈ "+d.answer.split(",")[0]+" cm² · P ≈ "+d.answer.split(",")[1]+" cm";
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 440 416" aria-label={label}
      style={d.equal?{touchAction:"none",cursor:"ew-resize"}:undefined}
      onPointerDown={d.equal?e=>{e.currentTarget.setPointerCapture(e.pointerId);drag(e)}:undefined}
      onPointerMove={d.equal?e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))drag(e)}:undefined}>
      <text x="220" y="27" textAnchor="middle">{d.header}</text>
      {d.lens?<Lens d={d}/>:d.fixed?<Fixed d={d}/>:d.band?<Band d={d}/>:d.slice?<Tangent d={d}/>:<Cut d={d}/>}
      <text x="220" y="335" textAnchor="middle">{d.unequal?"Card "+d.u+" · "+(d.whole?"Union":"Overlap"):d.note}</text>
      <text x="220" y="386" textAnchor="middle">{d.mode===2?summary:d.question}</text>
    </svg>
    {!d.unequal&&!d.slice&&<div>
      <button type="button" disabled={values[index]===low} onClick={()=>change(index,values[index]-1)}>Decrease {what}</button>
      <button type="button" disabled={values[index]===high} onClick={()=>change(index,values[index]+1)}>Increase {what}</button>
      {d.corner&&<button type="button" onClick={()=>change(3,3-d.z)}>{d.z===1?"Cut both corners":"Restore one corner"}</button>}
    </div>}
    {d.lens&&<div>
      <button type="button" onClick={()=>change(d.equal?2:1,d.whole?0:1)}>{d.whole?"Show overlap":"Show union"}</button>
      {d.unequal&&<button type="button" onClick={()=>change(0,d.u%lensCases.length+1)}>Next card</button>}
    </div>}
    {d.slice&&<div>
      {["Gap","Triangle","Sector"].map((l,i)=><button type="button" key={l} aria-pressed={d.w===i} onClick={()=>change(2,i)}>{l}</button>)}
      <button type="button" onClick={()=>change(1,d.v%sliceAngles.length+1)}>Next angle</button>
    </div>}
    <div>{["Explore","Explain","Check values"].map((l,i)=>
      <button key={l} type="button" aria-pressed={d.mode===i} onClick={()=>change(values.length-1,i)}>{l}</button>)}</div>
    {d.mode>0&&d.reason.map((tex,i)=><p key={i}><LessonFormula tex={tex}/></p>)}
    {d.mode===2&&<p data-mixed-result={d.answer}>{d.report}</p>}
  </div>;
}
