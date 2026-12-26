import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {onCircle} from "@/lib/public-circles-tools";
import {turnArc,toDegrees} from "@/lib/public-am-radians-tools";
import {arcExperiment,arcPairs,edgeParts,type AmArcLengthsModel} from "@/lib/public-am-arc-lengths-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Data=ReturnType<typeof arcExperiment>;
const jade="var(--jade)",copper="var(--copper)";
const ray=(deg:number,r:number)=>"M0 0L"+onCircle(deg,r);

function Sector({d,toggle}:{d:Data;toggle:(i:number)=>void}){
  const radius=d.tape?60:116,arc=turnArc(d.deg,radius);
  const end=onCircle(d.deg,radius);
  const sides=[ray(0,radius),ray(d.deg,radius)];
  const length=d.fraction?d.deg:radius*d.angle;
  const border=[arc,...sides,"M"+radius+" 0L"+end];
  const both=d.knownP;
  return <g>
    <g transform="translate(220 170)">
      <circle r={radius} className={s.grid}/>
      <path d={arc+"L0 0Z"} fill={jade} fillOpacity=".17"/>
      {d.walk?border.map((path,i)=>{
        const selected=!!(d.mask&(1<<i));
        return <path key={i} d={path} data-edge={i} data-chosen={selected}
          className={selected?s.span:i===3?s.guide:s.axis} style={{strokeWidth:selected?6:2,cursor:"pointer"}}
          onClick={()=>toggle(i)}/>;
      }):<>
        {sides.map((path,i)=><path key={i} d={path} className={both?s.span:s.axis} style={{strokeWidth:both?5:2}}/>)}
        <path d={arc} className={s.span} style={{strokeWidth:6}}/>
      </>}
      {d.tape&&Array.from({length:Math.floor(d.angle)},(_,i)=>{
        const [x,y]=onCircle(toDegrees(i+1),radius);
        return <circle cx={x} cy={y} r="4" key={i} fill="currentColor"/>;
      })}
      <circle r="4" fill="currentColor"/>
      {(d.fraction||d.tape)&&<circle cx={end[0]} cy={end[1]} r="8" fill={copper}/>}
    </g>
    {d.tape&&<>
      <text x="220" y="268" textAnchor="middle">One interval = {d.r} cm</text>
      <text x="220" y="300" textAnchor="middle">Straightened arc</text>
    </>}
    {(d.tape||d.fraction)&&<>
      <path className={s.grid} d="M40 320H400"/>
      <path d={"M40 320h"+length} data-tape={length} className={s.span} style={{strokeWidth:6}}/>
      {Array.from({length:d.fraction?5:7},(_,i)=>
        <path key={i} d={"M"+(40+i*(d.fraction?90:60))+" 310v20"} className={s.axis}/>)}
    </>}
    {d.walk&&<text x="220" y="325" textAnchor="middle">{edgeParts.filter((_,i)=>d.mask&(1<<i)).length} of 4 pieces selected</text>}
    {d.missing&&<text x="220" y="325" textAnchor="middle">Card {d.u} · {d.knownP?"whole boundary":"curved part only"}</text>}
  </g>;
}

function CurvedBand({d}:{d:Data}){
  const r=116*d.r/d.outer,R=116;
  const sides="M"+r+" 0H"+R+"M"+onCircle(d.deg,r)+"L"+onCircle(d.deg,R);
  const inner=turnArc(d.deg,r),outer=turnArc(d.deg,R);
  return <g>
    <g transform="translate(220 170)">
      <circle r={R} className={s.grid}/><circle r={r} className={s.grid}/>
      <path d={ray(0,r)+ray(d.deg,r)} className={s.guide}/>
      <path d={outer+"L0 0Z"+inner+"L0 0Z"} fill={jade} fillRule="evenodd" fillOpacity=".18"/>
      <path d={inner} data-ring={d.r} className={s.line} style={{strokeWidth:5}}/>
      <path d={outer} data-ring={d.outer} className={s.line} style={{strokeWidth:5}}/>
      <path d={sides} data-width={d.width} className={s.span} style={{strokeWidth:5}}/>
      <circle r="4" fill="currentColor"/>
      <circle cx={onCircle(d.deg,R)[0]} cy={onCircle(d.deg,R)[1]} r="8" fill={copper}/>
    </g>
    <text x="220" y="325" textAnchor="middle">Common angle · {d.angle} rad</text>
  </g>;
}

export default function AmArcLengthsLab({model,values,change}:ActivityProps<AmArcLengthsModel>){
  const d=arcExperiment(model,values),dragging=d.fraction||d.band||d.tape;
  const idx=d.band?2:1,step=d.fraction?15:1,maximum=d.fraction?360:60;
  function drag(e:PointerEvent<SVGSVGElement>){
    const matrix=e.currentTarget.getScreenCTM();
    if(!matrix)return;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
    const x=p.x-220,y=170-p.y;
    if(Math.hypot(x,y)<18||p.y>300)return;
    let rad=Math.atan2(y,x);
    if(rad<0||rad===0&&d.angle>Math.PI)rad+=2*Math.PI;
    const next=d.fraction?15*Math.round(toDegrees(rad)/15):Math.round(rad*10);
    change(idx,Math.min(maximum,Math.max(step,next)));
  }
  const toggle=(i:number)=>change(2,d.mask^(1<<i));
  const label=d.header+(d.band?" · "+d.angle+" rad":"")+". "+(d.mode===2?d.report:d.prompt);
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 440 395" aria-label={label} data-sweep={d.deg}
      style={dragging?{touchAction:"none",cursor:"crosshair"}:undefined}
      onPointerDown={dragging?e=>{e.currentTarget.setPointerCapture(e.pointerId);drag(e)}:undefined}
      onPointerMove={dragging?e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))drag(e)}:undefined}>
      <text x="220" y="29" textAnchor="middle">{d.header}</text>
      {d.band?<CurvedBand d={d}/>:<Sector d={d} toggle={toggle}/>}
      <text x="220" y="369" textAnchor="middle">
        {d.mode===2?(d.missing?d.report:(d.band||d.walk?"Perimeter":"Arc")+" · "+d.answer+" cm"):d.prompt}
      </text>
    </svg>
    {d.missing?<div>
      <button type="button" onClick={()=>change(1,1-d.v)}>Swap unknown</button>
      <button type="button" onClick={()=>change(2,1-d.w)}>{d.knownP?"Use arc":"Use perimeter"}</button>
      <button type="button" onClick={()=>change(0,d.u%arcPairs.length+1)}>Next card</button>
    </div>:<div>
      <button type="button" disabled={values[idx]===step} onClick={()=>change(idx,values[idx]-step)}>Smaller angle</button>
      <button type="button" disabled={values[idx]===maximum} onClick={()=>change(idx,values[idx]+step)}>Larger angle</button>
      {d.fraction&&<button type="button" disabled={d.v===360} onClick={()=>change(1,360-d.v)}>Other arc</button>}
      {d.tape&&<button type="button" onClick={()=>change(1,10)}>One radian</button>}
      {d.band&&<button type="button" onClick={()=>change(1,d.width%6+1)}>Change width</button>}
    </div>}
    {d.walk&&<div>{edgeParts.map((label,i)=>
      <button key={label} type="button" aria-pressed={!!(d.mask&(1<<i))} onClick={()=>toggle(i)}>{label}</button>)}</div>}
    <div>{["Explore","Explain","Check length"].map((l,i)=>
      <button key={l} type="button" aria-pressed={d.mode===i} onClick={()=>change(values.length-1,i)}>{i===2&&d.missing?"Check card":l}</button>)}</div>
    {d.mode>0&&d.reason.map((tex,i)=><p key={i}><LessonFormula tex={tex}/></p>)}
    {d.mode===2&&<p data-rim-result={d.answer}>{d.report}</p>}
  </div>;
}
