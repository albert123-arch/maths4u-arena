import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {chordCards,chordExperiment,chordLayers,chordMark,chordTurns,type AmChordsAndSegmentsModel} from "@/lib/public-am-chords-and-segments-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Data=ReturnType<typeof chordExperiment>;
const jade="var(--jade)",copper="var(--copper)";
const R=116;

function ChordFigure({d}:{d:Data}){
  const a=d.angle/2,x=R*Math.sin(a),y=d.diameter?0:-R*Math.cos(a);
  const left=[-x,y],right=[x,y],folded=d.right&&d.w===1;
  const arc="M"+left+"A116 116 0 "+(d.longer?"1 0 ":"0 1 ")+right;
  const triangle="M0 0L"+left+"L"+right+"Z";
  const half=d.right||d.direct;
  const showRays=half||d.layers||d.compare;
  const chord="M"+left+"L"+right;
  return <g transform="translate(220 179)">
    <circle r={R} className={s.grid}/>
    {half?<g>
      <path d={"M0 0L"+left+"H0Z"} fill={jade} fillOpacity=".3"/>
      <path data-folded={folded} d={"M0 0L"+right+"H0Z"} fill={copper} fillOpacity=".35" transform={folded?"scale(-1 1)":undefined}/>
      {y<0&&<path d={"M0 0V"+y} className={s.axis}/>}
      {y<=-14&&<path d={"M-10 "+y+"v10h10"} className={s.axis}/>}
      {y<=-20&&<path d={"M"+(-x/2)+" "+(y-5)+"v10M"+x/2+" "+(y-5)+"v10"} className={s.axis}/>}
      {d.direct&&!d.diameter&&<path d={"M0 -30A30 30 0 0 0 "+(-30*Math.sin(a))+" "+(-30*Math.cos(a))} className={s.span}/>}
    </g>:<path data-region={d.layers?chordLayers[d.w]:d.part}
      d={d.layers&&d.w===1?triangle:d.layers&&d.w===0?arc+"L0 0Z":arc+"Z"}
      fill={d.layers&&d.w===1?copper:jade} fillOpacity=".3"/>}
    {showRays&&<path d={"M"+left+"L0 0L"+right} className={half||d.layers&&d.w!==2?s.axis:s.guide}/>}
    {!d.right&&<path data-curve={d.longer?"other":"short"} d={arc} className={d.layers&&d.w===1?s.grid:s.line}/>}
    <path data-chord={d.chord} d={chord} className={d.layers&&d.w===0?s.guide:s.span} style={{strokeWidth:d.border?5:3}}/>
    <circle r="3.5" fill="currentColor"/>
    <text x="0" y="24" textAnchor="middle">{d.diameter&&half?"O = M":"O"}</text>
    {half&&y<=-26&&<text x="0" data-midpoint="" y={y<-85?-124:y-13} textAnchor="middle">M</text>}
    {[-1,1].map(sign=><g key={sign}>
      <circle cx={sign*x} cy={y} r={d.right?4:7} fill={copper}/>
      <text x={sign*(x+19)} y={y+5} textAnchor="middle">{sign<0?"A":"B"}</text>
    </g>)}
  </g>;
}

function Border({d}:{d:Data}){
  const scale=350/(2*Math.PI*d.r),arc=scale*d.arc,chord=scale*d.chord;
  return <g>
    <path d="M45 322H395" className={s.grid}/>
    <path data-strip="arc" d={"M45 322h"+arc} className={s.line} style={{strokeWidth:7}}/>
    <path data-strip="chord" d={"M"+(45+arc)+" 322h"+chord} className={s.span} style={{strokeWidth:7}}/>
    <text x="220" y="356" textAnchor="middle">Arc followed by chord</text>
  </g>;
}

export default function AmChordsAndSegmentsLab({model,values,change}:ActivityProps<AmChordsAndSegmentsModel>){
  const d=chordExperiment(model,values);
  function drag(e:PointerEvent<SVGSVGElement>){
    const matrix=e.currentTarget.getScreenCTM();
    if(!matrix)return;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
    const x=p.x-220,y=179-p.y;
    if(Math.hypot(x,y)<35||p.y>294)return;
    change(1,chordMark(2*Math.atan2(Math.abs(x),Math.max(0,y))));
  }
  const caption=d.right?"Card "+d.u+(d.w?" · Halves folded together":" · M is the midpoint of AB"):d.layers?chordLayers[d.w]:
    d.compare?d.part:d.diameter?"AB passes through the centre":"Each half-angle is measured at O";
  const result=d.right?["AB","OM","OA"][d.v]+" = "+d.answer+" cm":
    (d.direct?"Chord":d.border?"Perimeter":"Area")+" ≈ "+d.answer+(d.direct||d.border?" cm":" cm²");
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 440 430" data-radians={d.angle}
      aria-label={d.header+". "+(d.border?(d.mode===2?d.part+". ":""):caption+". ")+(d.mode===2?d.report:d.prompt)}
      style={d.right?undefined:{touchAction:"none",cursor:"crosshair"}}
      onPointerDown={d.right?undefined:e=>{e.currentTarget.setPointerCapture(e.pointerId);drag(e)}}
      onPointerMove={d.right?undefined:e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))drag(e)}}>
      <text x="220" y="29" textAnchor="middle">{d.header}</text>
      <ChordFigure d={d}/>
      {d.border?<Border d={d}/>:<text x="220" y="344" textAnchor="middle">{caption}</text>}
      <text x="220" y="398" textAnchor="middle">{d.mode===2?result:d.prompt}</text>
    </svg>
    {d.right?<div>
      <button type="button" onClick={()=>change(2,1-d.w)}>{d.w?"Unfold":"Fold halves"}</button>
      <button type="button" onClick={()=>change(1,(d.v+1)%3)}>Swap unknown</button>
      <button type="button" onClick={()=>change(0,d.u%chordCards.length+1)}>Next card</button>
    </div>:<div>
      <button type="button" disabled={d.v===1} onClick={()=>change(1,d.v-1)}>Smaller angle</button>
      <button type="button" disabled={d.diameter} onClick={()=>change(1,d.v+1)}>Larger angle</button>
      <button type="button" onClick={()=>change(1,chordMark(Math.PI/2))}>Right angle</button>
      <button type="button" onClick={()=>change(1,chordTurns.length)}>Diameter</button>
    </div>}
    {d.layers&&<div>{chordLayers.map((label,i)=>
      <button key={label} type="button" aria-pressed={d.w===i} onClick={()=>change(2,i)}>{label}</button>)}</div>}
    {(d.border||d.compare)&&<div>
      <button type="button" onClick={()=>change(2,1-d.w)}>Other side</button>
    </div>}
    <div>{["Explore","Explain","Check figure"].map((l,i)=>
      <button key={l} type="button" aria-pressed={d.mode===i} onClick={()=>change(values.length-1,i)}>{l}</button>)}</div>
    {d.mode>0&&d.reason.map((tex,i)=><p key={i}><LessonFormula tex={tex}/></p>)}
    {d.mode===2&&<p data-chord-result={d.answer}>{d.report}</p>}
  </div>;
}
