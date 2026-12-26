import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {onCircle} from "@/lib/public-circles-tools";
import {radianExperiment,turnArc,turnCards,piMultiple,toDegrees,type AmRadiansModel} from "@/lib/public-am-radians-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Data=ReturnType<typeof radianExperiment>;
const jade="var(--jade)",copper="var(--copper)";
const ray=(a:number,r:number)=>"M0 0L"+onCircle(a,r);

function RadiusStrip({d}:{d:Data}){
  const scale=14,r=d.u*scale;
  return <g>
    <text x="220" y="26" textAnchor="middle">Radius {d.u} cm · arc {d.v} cm</text>
    <g transform="translate(220 160)">
      <circle r={r} className={s.grid}/>
      <path d={ray(0,r)} className={s.line}/>
      <path d={ray(d.deg,r)} className={s.axis}/>
      <path data-radians={d.rad} d={turnArc(d.deg,r)} className={s.span} style={{strokeWidth:6}}/>
      {Array.from({length:Math.floor(d.rad)},(_,i)=>
        <circle key={i} data-mark={i+1} cx={onCircle(toDegrees(i+1),r)[0]} cy={onCircle(toDegrees(i+1),r)[1]} r="4" fill="currentColor"/>)}
      <circle r="4" fill="currentColor"/>
    </g>
    <text x="220" y="305" textAnchor="middle">Straightened arc · ticks one radius apart</text>
    <path d="M94 330H346" className={s.grid}/>
    <path data-length={d.v} d={"M94 330h"+scale*d.v} className={s.span} style={{strokeWidth:6}}/>
    {Array.from({length:1+Math.floor(18/d.u)},(_,i)=>
      <path key={i} className={s.axis} d={"M"+(94+scale*d.u*i)+" 320v20"}/>)}
    <text x="54" y="359" textAnchor="middle">Radius</text>
    <path d={"M94 353h"+scale*d.u} className={s.line}/>
    <text x="220" y="388" textAnchor="middle">{d.mode===2?"Angle · "+d.answer+" rad":"How many radius lengths?"}</text>
  </g>;
}

function Dial({d}:{d:Data}){
  const trial=d.trial;
  const heading=d.estimate?"Outer arc · "+d.rad+" rad":d.match?"Match "+d.input:d.input;
  const note=d.estimate?"Trial · "+d.v+"°":d.match?trial===null?"Select a card below":d.correct?"The arcs match":"Try another card":"Drag the endpoint or use the buttons";
  return <g>
    <text x="220" y="28" textAnchor="middle">{heading}</text>
    <g transform="translate(220 174)">
      <circle r="112" className={s.grid}/>
      {Array.from({length:24},(_,i)=>
        <path key={i} d={"M"+onCircle(i*15,118)+"L"+onCircle(i*15,i%6===0?130:123)} className={i%6===0?s.axis:s.grid}/>)}
      <path className={s.grid} d="M-112 0H112M0 -112V112"/>
      <path d={ray(0,112)} className={s.axis}/>
      <path d={turnArc(d.deg,112)} data-degrees={d.deg} className={s.line} style={{strokeWidth:6}}/>
      <path d={ray(d.deg,112)} className={s.line}/>
      {trial!==null&&<g>
        <path data-trial={trial} d={turnArc(trial,86)} className={s.span} style={{strokeWidth:5}}/>
        <path d={ray(trial,86)} className={s.other}/>
      </g>}
      <circle r="4" fill="currentColor"/>
      <circle cx={onCircle(d.deg,112)[0]} cy={onCircle(d.deg,112)[1]} r="8" fill={jade}/>
      {trial!==null&&<circle cx={onCircle(trial,86)[0]} cy={onCircle(trial,86)[1]} r="7" fill={copper}/>}
    </g>
    <text x="220" y="335" textAnchor="middle">{note}</text>
    <text x="220" y="375" textAnchor="middle">{d.mode===2?d.estimate?"Nearest degree · "+d.answer+"°":d.report:
      d.turn?"Find the other measure":d.estimate?"Move the inner arc":"Compare both turns"}</text>
  </g>;
}

function Partition({d}:{d:Data}){
  return <g>
    <text x="220" y="29" textAnchor="middle">Known sector · {d.u}°</text>
    <g transform="translate(220 173)">
      <path data-known={d.u} d={turnArc(d.u,121)+"L0 0Z"} fill={copper} fillOpacity=".32" stroke={copper} strokeWidth="2"/>
      {Array.from({length:d.v},(_,i)=>
        <path key={i} data-piece={d.each} transform={"rotate("+(-d.u-i*d.each)+")"} d={turnArc(d.each,121)+"L0 0Z"}
          fill={jade} fillOpacity={i%2 ? .12 : .32} stroke={jade} strokeWidth="1.75"/>)}
      <circle r="4" fill="currentColor"/>
    </g>
    <text x="220" y="331" textAnchor="middle">{d.v===1?"One remaining sector":d.v+" equal remaining sectors"}</text>
    <text x="220" y="371" textAnchor="middle">{d.mode===2?"Each · "+d.share.label+" rad":d.mode?"Remaining angle · "+d.remaining+"°":"Find one remaining angle"}</text>
  </g>;
}

export default function AmRadiansLab({model,values,change}:ActivityProps<AmRadiansModel>){
  const d=radianExperiment(model,values);
  const interactive=d.turn||d.estimate;
  function drag(e:PointerEvent<SVGSVGElement>){
    const matrix=e.currentTarget.getScreenCTM();
    if(!matrix)return;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
    const x=p.x-220,y=174-p.y;
    if(Math.hypot(x,y)<30)return;
    const step=d.turn?5:1;
    let degrees=toDegrees(Math.atan2(y,x));
    if(degrees<0||degrees===0&&(d.turn?d.u:d.v)>180)degrees+=360;
    change(d.turn?0:1,step*Math.round(degrees/step));
  }
  const index=d.turn?0:1,step=d.turn?5:1;
  const min=d.arc||d.split?1:0,max=d.arc?18:d.split?8:360;
  const label=d.arc?"Arc "+d.v+" cm on a radius of "+d.u+" cm":d.split?"Known sector "+d.u+" degrees, "+d.v+(d.v===1?" remaining part":" remaining parts"):
    d.estimate?"Compare "+d.rad+(d.rad===1?" radian":" radians")+" with "+d.v+(d.v===1?" degree":" degrees"):"Angle "+d.input;
  return <div className={s.lab}>
    <svg viewBox="0 0 440 410" role="img" aria-label={label+(d.mode===2?". "+d.report:"")}
      style={interactive?{touchAction:"none",cursor:"crosshair"}:undefined}
      onPointerDown={interactive?e=>{e.currentTarget.setPointerCapture(e.pointerId);drag(e)}:undefined}
      onPointerMove={interactive?e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))drag(e)}:undefined}>
      {d.arc?<RadiusStrip d={d}/>:d.split?<Partition d={d}/>:<Dial d={d}/>}
    </svg>
    {d.match?<div>
      {d.cards.map((a,i)=><button type="button" key={a} data-card={i+1} aria-pressed={d.v===i+1}
        aria-label={"Card "+(i+1)+" · "+(d.reverse?a+" degrees":piMultiple(a).label+" radians")}
        onClick={()=>change(1,d.v===i+1?0:i+1)}>
        <LessonFormula tex={d.reverse?a+"^\\circ":piMultiple(a).tex}/>
      </button>)}
    </div>:<div>
      <button type="button" disabled={values[index]===min} onClick={()=>change(index,values[index]-step)}>
        {d.arc?"Shorten arc":d.split?"Fewer parts":d.estimate?"Lower estimate":"Back 5°"}</button>
      <button type="button" disabled={values[index]===max} onClick={()=>change(index,values[index]+step)}>
        {d.arc?"Lengthen arc":d.split?"More parts":d.estimate?"Raise estimate":"Forward 5°"}</button>
      {d.arc&&<button type="button" onClick={()=>change(1,d.u)}>Match radius</button>}
      {d.turn&&<button type="button" onClick={()=>change(0,d.u===360?0:360)}>{d.u===360?"Zero turn":"Full turn"}</button>}
      {d.split&&<button type="button" onClick={()=>change(0,d.u===300?15:d.u+15)}>Change sector</button>}
    </div>}
    {(d.turn||d.match)&&<div>
      <button type="button" onClick={()=>change(d.match?2:1,d.reverse?0:1)}>Swap units</button>
      {d.match&&<button type="button" onClick={()=>change(0,d.u%turnCards.length+1)}>Next round</button>}
    </div>}
    <div>{["Explore","Explain","Check angle"].map((l,i)=>
      <button key={l} type="button" aria-pressed={d.mode===i} onClick={()=>change(values.length-1,i)}>{l}</button>)}</div>
    {d.mode>0&&d.reason.map((tex,i)=><p key={i}><LessonFormula tex={tex}/></p>)}
    {d.mode===2&&<p data-angle-result={d.answer}>{d.report}</p>}
  </div>;
}
